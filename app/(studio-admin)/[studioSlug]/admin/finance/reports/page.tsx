import { prisma } from "@/lib/db";
import { getStudioBySlug } from "@/lib/studios";

async function getBalances(studioId: string) {
  const lines = await prisma.journalLine.findMany({
    where: { account: { studioId } },
    include: { account: true },
  });
  const balances: Record<string, { type: string; name: string; balance: number }> = {};
  for (const line of lines) {
    const key = line.accountId;
    balances[key] ??= { type: line.account.type, name: line.account.name, balance: 0 };
    balances[key].balance += line.debit - line.credit;
  }
  return balances;
}

export default async function ReportsPage({ params }: { params: { studioSlug: string } }) {
  const studio = await getStudioBySlug(params.studioSlug);
  if (!studio) return <div className="p-8">Studio not found.</div>;

  const balances = await getBalances(studio.id);
  const income = Object.values(balances).filter((b) => b.type === "INCOME");
  const expenses = Object.values(balances).filter((b) => b.type === "EXPENSE");
  const assets = Object.values(balances).filter((b) => b.type === "ASSET");
  const liabilities = Object.values(balances).filter((b) => b.type === "LIABILITY");
  const equity = Object.values(balances).filter((b) => b.type === "EQUITY");

  const totalIncome = income.reduce((sum, i) => sum + i.balance, 0);
  const totalExpenses = expenses.reduce((sum, i) => sum + i.balance, 0);
  const netProfit = totalIncome - totalExpenses;
  const totalAssets = assets.reduce((sum, i) => sum + i.balance, 0);
  const totalLiabilities = liabilities.reduce((sum, i) => sum + i.balance, 0);
  const totalEquity = equity.reduce((sum, i) => sum + i.balance, 0);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-wide text-brand">Finance</p>
        <h1 className="font-heading text-2xl font-semibold">P&L and Balance Sheet</h1>
      </div>

      <section className="rounded-brand border border-brand/10 p-6">
        <h2 className="font-heading text-xl">Profit &amp; Loss</h2>
        <div className="mt-4 space-y-2">
          {income.map((acct) => (
            <div key={acct.name} className="flex justify-between text-sm">
              <span>{acct.name}</span>
              <span className="font-semibold text-brand">₱{acct.balance.toLocaleString()}</span>
            </div>
          ))}
          {expenses.map((acct) => (
            <div key={acct.name} className="flex justify-between text-sm text-text/80">
              <span>{acct.name}</span>
              <span>₱{acct.balance.toLocaleString()}</span>
            </div>
          ))}
          <div className="mt-4 flex justify-between border-t border-brand/10 pt-3 text-base font-semibold">
            <span>Net Profit</span>
            <span>₱{netProfit.toLocaleString()}</span>
          </div>
        </div>
      </section>

      <section className="rounded-brand border border-brand/10 p-6">
        <h2 className="font-heading text-xl">Balance Sheet</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <h3 className="font-semibold">Assets</h3>
            {assets.map((acct) => (
              <div key={acct.name} className="flex justify-between text-sm">
                <span>{acct.name}</span>
                <span>₱{acct.balance.toLocaleString()}</span>
              </div>
            ))}
            <div className="flex justify-between border-t border-brand/10 pt-2 font-semibold">
              <span>Total Assets</span>
              <span>₱{totalAssets.toLocaleString()}</span>
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold">Liabilities</h3>
            {liabilities.map((acct) => (
              <div key={acct.name} className="flex justify-between text-sm">
                <span>{acct.name}</span>
                <span>₱{acct.balance.toLocaleString()}</span>
              </div>
            ))}
            <div className="flex justify-between border-t border-brand/10 pt-2 font-semibold">
              <span>Total Liabilities</span>
              <span>₱{totalLiabilities.toLocaleString()}</span>
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold">Equity</h3>
            {equity.map((acct) => (
              <div key={acct.name} className="flex justify-between text-sm">
                <span>{acct.name}</span>
                <span>₱{acct.balance.toLocaleString()}</span>
              </div>
            ))}
            <div className="flex justify-between border-t border-brand/10 pt-2 font-semibold">
              <span>Total Equity</span>
              <span>₱{totalEquity.toLocaleString()}</span>
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-between rounded-brand bg-brand/5 p-3 text-sm font-semibold">
          <span>Check</span>
          <span>Assets ({totalAssets.toLocaleString()}) = Liabilities + Equity ({(totalLiabilities + totalEquity).toLocaleString()})</span>
        </div>
      </section>
    </div>
  );
}
