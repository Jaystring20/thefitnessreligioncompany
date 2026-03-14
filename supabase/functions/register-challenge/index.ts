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

    // Send confirmation email via Resend
    const resendKey = Deno.env.get("RESEND_API_KEY");
    if (resendKey) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from: "2004 M00VE <onboarding@resend.dev>",
            to: [email],
            subject: "🎉 You're In! Welcome to the 2004 M00VE Experience",
            html: `
              <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#1a1d24;color:#e8e0d4;border-radius:12px;">
                <h1 style="color:#c4952a;font-size:28px;">Welcome, ${full_name.trim()}!</h1>
                <p>You've successfully registered for the <strong>2004 M00VE Experience</strong> — both the 30-Day Challenge and the Main Event Day.</p>
                <p><strong>Your Hub:</strong> ${hub_location.trim()}</p>
                <hr style="border-color:#333;margin:20px 0;" />
                <p style="color:#00ff00;font-weight:bold;">Your 2,004 steps start now. Let's M00VE! 🏃‍♂️</p>
              </div>
            `,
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
