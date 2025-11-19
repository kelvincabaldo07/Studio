import { notFound, redirect } from "next/navigation";

export default function ReviewPage({ params, searchParams }: { params: { studioSlug: string }; searchParams: Record<string, string> }) {
  const { serviceId, serviceName, duration, price, date, time, customerName, customerEmail, customerPhone, notes } = searchParams;
  if (!serviceId || !customerName || !customerEmail || !date || !time) return notFound();

  async function confirm() {
    "use server";
    const start = new Date(`${date}T${time}:00`);
    const end = new Date(start.getTime() + Number(duration || 60) * 60000);
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studioSlug: params.studioSlug,
        serviceId,
        customerName,
        customerEmail,
        customerPhone,
        startDateTime: start,
        endDateTime: end,
        notes,
      }),
    });
    redirect(`/${params.studioSlug}/book?success=1`);
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-wide text-brand">Step 4</p>
        <h1 className="font-heading text-2xl font-semibold">Review & confirm</h1>
      </div>
      <div className="space-y-2 rounded-brand border border-brand/10 p-6">
        <p className="font-semibold">{serviceName}</p>
        <p className="text-sm text-text/70">{duration} min • ₱{Number(price ?? 0).toLocaleString()}</p>
        <p className="text-sm">{date} at {time}</p>
        <p className="text-sm">{customerName}</p>
        <p className="text-sm text-text/70">{customerEmail}</p>
        {customerPhone ? <p className="text-sm text-text/70">{customerPhone}</p> : null}
        {notes ? <p className="text-sm text-text/70">Notes: {notes}</p> : null}
      </div>
      <form action={confirm}>
        <button type="submit" className="rounded-brand bg-brand px-4 py-2 font-semibold text-brandForeground">
          Confirm booking
        </button>
      </form>
    </div>
  );
}
