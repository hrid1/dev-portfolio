import { contactLimits } from "@/src/data/contact";
import { site } from "@/src/data/site";

const maxBodyBytes = 24 * 1024;
const rateWindowMs = 60_000;
const maxSendsPerWindow = 12;
const emailAddress = /^[a-z0-9.!#$%&'*+/=?^`{|}~_-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;
const rateLimitMessage = "Too many messages right now. Wait a minute and try again.";
const deliveryError = "Your message couldn’t be sent. Try again, or use the email address on this page.";

let windowEndsAt = 0;
let sendCount = 0;

async function readFields(request: Request) {
  if (!request.body || Number(request.headers.get("content-length")) > maxBodyBytes) {
    return null;
  }

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let body = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    size += value.byteLength;
    if (size > maxBodyBytes) {
      await reader.cancel();
      return null;
    }

    body += decoder.decode(value, { stream: true });
  }

  return new URLSearchParams(body + decoder.decode());
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/x-www-form-urlencoded") {
    return Response.json({ message: "Use the contact form to send a message." }, { status: 415 });
  }

  const fields = await readFields(request).catch(() => null);
  if (!fields) {
    return Response.json({ message: "The message couldn’t be read. Please check the form and try again." }, { status: 400 });
  }

  const name = fields.get("name")?.trim() ?? "";
  const email = fields.get("email")?.trim() ?? "";
  const subject = fields.get("subject")?.trim() ?? "";
  const message = fields.get("message")?.trim() ?? "";

  if (!name || !email || !subject || !message) {
    return Response.json({ message: "Please complete all four fields." }, { status: 400 });
  }

  if (name.length > contactLimits.name || subject.length > contactLimits.subject ||
      email.length > contactLimits.email || message.length > contactLimits.message) {
    return Response.json({ message: "One or more fields are too long. Please shorten them and try again." }, { status: 400 });
  }

  if (!emailAddress.test(email) || /[\r\n]/.test(name + subject)) {
    return Response.json({ message: "Enter a valid email address and keep the name and subject on one line." }, { status: 400 });
  }

  const submissionId = request.headers.get("idempotency-key");
  if (submissionId && !/^[a-z0-9-]{1,64}$/i.test(submissionId)) {
    return Response.json({ message: "The submission couldn’t be processed. Reload the page and try again." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !from) {
    return Response.json({
      message: "The contact form is temporarily unavailable. Please use the email address on this page.",
    }, { status: 503 });
  }

  const now = Date.now();
  if (now >= windowEndsAt) {
    windowEndsAt = now + rateWindowMs;
    sendCount = 0;
  }

  if (sendCount >= maxSendsPerWindow) {
    return Response.json({ message: rateLimitMessage }, {
      status: 429,
      headers: { "Retry-After": String(Math.ceil((windowEndsAt - now) / 1000)) },
    });
  }

  sendCount += 1;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        ...(submissionId ? { "Idempotency-Key": `portfolio-contact/${submissionId}` } : {}),
      },
      body: JSON.stringify({
        from,
        to: [site.email],
        reply_to: email,
        subject: `Portfolio inquiry: ${subject}`,
        text: [`Name: ${name}`, `Email: ${email}`, "", message].join("\n"),
      }),
      redirect: "error",
      signal: AbortSignal.timeout(9_000),
    });

    if (!response.ok) {
      console.error("Contact email provider rejected the request", response.status);
      const tooManyRequests = response.status === 429;
      return Response.json({ message: tooManyRequests ? rateLimitMessage : deliveryError }, {
        status: tooManyRequests ? 429 : 502,
      });
    }

    return Response.json({ message: "Message sent. Thanks for getting in touch." });
  } catch {
    console.error("Contact email provider request did not complete");
    return Response.json({ message: deliveryError }, { status: 502 });
  }
}
