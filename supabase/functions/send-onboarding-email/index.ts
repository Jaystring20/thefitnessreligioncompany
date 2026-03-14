import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const CHALLENGE_CODE = "J5WOPZ";
const CHALLENGE_LINK = "https://link.stridekick.com/join?groupCode=J5WOPZ";
const IOS_LINK = "https://apps.apple.com/us/app/stridekick-activity-challenges/id1484402218";
const ANDROID_LINK = "https://play.google.com/store/apps/details?id=com.stridekick.Stridekick";

function buildOnboardingHtml(name: string, hubLocation: string): string {
  return `
  <div style="font-family:'Helvetica Neue',Arial,sans-serif;max-width:600px;margin:0 auto;padding:0;background:#1a1d24;color:#e8e0d4;border-radius:12px;overflow:hidden;">
    <!-- Header -->
    <div style="background:linear-gradient(135deg,#c4952a 0%,#a67c1e 100%);padding:32px 24px;text-align:center;">
      <h1 style="color:#1a1d24;font-size:26px;margin:0 0 8px;">Welcome to the 2004 Steps Challenge!</h1>
      <p style="color:#1a1d24;font-size:14px;margin:0;opacity:0.85;">Your 30-Day Evolution Starts Now 🏃‍♂️</p>
    </div>

    <!-- Body -->
    <div style="padding:28px 24px;">
      <p style="font-size:16px;line-height:1.6;margin:0 0 20px;">Hey <strong>${name}</strong>,</p>
      <p style="font-size:15px;line-height:1.6;margin:0 0 24px;">You've registered for the <strong>2004 Steps Challenge</strong> from <strong>${hubLocation}</strong>. Here's how to get set up so your steps count from Day 1:</p>

      <!-- Step 1 -->
      <div style="background:#222630;border-radius:10px;padding:20px;margin-bottom:16px;border-left:4px solid #c4952a;">
        <h3 style="color:#c4952a;margin:0 0 8px;font-size:16px;">Step 1: Download Stridekick</h3>
        <p style="font-size:14px;margin:0 0 12px;color:#b0a999;">This is the app that tracks your daily steps and syncs with the leaderboard.</p>
        <div style="display:flex;gap:12px;">
          <a href="${IOS_LINK}" style="display:inline-block;background:#c4952a;color:#1a1d24;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:13px;">📱 iOS (App Store)</a>
          <a href="${ANDROID_LINK}" style="display:inline-block;background:#c4952a;color:#1a1d24;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:13px;">🤖 Android (Play Store)</a>
        </div>
      </div>

      <!-- Step 2 -->
      <div style="background:#222630;border-radius:10px;padding:20px;margin-bottom:16px;border-left:4px solid #c4952a;">
        <h3 style="color:#c4952a;margin:0 0 8px;font-size:16px;">Step 2: Create Your Account</h3>
        <p style="font-size:14px;margin:0;color:#b0a999;">Open the app, sign up with your email, and connect your phone's step tracker (Apple Health or Google Fit).</p>
      </div>

      <!-- Step 3 -->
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

      <!-- Reminder -->
      <div style="background:#2a1a0a;border-radius:10px;padding:16px 20px;margin-top:24px;border:1px solid #c4952a33;">
        <p style="font-size:14px;margin:0;color:#c4952a;">💡 <strong>Pro tip:</strong> Make sure your phone's step counter is connected in the app so your steps sync automatically. Walk, run, dance — every step counts!</p>
      </div>

      <hr style="border:none;border-top:1px solid #333;margin:28px 0;" />
      <p style="font-size:13px;color:#888;text-align:center;margin:0;">
        #2004StepsChallenge • #LetsMoove<br/>
        <a href="https://thefitnessreligioncompany.lovable.app" style="color:#c4952a;text-decoration:none;">thefitnessreligioncompany.lovable.app</a>
      </p>
    </div>
  </div>`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Validate admin auth
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabaseAnon = Deno.env.get("SUPABASE_ANON_KEY")!;

    // Verify the caller is an admin
    const userClient = createClient(supabaseUrl, supabaseAnon, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: claims, error: claimsErr } = await userClient.auth.getClaims(
      authHeader.replace("Bearer ", "")
    );
    if (claimsErr || !claims?.claims) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const adminClient = createClient(supabaseUrl, supabaseServiceKey);
    const { data: isAdmin } = await adminClient.rpc("has_role", {
      _user_id: claims.claims.sub,
      _role: "admin",
    });
    if (!isAdmin) {
      return new Response(JSON.stringify({ error: "Forbidden" }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { registration_id } = await req.json();
    if (!registration_id) {
      return new Response(JSON.stringify({ error: "Missing registration_id" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Fetch the registration
    const { data: reg, error: regErr } = await adminClient
      .from("challenge_registrations")
      .select("*")
      .eq("id", registration_id)
      .single();

    if (regErr || !reg) {
      return new Response(JSON.stringify({ error: "Registration not found" }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Send email via Resend
    const resendKey = Deno.env.get("RESEND_API_KEY");
    if (!resendKey) {
      return new Response(JSON.stringify({ error: "Email service not configured" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "2004 M00VE <onboarding@resend.dev>",
        to: [reg.email],
        subject: "🎉 Your 2004 Steps Challenge Setup Guide",
        html: buildOnboardingHtml(reg.full_name, reg.hub_location),
      }),
    });

    if (!emailRes.ok) {
      const errBody = await emailRes.text();
      throw new Error(`Resend API error [${emailRes.status}]: ${errBody}`);
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("Send onboarding email error:", err);
    return new Response(
      JSON.stringify({ error: err.message || "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
