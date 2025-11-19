import { prisma } from "@/lib/db";
import { getStudioBySlug } from "@/lib/studios";

export default async function InvoicesPage({ params }: { params: { studioSlug: string } }) {
  const studio = await getStudioBySlug(params.studioSlug);
  if (!studio) return <div className="p-8">Studio not found.</div>;

  const invoices = await prisma.invoice.findMany({ where: { studioId: studio.id }, include: { payments: true } });

  async function createInvoice(formData: FormData) {
    "use server";
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/invoices`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studioSlug: params.studioSlug,
        bookingId: formData.get("bookingId"),
        customerId: formData.get("customerId"),
        serviceName: formData.get("serviceName"),
        unitPrice: Number(formData.get("unitPrice")),
      }),
    });
  }

  async function markPaid(formData: FormData) {
    "use server";
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/payments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studioSlug: params.studioSlug,
        invoiceId: formData.get("invoiceId"),
        amount: Number(formData.get("amount")),
        method: formData.get("method"),
        reference: formData.get("reference"),
        createdBy: "admin-user",
      }),
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-wide text-brand">Billing</p>
        <h1 className="font-heading text-2xl font-semibold">Invoices</h1>
      </div>

      <form action={createInvoice} className="grid gap-4 rounded-brand border border-brand/10 p-4">
        <div className="grid gap-2 md:grid-cols-3">
          <input name="bookingId" placeholder="Booking ID" className="rounded-brand border px-3 py-2" />
          <input name="customerId" placeholder="Customer ID" className="rounded-brand border px-3 py-2" />
          <input name="serviceName" placeholder="Service description" className="rounded-brand border px-3 py-2" />
          <input name="unitPrice" placeholder="Price in cents" className="rounded-brand border px-3 py-2" defaultValue={2500} />
        </div>
        <button type="submit" className="w-fit rounded-brand bg-brand px-4 py-2 font-semibold text-brandForeground">
          Create invoice
        </button>
      </form>

      <div className="grid gap-4">
        {invoices.map((invoice) => {
          const paid = invoice.payments.reduce((sum, p) => sum + p.amount, 0);
          const outstanding = invoice.total - paid;
          return (
            <div key={invoice.id} className="rounded-brand border border-brand/10 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-heading text-lg">{invoice.invoiceNumber}</p>
                  <p className="text-sm text-text/70">Status: {invoice.status}</p>
                  <p className="text-sm text-text/70">Total: ₱{invoice.total.toLocaleString()}</p>
                </div>
                <div className="text-right text-sm">
                  <p>Paid: ₱{paid.toLocaleString()}</p>
                  <p>Outstanding: ₱{outstanding.toLocaleString()}</p>
                </div>
              </div>
              <form action={markPaid} className="mt-3 grid gap-2 md:grid-cols-4">
                <input type="hidden" name="invoiceId" value={invoice.id} />
                <input name="amount" defaultValue={outstanding} className="rounded-brand border px-3 py-2" />
                <select name="method" className="rounded-brand border px-3 py-2">
                  <option>CASH</option>
                  <option>GCASH</option>
                  <option>MAYA</option>
                  <option>BANK_TRANSFER</option>
                  <option>CARD</option>
                </select>
                <input name="reference" placeholder="Reference" className="rounded-brand border px-3 py-2" />
                <button className="rounded-brand bg-brand px-3 py-2 text-sm font-semibold text-brandForeground">Mark paid</button>
              </form>
            </div>
          );
        })}
      </div>
    </div>
  );
}
