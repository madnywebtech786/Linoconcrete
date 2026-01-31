import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    // Accept form-data (files + fields)
    const formData = await request.formData();

    // Basic validation
    const name = formData.get("name")?.toString() || "";
    const email = formData.get("email")?.toString() || "";
    const phone = formData.get("phone")?.toString() || "";
    const service = formData.get("service")?.toString() || "";
    const message = formData.get("message")?.toString() || "";

    if (!name || !email || !phone || !service) {
      return NextResponse.json(
        { error: "Missing required fields: name, email, phone or service" },
        { status: 400 }
      );
    }

    // Create transporter using Gmail. Use App Password for EMAIL_PASS.
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // sender Gmail address
        pass: process.env.EMAIL_PASS, // app password
      },
    });

    // Prepare email HTML using your color scheme (inlined for better client compatibility)
    const primary = "#036bc2";
    const secondary = "#043488";
    const accent = "#3fc5ff";
    const primaryLight = "#0a8ae6";
    const secondaryLight = "#0550b3";
    const accentLight = "#6dd4ff";

    const sentAt = new Date().toLocaleString();

    const html = `
      <!doctype html>
      <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
      </head>
      <body style="margin:0;padding:0;font-family:Arial,Helvetica,sans-serif;background:#f4f6fb;">
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
          <tr>
            <td align="center" style="padding:32px 12px;">
              <table width="680" cellpadding="0" cellspacing="0" role="presentation" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 10px 30px rgba(2,6,23,0.08);">
                <tr>
                  <td style="padding:28px 36px 12px;background:linear-gradient(90deg, ${primary} 0%, ${secondary} 100%);color:#fff;">
                    <h1 style="margin:0;font-size:20px;font-weight:700;">New Contact Request</h1>
                    <p style="margin:4px 0 0;font-size:13px;opacity:0.95;">Submitted on ${sentAt}</p>
                  </td>
                </tr>

                <tr>
                  <td style="padding:20px 36px 28px;">
                    <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
                      <tr>
                        <td style="padding:8px 0;">
                          <strong style="display:block;font-size:13px;color:${secondary};">Name</strong>
                          <span style="font-size:15px;color:#111;">${escapeHtml(name)}</span>
                        </td>
                      </tr>

                      <tr>
                        <td style="padding:8px 0;">
                          <strong style="display:block;font-size:13px;color:${secondary};">Email</strong>
                          <a href="mailto:${escapeHtml(email)}" style="font-size:15px;color:${primary};text-decoration:none;">${escapeHtml(email)}</a>
                        </td>
                      </tr>

                      <tr>
                        <td style="padding:8px 0;">
                          <strong style="display:block;font-size:13px;color:${secondary};">Phone</strong>
                          <span style="font-size:15px;color:#111;">${escapeHtml(phone)}</span>
                        </td>
                      </tr>

                      <tr>
                        <td style="padding:8px 0;">
                          <strong style="display:block;font-size:13px;color:${secondary};">Service</strong>
                          <span style="font-size:15px;color:#111;">${escapeHtml(service)}</span>
                        </td>
                      </tr>

                      <tr>
                        <td style="padding:8px 0 16px;">
                          <strong style="display:block;font-size:13px;color:${secondary};">Message</strong>
                          <div style="font-size:14px;color:#333;line-height:1.4;border-left:3px solid ${accent};padding:10px 12px;background:#fbfdff;border-radius:6px;">
                            ${escapeHtml(message || "—")}
                          </div>
                        </td>
                      </tr>

                      <tr>
                        <td style="padding-top:18px;">
                          <a href="mailto:${escapeHtml(email)}" style="display:inline-block;padding:10px 14px;border-radius:8px;background:${primary};color:#fff;text-decoration:none;font-weight:600;">Reply to ${escapeHtml(name)}</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr>
                  <td style="padding:14px 36px;background:#f7f9ff;">
                    <p style="margin:0;font-size:12px;color:#58607a;">This email was sent via your website contact form. Colors: ${primary}, ${secondary}, ${accent}.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    // Build mailOptions
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO || process.env.EMAIL_USER, // fallback to sender if recipient not set
      subject: `New contact request — ${name} — ${service}`,
      replyTo: email,
      html,
      attachments: [],
    };

    // Handle attachments from formData
    const attachments = formData.getAll("attachments") || [];
    for (const file of attachments) {
      // file is a Web File object: convert to Buffer for nodemailer
      if (!file || !file.name) continue;
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      mailOptions.attachments.push({
        filename: file.name,
        content: buffer,
        contentType: file.type || undefined,
      });
    }

    // Send the message
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}

// Simple helper to escape user text for injection safety in the template
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
