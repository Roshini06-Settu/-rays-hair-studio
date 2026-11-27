import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { updateStatus, logout } from "../actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard", robots: { index: false, follow: false } };

const STATUSES = ["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"];

export default async function Dashboard() {
  if (!(await requireAdmin())) redirect("/admin/login");

  const items = await prisma.appointment.findMany({
    include: { service: true },
    orderBy: [{ appointmentDate: "asc" }, { appointmentTime: "asc" }],
    take: 200,
  });
  const count = (s) => items.filter((i) => i.status === s).length;

  return (
    <section className="wrap" style={{ padding: "40px 20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <h1>Owner Dashboard</h1>
        <form action={logout}><button className="btn ghost">Logout</button></form>
      </div>
      <p>
        Total: {items.length} · Pending: {count("PENDING")} · Confirmed: {count("CONFIRMED")} · Completed: {count("COMPLETED")}
      </p>
      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Ref</th><th>Date &amp; time</th><th>Customer</th><th>Service</th><th>Notes</th><th>Status</th></tr>
          </thead>
          <tbody>
            {items.map((a) => (
              <tr key={a.id}>
                <td>{a.ref}</td>
                <td>{a.appointmentDate.toISOString().slice(0, 10)} {a.appointmentTime}</td>
                <td>{a.customerName}<br /><span className="muted">{a.phone}</span><br />{a.email}</td>
                <td>{a.service.name}</td>
                <td>{a.notes}</td>
                <td>
                  <form action={updateStatus} style={{ minWidth: 180 }}>
                    <input type="hidden" name="id" value={a.id} />
                    <select name="status" defaultValue={a.status}>
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <button className="btn" style={{ margin: 0 }}>Save</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
