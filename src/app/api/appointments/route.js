import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { notifyOwner } from "@/lib/notify";

const schema = z.object({
  customerName: z.string().min(2).max(100),
  phone: z.string().regex(/^[+0-9\s-]{8,20}$/, "Enter a valid phone number"),
  email: z.string().email().optional().or(z.literal("")),
  serviceId: z.string().regex(/^[a-f0-9]{24}$/, "Invalid service"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
  notes: z.string().max(500).optional(),
});

export async function POST(req) {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }
  const d = parsed.data;

  const service = await prisma.service.findFirst({ where: { id: d.serviceId, active: true } });
  if (!service) return Response.json({ error: "Service not available" }, { status: 404 });

  const date = new Date(d.date);
  const clash = await prisma.appointment.findFirst({
    where: { appointmentDate: date, appointmentTime: d.time, status: { not: "CANCELLED" } },
  });
  if (clash) {
    return Response.json({ error: "That time slot is already booked. Please choose another time." }, { status: 409 });
  }

  const ref = "RHS-" + Date.now().toString(36).toUpperCase();
  await prisma.appointment.create({
    data: {
      ref,
      customerName: d.customerName,
      phone: d.phone,
      email: d.email || null,
      serviceId: d.serviceId,
      appointmentDate: date,
      appointmentTime: d.time,
      notes: d.notes || null,
    },
  });
  notifyOwner({ ref, customerName: d.customerName, phone: d.phone, email: d.email, serviceName: service.name, date: d.date, time: d.time, notes: d.notes })
    .catch((e) => console.error("Owner email failed:", e.message));
  return Response.json({ ok: true, ref }, { status: 201 });
}
