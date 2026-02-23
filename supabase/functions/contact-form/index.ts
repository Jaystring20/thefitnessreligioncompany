import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const RATE_LIMIT_WINDOW_MINUTES = 15;
const RATE_LIMIT_MAX_REQUESTS = 5;

async function checkRateLimit(supabase: any, ip: string, endpoint: string): Promise<boolean> {
  // Clean up old entries first
  await supabase.rpc("cleanup_rate_limit_logs").catch(() => {});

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
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const clientIp = getClientIp(req);

    // Rate limit check
    const isRateLimited = await checkRateLimit(supabase, clientIp, "contact-form");
    if (isRateLimited) {
      return new Response(
        JSON.stringify({ error: "Too many requests. Please try again later." }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { name, email, phone, interest, message, _hp_field } = await req.json();

    // Honeypot check — if this hidden field has a value, it's a bot
    if (_hp_field) {
      // Silently accept to not tip off the bot
      return new Response(
        JSON.stringify({ success: true }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Validate required fields
    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ error: "Name, email, and message are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Server-side input length validation
    if (typeof name !== "string" || name.trim().length > 100) {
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
    if (typeof message !== "string" || message.trim().length > 1000) {
      return new Response(
        JSON.stringify({ error: "Message must be 1000 characters or less" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    if (phone && (typeof phone !== "string" || phone.trim().length > 20)) {
      return new Response(
        JSON.stringify({ error: "Phone must be 20 characters or less" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Log this request for rate limiting
    await logRequest(supabase, clientIp, "contact-form");

    // Save to database
    const { error: dbError } = await supabase
      .from("contact_submissions")
      .insert({
        name: name.trim().slice(0, 100),
        email: email.trim().toLowerCase().slice(0, 255),
        phone: phone?.trim().slice(0, 20) || null,
        interest,
        message: message.trim().slice(0, 1000),
      });

    if (dbError) {
      console.error("Database error:", dbError);
      return new Response(
        JSON.stringify({ error: "Failed to save submission" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Send email notification via Resend
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!resendApiKey) {
      console.error("RESEND_API_KEY is not configured");
      return new Response(
        JSON.stringify({ success: true, emailSent: false }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const interestLabels: Record<string, string> = {
      participant: "Joining as a Participant",
      sponsor: "Sponsorship Opportunities",
      media: "Media / Press",
      other: "Other",
    };

    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "2004 M00VE <onboarding@resend.dev>",
        to: ["info@thefitnessreligioncompany.com.ng"],
        subject: `New Contact: ${name.trim()} — ${interestLabels[interest] || "General Enquiry"}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name.trim()}</p>
          <p><strong>Email:</strong> ${email.trim()}</p>
          <p><strong>Phone:</strong> ${phone?.trim() || "Not provided"}</p>
          <p><strong>Interest:</strong> ${interestLabels[interest] || "Not specified"}</p>
          <p><strong>Message:</strong></p>
          <p>${message.trim()}</p>
        `,
      }),
    });

    const emailData = await emailRes.json();
    if (!emailRes.ok) {
      console.error("Resend error:", emailData);
    }

    return new Response(
      JSON.stringify({ success: true, emailSent: emailRes.ok }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error processing contact form:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
