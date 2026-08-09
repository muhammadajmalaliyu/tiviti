import nodemailer from "nodemailer";

// Generic SMTP sender — works with Gmail (with an App Password), SendGrid,
// Mailgun, or any other SMTP provider. Configure via env vars in .env.
let transporter = null;

const getTransporter = () => {
  if (transporter) return transporter;

  const { EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS } = process.env;
  if (!EMAIL_HOST || !EMAIL_USER || !EMAIL_PASS) {
    return null;
  }

  transporter = nodemailer.createTransport({
    host: EMAIL_HOST,
    port: Number(EMAIL_PORT) || 587,
    secure: Number(EMAIL_PORT) === 465,
    auth: { user: EMAIL_USER, pass: EMAIL_PASS },
  });
  return transporter;
};

export const sendEmail = async ({ to, subject, html }) => {
  const t = getTransporter();
  if (!t) {
    console.warn(
      "[email] EMAIL_HOST/EMAIL_USER/EMAIL_PASS not set — skipping send. Would have sent:",
      { to, subject }
    );
    return { skipped: true };
  }

  const from = process.env.EMAIL_FROM || process.env.EMAIL_USER;
  return t.sendMail({ from: `TIVITI <${from}>`, to, subject, html });
};
