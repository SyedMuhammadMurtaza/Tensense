/* =========================================================
   POST /apicontact.html — contact form endpoint (Vercel Serverless Function)

   Not wired to an email provider yet. When ready:
   1. npm install resend        (or nodemailer / @sendgrid/mail)
   2. Add RESEND_API_KEY and CONTACT_TO_EMAIL in Vercel → Settings → Environment Variables
   3. Replace the TODO block below with the provider's send call
   ========================================================= */

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const { name, email, phone = "", company = "", message, website } = req.body || {};
  if (website) return res.status(200).json({ ok: true }); // honeypot: silently ignore bots

  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: "Name, email and message are required." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: "Please enter a valid email address." });
  }

  try {
    // TODO: send the email here, e.g. with Resend:
    // const { Resend } = await import("resend");
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: "Tensense Website <noreply@tensenseglobal.com>",
    //   to: process.env.CONTACT_TO_EMAIL,
    //   reply_to: email,
    //   subject: `New enquiry from ${name}`,
    //   text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nCompany: ${company}\n\n${message}`,
    // });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return res.status(500).json({ ok: false, error: "Something went wrong. Please try again." });
  }
}
