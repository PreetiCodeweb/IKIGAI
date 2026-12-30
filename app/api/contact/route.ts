import { person } from "@/lib/data/person";

const hits = new Map<string, { count: number; reset: number }>();

function rateLimit(ip: string) {
  const now = Date.now();
  const current = hits.get(ip);
  if (!current || current.reset < now) {
    hits.set(ip, { count: 1, reset: now + 60_000 });
    return true;
  }
  if (current.count >= 5) return false;
  current.count += 1;
  return true;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(ip)) {
    return Response.json(
      { ok: false, message: "Too many attempts. Please wait a minute and try again." },
      { status: 429 },
    );
  }

  let body: { name?: string; email?: string; subject?: string; message?: string; company?: string };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return Response.json({ ok: false, message: "The request could not be read." }, { status: 400 });
  }

  if (body.company) {
    return Response.json({ ok: false, message: "The message could not be sent." }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const subject = body.subject?.trim() || `Portfolio note from ${name}`;
  const message = body.message?.trim() ?? "";
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (name.length < 2 || !emailOk || message.length < 10) {
    return Response.json(
      { ok: false, message: "Please add a name, a valid email, and a message of at least 10 characters." },
      { status: 400 },
    );
  }

  const mailto = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  return Response.json(
    {
      ok: false,
      message:
        "Mail is not configured on this site, so the form did not send. Please use the email link instead.",
      mailto,
    },
    { status: 503 },
  );
}
