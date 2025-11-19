import { notFound, redirect } from "next/navigation";

export default function DetailsPage({ params, searchParams }: { params: { studioSlug: string }; searchParams: Record<string, string> }) {
  if (!searchParams.serviceId || !searchParams.date || !searchParams.time) return notFound();

  async function submit(formData: FormData) {
    "use server";
    const qs = new URLSearchParams({
      serviceId: searchParams.serviceId,
      serviceName: searchParams.serviceName,
      duration: searchParams.duration,
      price: searchParams.price,
      date: searchParams.date,
      time: searchParams.time,
      customerName: formData.get("customerName") as string,
      customerEmail: formData.get("customerEmail") as string,
      customerPhone: (formData.get("customerPhone") as string) || "",
      notes: (formData.get("notes") as string) || "",
    });
    redirect(`/${params.studioSlug}/book/review?${qs.toString()}`);
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-wide text-brand">Step 3</p>
        <h1 className="font-heading text-2xl font-semibold">Your details</h1>
      </div>
      <form action={submit} className="space-y-4 rounded-brand border border-brand/10 p-6">
        <label className="block space-y-1">
          <span className="text-sm font-medium">Name</span>
          <input name="customerName" required className="w-full rounded-brand border px-3 py-2" />
        </label>
        <label className="block space-y-1">
          <span className="text-sm font-medium">Email</span>
          <input type="email" name="customerEmail" required className="w-full rounded-brand border px-3 py-2" />
        </label>
        <label className="block space-y-1">
          <span className="text-sm font-medium">Phone</span>
          <input name="customerPhone" className="w-full rounded-brand border px-3 py-2" />
        </label>
        <label className="block space-y-1">
          <span className="text-sm font-medium">Notes</span>
          <textarea name="notes" className="w-full rounded-brand border px-3 py-2" rows={3} />
        </label>
        <label className="inline-flex items-center gap-2 text-sm">
          <input type="checkbox" name="marketingOptIn" className="h-4 w-4 rounded" defaultChecked />
          Save me as customer for future bookings
        </label>
        <button type="submit" className="rounded-brand bg-brand px-4 py-2 font-semibold text-brandForeground">
          Continue to review
        </button>
      </form>
    </div>
  );
}
