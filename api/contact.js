import nodemailer from 'nodemailer';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmailHtml({ name, email, message, timestamp }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Portfolio Inquiry</title>
  </head>
  <body style="margin:0;padding:0;background-color:#070708;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#ece7e1;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#070708;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#0d0c0e;border:1px solid #262328;">
            <!-- Top Crimson Accent Bar -->
            <tr>
              <td style="height:4px;background-color:#4d0613;font-size:0;line-height:0;">&nbsp;</td>
            </tr>

            <!-- Header -->
            <tr>
              <td style="padding:28px 32px 20px;border-bottom:1px solid #221f24;">
                <p style="margin:0 0 8px;font-family:'Courier New',Courier,monospace;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#d4a3ac;">
                  PORTFOLIO INQUIRY // DHIRAJ ATAL
                </p>
                <h1 style="margin:0;font-size:22px;line-height:1.3;font-weight:700;color:#ece7e1;">
                  New message from ${safeName}
                </h1>
              </td>
            </tr>

            <!-- Sender Metadata -->
            <tr>
              <td style="padding:24px 32px 0;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #221f24;background-color:#070708;">
                  <tr>
                    <td style="padding:14px 16px;border-bottom:1px solid #221f24;width:120px;font-family:'Courier New',Courier,monospace;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#9f9892;">
                      Sender
                    </td>
                    <td style="padding:14px 16px;border-bottom:1px solid #221f24;font-size:14px;font-weight:600;color:#ece7e1;">
                      ${safeName}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:14px 16px;border-bottom:1px solid #221f24;font-family:'Courier New',Courier,monospace;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#9f9892;">
                      Reply To
                    </td>
                    <td style="padding:14px 16px;border-bottom:1px solid #221f24;font-size:14px;">
                      <a href="mailto:${safeEmail}" style="color:#ece7e1;text-decoration:underline;">
                        ${safeEmail}
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:14px 16px;font-family:'Courier New',Courier,monospace;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#9f9892;">
                      Received
                    </td>
                    <td style="padding:14px 16px;font-size:13px;color:#b8b0aa;">
                      ${escapeHtml(timestamp)}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Message Body -->
            <tr>
              <td style="padding:24px 32px;">
                <p style="margin:0 0 10px;font-family:'Courier New',Courier,monospace;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#9f9892;">
                  Project / Message
                </p>
                <div style="padding:18px 20px;background-color:#070708;border-left:3px solid #4d0613;font-size:15px;line-height:1.65;color:#ece7e1;">
                  ${safeMessage}
                </div>
              </td>
            </tr>

            <!-- Action CTA -->
            <tr>
              <td style="padding:4px 32px 32px;">
                <a
                  href="mailto:${safeEmail}?subject=${encodeURIComponent(`Re: Portfolio Inquiry`)}"
                  style="display:inline-block;padding:12px 22px;background-color:#4d0613;border:1px solid #710a1d;color:#ece7e1;font-family:'Courier New',Courier,monospace;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;text-decoration:none;font-weight:600;"
                >
                  Reply to ${safeName} &rarr;
                </a>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:18px 32px;border-top:1px solid #221f24;background-color:#070708;font-family:'Courier New',Courier,monospace;font-size:11px;color:#8a827c;">
                Sent via Dhiraj Atal Portfolio &bull; Surat, India
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name = '', email = '', message = '' } = req.body || {};

  if (!name.trim() || !email.trim() || !message.trim()) {
    return res.status(400).json({ error: 'Please fill in name, email, and message.' });
  }

  const smtpService = process.env.SMTP_SERVICE || 'gmail';
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const fromEmail = process.env.FROM_EMAIL || `"Dhiraj Atal Portfolio" <${smtpUser}>`;
  const recipient = process.env.CONTACT_TO || 'dheerajatal3806@gmail.com';

  if (!smtpUser || !smtpPass) {
    return res.status(500).json({
      error: 'Email service is not configured yet (missing SMTP_USER / SMTP_PASS).',
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: smtpService,
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const timestamp = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    await transporter.sendMail({
      from: fromEmail,
      to: recipient,
      replyTo: email.trim(),
      subject: `Portfolio Inquiry from ${name.trim()}`,
      text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
      html: buildEmailHtml({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        timestamp: `${timestamp} IST`,
      }),
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Contact email error:', err);
    return res.status(500).json({ error: 'Failed to send email. Please try again.' });
  }
}
