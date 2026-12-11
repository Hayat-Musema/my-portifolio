import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Contact from "@/models/Contact";
import { Resend } from "resend";

function validateContact(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "A valid JSON object is required.";
  }

  const { name, email, message } = body;

  if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
    return "Name must be between 2 and 100 characters.";
  }

  if (
    typeof email !== "string" ||
    email.trim().length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    return "Enter a valid email address.";
  }

  if (typeof message !== "string" || message.trim().length < 10 || message.trim().length > 2000) {
    return "Message must be between 10 and 2000 characters.";
  }

  return null;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;",
  })[character]);
}

function logEmailFailure(error) {
  const errorName =
    error instanceof Error && /^[A-Za-z0-9_.-]{1,80}$/.test(error.name)
      ? error.name
      : "ResendError";
  const statusCode =
    error && typeof error.statusCode === "number" ? error.statusCode : undefined;

  console.error("Contact email notification failed after message was saved.", {
    errorName,
    ...(statusCode === undefined ? {} : { statusCode }),
  });
}

function createNotificationContent({ name, email, message, submittedAt }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message);
  const safeSubmittedAt = escapeHtml(submittedAt);

  return {
    html: `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px 12px;background:#f3f5f4;color:#17221d;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;max-width:600px;border:1px solid #dfe6e1;border-radius:10px;background:#ffffff;">
            <tr>
              <td style="padding:24px 24px 12px;">
                <p style="margin:0 0 8px;color:#52715d;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Portfolio contact</p>
                <h1 style="margin:0;font-size:22px;line-height:1.35;">New message from ${safeName}</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 24px 20px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;line-height:1.6;">
                  <tr>
                    <td style="padding:8px 0;color:#637168;width:110px;">Name</td>
                    <td style="padding:8px 0;color:#17221d;overflow-wrap:anywhere;">${safeName}</td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;color:#637168;">Email</td>
                    <td style="padding:8px 0;overflow-wrap:anywhere;"><a href="mailto:${safeEmail}" style="color:#247342;">${safeEmail}</a></td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;color:#637168;">Submitted</td>
                    <td style="padding:8px 0;color:#17221d;">${safeSubmittedAt} (UTC)</td>
                  </tr>
                </table>
                <div style="margin-top:16px;border-top:1px solid #e6ebe7;padding-top:16px;color:#26342c;font-size:14px;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere;">${safeMessage}</div>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
    text: [
      "New portfolio contact message",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Submitted: ${submittedAt} (UTC)`,
      "",
      "Message:",
      message,
    ].join("\n"),
  };
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const validationError = validateContact(body);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  if (!process.env.MONGODB_URI) {
    return NextResponse.json(
      { error: "Contact form storage is not configured yet. Please try again later." },
      { status: 503 },
    );
  }

  const name = body.name.trim();
  const email = body.email.trim();
  const message = body.message.trim();

  let savedContact;
  try {
    await connectToDatabase();
    savedContact = await Contact.create({
      name,
      email,
      message,
    });
  } catch (error) {
    console.error("Failed to save contact message:", error);
    return NextResponse.json(
      { error: "Your message could not be saved right now. Please try again later." },
      { status: 500 },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const notificationRecipient = process.env.CONTACT_EMAIL?.trim();
  const senderAddress = process.env.CONTACT_FROM_EMAIL?.trim();
  const missingEmailSettings = [
    ["RESEND_API_KEY", resendApiKey],
    ["CONTACT_EMAIL", notificationRecipient],
    ["CONTACT_FROM_EMAIL", senderAddress],
  ].filter(([, value]) => !value).map(([name]) => name);

  if (missingEmailSettings.length > 0) {
    console.error("Contact message saved, but email notification is not configured.", {
      missingSettings: missingEmailSettings,
    });
    return NextResponse.json(
      { message: "Message received.", notificationStatus: "not_configured" },
      { status: 201 },
    );
  }

  const submittedAt = savedContact.createdAt.toISOString();
  const { html, text } = createNotificationContent({
    name,
    email,
    message,
    submittedAt,
  });
  const subjectName = name.replace(/[\r\n]+/g, " ");

  try {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: senderAddress,
      to: [notificationRecipient],
      replyTo: email,
      subject: `New Portfolio Contact Message – ${subjectName}`,
      html,
      text,
    });

    if (error) {
      logEmailFailure(error);
      return NextResponse.json(
        { message: "Message received.", notificationStatus: "failed" },
        { status: 201 },
      );
    }

    return NextResponse.json(
      { message: "Message received.", notificationStatus: "sent" },
      { status: 201 },
    );
  } catch (error) {
    logEmailFailure(error);
    return NextResponse.json(
      { message: "Message received.", notificationStatus: "failed" },
      { status: 201 },
    );
  }
}
