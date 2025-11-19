import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  const payload = await request.json();
  const { studioSlug, invoiceId, amount, method, reference, createdBy } = payload;

  const studio = await prisma.studio.findUnique({ where: { slug: studioSlug } });
  if (!studio) return NextResponse.json({ error: "Studio not found" }, { status: 404 });

  const invoice = await prisma.invoice.findUnique({ where: { id: invoiceId } });
  if (!invoice || invoice.studioId !== studio.id) return NextResponse.json({ error: "Invoice not found" }, { status: 404 });

  const payment = await prisma.payment.create({
    data: {
      studioId: studio.id,
      invoiceId,
      amount,
      paymentDate: new Date(),
      method,
      reference: reference ?? null,
      createdBy,
    },
  });

  // Update invoice status
  const paidAmount = await prisma.payment.aggregate({
    _sum: { amount: true },
    where: { invoiceId },
  });
  const status = (paidAmount._sum.amount ?? 0) >= invoice.total ? "PAID" : "PARTIALLY_PAID";
  await prisma.invoice.update({ where: { id: invoiceId }, data: { status } });

  // Create a simple journal entry
  const cashAccount = await prisma.account.findFirst({ where: { studioId: studio.id, type: "ASSET" } });
  const incomeAccount = await prisma.account.findFirst({ where: { studioId: studio.id, type: "INCOME" } });
  if (cashAccount && incomeAccount) {
    await prisma.journalEntry.create({
      data: {
        studioId: studio.id,
        date: new Date(),
        description: `Payment for invoice ${invoice.invoiceNumber}`,
        createdBy,
        lines: {
          create: [
            { accountId: cashAccount.id, debit: amount, credit: 0 },
            { accountId: incomeAccount.id, debit: 0, credit: amount },
          ],
        },
      },
    });
  }

  return NextResponse.json(payment);
}
