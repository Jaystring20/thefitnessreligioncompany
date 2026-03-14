import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const RATE_LIMIT_WINDOW_MINUTES = 15;
const RATE_LIMIT_MAX_REQUESTS = 5;

async function checkRateLimit(supabase: any, ip: string, endpoint: string): Promise<boolean> {
  try { await supabase.rpc("cleanup_rate_limit_logs"); } catch { /* ignore */ }

  const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MINUTES * 60 * 1000).toISOString();
  const { count } = await supabase
    .from("rate_limit_logs")
    .select("*", { count: "exact", head: true })
    .eq("ip_address", ip)
    .eq("endpoint", endpoint)
    .gte("created_at", windowStart);

  return (count ?? 0) >= RATE_LIMIT_MAX_REQUESTS;
}

async function logRequest(supabase: any, ip: string, endpoint: string) {
  await supabase.from("rate_limit_logs").insert({ ip_address: ip, endpoint });
}

function getClientIp(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const clientIp = getClientIp(req);

    // Rate limit check
    const isRateLimited = await checkRateLimit(supabase, clientIp, "register-challenge");
    if (isRateLimited) {
      return new Response(
        JSON.stringify({ error: "Too many requests. Please try again later." }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const body = await req.json();

    // Honeypot check
    if (body._hp_field) {
      return new Response(
        JSON.stringify({ success: true, id: "ok" }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { full_name, email, phone, hub_category, hub_location } = body;
    if (!full_name || !email || !phone || !hub_category || !hub_location) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Server-side input length validation
    if (typeof full_name !== "string" || full_name.trim().length > 100) {
      return new Response(
        JSON.stringify({ error: "Name must be 100 characters or less" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    if (typeof email !== "string" || email.trim().length > 255) {
      return new Response(
        JSON.stringify({ error: "Email must be 255 characters or less" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    if (typeof phone !== "string" || phone.trim().length > 20) {
      return new Response(
        JSON.stringify({ error: "Phone must be 20 characters or less" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    if (typeof hub_category !== "string" || hub_category.trim().length > 50) {
      return new Response(
        JSON.stringify({ error: "Hub category must be 50 characters or less" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    if (typeof hub_location !== "string" || hub_location.trim().length > 200) {
      return new Response(
        JSON.stringify({ error: "Hub location must be 200 characters or less" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: "Invalid email format" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Log this request for rate limiting
    await logRequest(supabase, clientIp, "register-challenge");

    const { data, error } = await supabase.from("challenge_registrations").insert({
      full_name: full_name.trim().slice(0, 100),
      email: email.trim().toLowerCase().slice(0, 255),
      phone: phone.trim().slice(0, 20),
      gender: body.gender || null,
      age_group: body.age_group || null,
      hub_category: hub_category.trim().slice(0, 50),
      hub_location: hub_location.trim().slice(0, 200),
    }).select().single();

    if (error) {
      if (error.code === "23505") {
        return new Response(
          JSON.stringify({ error: "This email is already registered — duplicate entry" }),
          { status: 409, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      throw error;
    }

    // Send onboarding email via Resend
    const resendKey = Deno.env.get("RESEND_API_KEY");
    if (resendKey) {
      try {
        const CHALLENGE_CODE = "J5WOPZ";
        const CHALLENGE_LINK = "https://link.stridekick.com/join?groupCode=J5WOPZ";
        const IOS_LINK = "https://apps.apple.com/us/app/stridekick-activity-challenges/id1484402218";
        const ANDROID_LINK = "https://play.google.com/store/apps/details?id=com.stridekick.Stridekick";
        const trimmedName = full_name.trim();
        const trimmedHub = hub_location.trim();

        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from: "2004 M00VE <onboarding@resend.dev>",
            to: [email],
            subject: "🎉 Your 2004 Steps Challenge Setup Guide",
            html: `
  <div style="font-family:'Helvetica Neue',Arial,sans-serif;max-width:600px;margin:0 auto;padding:0;background:#1a1d24;color:#e8e0d4;border-radius:12px;overflow:hidden;">
    <div style="background:linear-gradient(135deg,#c4952a 0%,#a67c1e 100%);padding:32px 24px;text-align:center;">
      <h1 style="color:#1a1d24;font-size:26px;margin:0 0 8px;">Welcome to the 2004 Steps Challenge!</h1>
      <p style="color:#1a1d24;font-size:14px;margin:0;opacity:0.85;">Your 30-Day Evolution Starts Now 🏃‍♂️</p>
    </div>
    <div style="padding:28px 24px;">
      <p style="font-size:16px;line-height:1.6;margin:0 0 20px;">Hey <strong>${trimmedName}</strong>,</p>
      <p style="font-size:15px;line-height:1.6;margin:0 0 24px;">You've registered for the <strong>2004 Steps Challenge</strong> from <strong>${trimmedHub}</strong>. Here's how to get set up so your steps count from Day 1:</p>
      <div style="background:#222630;border-radius:10px;padding:20px;margin-bottom:16px;border-left:4px solid #c4952a;">
        <h3 style="color:#c4952a;margin:0 0 8px;font-size:16px;">Step 1: Download Stridekick</h3>
        <p style="font-size:14px;margin:0 0 12px;color:#b0a999;">This is the app that tracks your daily steps and syncs with the leaderboard.</p>
        <div>
          <a href="${IOS_LINK}" style="display:inline-block;background:#c4952a;color:#1a1d24;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:13px;margin-right:8px;">📱 iOS (App Store)</a>
          <a href="${ANDROID_LINK}" style="display:inline-block;background:#c4952a;color:#1a1d24;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:13px;">🤖 Android (Play Store)</a>
        </div>
      </div>
      <div style="background:#222630;border-radius:10px;padding:20px;margin-bottom:16px;border-left:4px solid #c4952a;">
        <h3 style="color:#c4952a;margin:0 0 8px;font-size:16px;">Step 2: Create Your Account</h3>
        <p style="font-size:14px;margin:0;color:#b0a999;">Open the app, sign up with your email, and connect your phone's step tracker (Apple Health or Google Fit).</p>
      </div>
      <div style="background:#222630;border-radius:10px;padding:20px;margin-bottom:16px;border-left:4px solid #00ff00;">
        <h3 style="color:#00ff00;margin:0 0 8px;font-size:16px;">Step 3: Join the Challenge</h3>
        <p style="font-size:14px;margin:0 0 12px;color:#b0a999;">Use the code below or tap the button to join directly:</p>
        <div style="text-align:center;margin-bottom:12px;">
          <span style="display:inline-block;background:#1a1d24;border:2px solid #00ff00;color:#00ff00;font-size:28px;font-weight:bold;padding:12px 28px;border-radius:8px;letter-spacing:6px;">${CHALLENGE_CODE}</span>
        </div>
        <div style="text-align:center;">
          <a href="${CHALLENGE_LINK}" style="display:inline-block;background:#00ff00;color:#1a1d24;padding:12px 28px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:14px;">Join Challenge Directly →</a>
        </div>
      </div>
      <div style="background:#2a1a0a;border-radius:10px;padding:16px 20px;margin-top:24px;border:1px solid #c4952a33;">
        <p style="font-size:14px;margin:0;color:#c4952a;">💡 <strong>Pro tip:</strong> Make sure your phone's step counter is connected in the app so your steps sync automatically. Walk, run, dance — every step counts!</p>
      </div>
      <hr style="border:none;border-top:1px solid #333;margin:28px 0;" />
      <p style="font-size:13px;color:#888;text-align:center;margin:0;">
        #2004StepsChallenge • #LetsMoove<br/>
        <a href="https://thefitnessreligioncompany.lovable.app" style="color:#c4952a;text-decoration:none;">thefitnessreligioncompany.lovable.app</a>
      </p>
    </div>
  </div>`,
          }),
        });
      } catch (emailErr) {
        console.error("Email send failed:", emailErr);
      }
    }

    return new Response(
      JSON.stringify({ success: true, id: data.id }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("Registration error:", err);
    return new Response(
      JSON.stringify({ error: err.message || "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
