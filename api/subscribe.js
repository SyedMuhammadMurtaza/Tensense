/* =========================================================
   POST /api/subscribe — newsletter sign-up (Vercel Serverless Function)

   Not connected to an email list yet. When ready, add your provider
   (Mailchimp, Brevo, ConvertKit, Resend Audiences...) where the TODO is,
   and put its API key in Vercel → Settings → Environment Variables.
   ========================================================= */

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const { email, website } = req.body || {};
  if (website) return res.status(200).json({ ok: true }); // honeypot: silently ignore bots

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: "Please enter a valid email address." });
  }

  try {
    // TODO: add the subscriber to your email list here.
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Subscribe error:", err);
    return res.status(500).json({ ok: false, error: "Something went wrong. Please try again." });
  }
}
