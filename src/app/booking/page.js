import { prisma } from "@/lib/prisma";
import BookingForm from "@/components/BookingForm";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Book an Appointment",
  description: "Book your hair appointment at Ray's Hair Studio, Nanganallur, Chennai. Pay at salon.",
};

export default async function BookingPage() {
  const services = await prisma.service.findMany({
    where: { active: true },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });
  return (
    <section className="wrap" style={{ padding: "50px 20px" }}>
      <h1>Book an Appointment</h1>
      <BookingForm services={services} />
    </section>
  );
}
