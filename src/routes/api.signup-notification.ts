
import { createFileRoute } from "@tanstack/react-router";

type SignupPayload = {
  user_id: string;
  email: string;
  display_name: string;
  created_at: string;
  signature: string;
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character] ?? character;
  });
}

function canonicalMessage(payload: SignupPayload): string {
  return [
    payload.user_id,
    payload.email,
    payload.display_name,
    payload.created_at,
  ].join("\n");
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function verifySignature(
  message: string,
  signature: string,
  secret: string,
): Promise<boolean> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );

  const signed = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(message),
  );

  const expected = bytesToHex(new Uint8Array(signed));

  if (!/^[a-f0-9]{64}$/i.test(signature)) return false;

  let difference = 0;

  for (let index = 0; index < expected.length; index++) {
    difference |=
      expected.charCodeAt(index) ^
      signature.toLowerCase().charCodeAt(index);
  }

  return difference === 0;
}

export const Route = createFileRoute("/api/signup-notification")({
  server: {
    handlers: {
      GET: async () => {
        const secret = process.env.SIGNUP_HMAC_SECRET;

        if (!secret) {
          return Response.json({
            configured: false,
            error: "HMAC secret unavailable",
          });
        }

        const digest = await crypto.subtle.digest(
          "SHA-256",
          new TextEncoder().encode(secret),
        );

        const fingerprint = Array.from(new Uint8Array(digest))
          .map((byte) => byte.toString(16).padStart(2, "0"))
          .join("")
          .slice(0, 12);

        return Response.json({
          configured: true,
          fingerprint,
        });
      },

      POST: async ({ request }) => {
        try {
          const rawBody = await request.text();

          if (rawBody.length > 8192) {
            return Response.json(
              { error: "Request too large" },
              { status: 413 },
            );
          }

          const payload = JSON.parse(rawBody) as SignupPayload;

          if (
            typeof payload.user_id !== "string" ||
            typeof payload.email !== "string" ||
            typeof payload.display_name !== "string" ||
            typeof payload.created_at !== "string" ||
            typeof payload.signature !== "string"
          ) {
            return Response.json(
              { error: "Invalid request" },
              { status: 400 },
            );
          }

          const signingSecret = process.env.SIGNUP_HMAC_SECRET;
          const resendKey = process.env.RESEND_API_KEY;

          if (!signingSecret || !resendKey) {
            console.error("[Signup notification] Server secrets missing");

            return Response.json(
              { error: "Server configuration unavailable" },
              { status: 500 },
            );
          }

          const createdAt = Date.parse(payload.created_at);
          const age = Date.now() - createdAt;

          if (
            !Number.isFinite(createdAt) ||
            age < -5 * 60 * 1000 ||
            age > 24 * 60 * 60 * 1000
          ) {
            return Response.json(
              { error: "Invalid registration timestamp" },
              { status: 401 },
            );
          }

          const valid = await verifySignature(
            canonicalMessage(payload),
            payload.signature,
            signingSecret,
          );

          if (!valid) {
            return Response.json(
              { error: "Invalid signature" },
              { status: 401 },
            );
          }

          const displayName =
            payload.display_name.trim() || "Not provided";

          const registeredAt = new Date(createdAt).toLocaleString("en-GB", {
            timeZone: "Europe/London",
            dateStyle: "long",
            timeStyle: "short",
          });

          const nameHtml = escapeHtml(displayName);
          const emailHtml = escapeHtml(payload.email);
          const dateHtml = escapeHtml(registeredAt);

          const resendResponse = await fetch(
            "https://api.resend.com/emails",
            {
              method: "POST",
              headers: {
                Authorization: `Bearer ${resendKey}`,
                "Content-Type": "application/json",
                "Idempotency-Key": `signup-${payload.user_id}`,
              },
              body: JSON.stringify({
                from: "Mind Reliever <support@mindreliever.com>",
                to: ["support@mindreliever.com"],
                reply_to: "support@mindreliever.com",
                subject: "New Mind Reliever account registered",
                text: [
                  "A new Mind Reliever account has been created.",
                  "",
                  `Name: ${displayName}`,
                  `Email: ${payload.email}`,
                  `Registered: ${registeredAt}`,
                  "",
                  "Mind Reliever Support",
                  "Mindreliever",
                  "support@mindreliever.com | mindreliever.com",
                  "",
                  "Mind Reliever is a trading name of Leadsopedia Limited.",
                  "",
                  "Registered in England and Wales. Company No. 13145058.",
                  "Registered office: Suite 9, 2 Bicycle Mews, London SW4 6FE.",
                ].join("\n"),
                html: `
                  <div style="background:#f5f3ea;padding:32px 16px;font-family:Arial,sans-serif;color:#294b32">
                    <div style="max-width:560px;margin:auto;background:#ffffff;border-radius:16px;padding:32px">
                      <h2 style="margin-top:0">New account registered</h2>
                      <p>A new Mind Reliever account has been created.</p>
                      <p><strong>Name:</strong> ${nameHtml}</p>
                      <p><strong>Email:</strong> ${emailHtml}</p>
                      <p><strong>Registered:</strong> ${dateHtml}</p>
                      <hr style="border:0;border-top:1px solid #e5e5e5;margin:28px 0">
                      <p><strong>Mind Reliever Support</strong><br>
                      Mindreliever<br>
                      support@mindreliever.com | mindreliever.com</p>
                      <p style="font-size:12px;color:#666">
                        Mind Reliever is a trading name of Leadsopedia Limited.<br><br>
                        Registered in England and Wales. Company No. 13145058.<br>
                        Registered office: Suite 9, 2 Bicycle Mews, London SW4 6FE.
                      </p>
                    </div>
                  </div>
                `,
              }),
            },
          );

          if (!resendResponse.ok) {
            const errorBody = await resendResponse.text();

            console.error(
              "[Signup notification] Resend rejected the email:",
              resendResponse.status,
              errorBody.slice(0, 1000),
            );

            return Response.json(
              { error: "Email delivery failed" },
              { status: 502 },
            );
          }

          return Response.json({ success: true });
        } catch (error) {
          console.error("[Signup notification] Failed:", error);

          return Response.json(
            { error: "Notification processing failed" },
            { status: 500 },
          );
        }
      },
    },
  },
});

