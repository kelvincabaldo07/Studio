import { prisma } from "@/lib/db";
import { getStudioBySlug } from "@/lib/studios";

export default async function GeneralLedgerPage({ params }: { params: { studioSlug: string } }) {
  const studio = await getStudioBySlug(params.studioSlug);
  if (!studio) return <div className="p-8">Studio not found.</div>;

  const entries = await prisma.journalEntry.findMany({
    where: { studioId: studio.id },
    include: { lines: { include: { account: true } } },
    orderBy: { date: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-wide text-brand">Finance</p>
        <h1 className="font-heading text-2xl font-semibold">General Ledger</h1>
      </div>
      <div className="space-y-4">
        {entries.map((entry) => (
          <div key={entry.id} className="rounded-brand border border-brand/10 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-heading font-semibold">{entry.description}</p>
                <p className="text-sm text-text/70">{new Date(entry.date).toLocaleDateString()}</p>
              </div>
              <span className="rounded-brand bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">Balanced</span>
            </div>
            <table className="mt-3 w-full text-sm">
              <thead>
                <tr className="text-left text-text/60">
                  <th>Account</th>
                  <th className="text-right">Debit</th>
                  <th className="text-right">Credit</th>
                </tr>
              </thead>
              <tbody>
                {entry.lines.map((line) => (
                  <tr key={line.id} className="border-t border-brand/10">
                    <td className="py-1">{line.account.name}</td>
                    <td className="py-1 text-right">{line.debit}</td>
                    <td className="py-1 text-right">{line.credit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}
