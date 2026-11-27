"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin, destroySession } from "@/lib/auth";

const STATUSES = ["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"];

export async function updateStatus(formData) {
  if (!(await requireAdmin())) throw new Error("Unauthorized");
  const id = String(formData.get("id"));
  const status = String(formData.get("status"));
  if (!STATUSES.includes(status)) return;
  await prisma.appointment.update({ where: { id }, data: { status } });
  revalidatePath("/admin/dashboard");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}
