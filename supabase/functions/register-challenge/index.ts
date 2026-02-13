import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();

    // Validate required fields
    const { full_name, email, phone, hub_location, tracking_device } = body;
    if (!full_name || !email || !phone || !hub_location) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: "Invalid email format" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { data, error } = await supabase.from("challenge_registrations").insert({
      full_name: full_name.trim().slice(0, 100),
      email: email.trim().toLowerCase().slice(0, 255),
      phone: phone.trim().slice(0, 20),
      gender: body.gender || null,
      age_group: body.age_group || null,
      hub_location,
      tracking_device: tracking_device || "manual",
      emergency_contact_name: body.emergency_contact_name || null,
      emergency_contact_phone: body.emergency_contact_phone || null,
      tshirt_size: body.tshirt_size || null,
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
                <h1 style="color:#c4952a;font-size:28px;">Welcome, ${full_name}!</h1>
                <p>You've successfully registered for the <strong>2004 M00VE Experience</strong> — both the 30-Day Challenge and the Main Event Day.</p>
                <p><strong>Your Hub:</strong> ${hub_location}</p>
                <p><strong>Tracking:</strong> ${tracking_device}</p>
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
