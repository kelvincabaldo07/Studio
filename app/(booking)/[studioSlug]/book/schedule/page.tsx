import Link from "next/link";
import { notFound } from "next/navigation";

const slots = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00"];

export default function SchedulePage({ params, searchParams }: { params: { studioSlug: string }; searchParams: Record<string, string> }) {
  const { serviceId, serviceName, duration, price } = searchParams;
  if (!serviceId) return notFound();

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-wide text-brand">Step 2</p>
        <h1 className="font-heading text-2xl font-semibold">Choose a schedule</h1>
        <p className="text-text/80">{serviceName}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {slots.map((slot) => (
          <Link
            key={slot}
            href={`/${params.studioSlug}/book/details?serviceId=${serviceId}&serviceName=${serviceName}&duration=${duration}&price=${price}&date=${today}&time=${slot}`}
            className="rounded-brand border border-brand/10 p-4 hover:border-brand/40"
          >
            <p className="font-semibold">{slot}</p>
            <p className="text-sm text-text/70">{today}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
