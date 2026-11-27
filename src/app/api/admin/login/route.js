import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";

export async function POST(req) {
  const body = await req.json().catch(() => null);
  const parsed = z.object({ email: z.string().email(), password: z.string().min(1) }).safeParse(body);
  if (!parsed.success) return Response.json({ error: "Invalid input" }, { status: 400 });

  const admin = await prisma.admin.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  const ok = admin && (await bcrypt.compare(parsed.data.password, admin.passwordHash));
  if (!ok) return Response.json({ error: "Invalid email or password" }, { status: 401 });

  await createSession(admin.id);
  return Response.json({ ok: true });
}
