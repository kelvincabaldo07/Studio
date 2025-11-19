import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  const payload = await request.json();
  const { studioSlug, bookingId, customerId, serviceName, unitPrice } = payload;

  const studio = await prisma.studio.findUnique({ where: { slug: studioSlug } });
  if (!studio) return NextResponse.json({ error: "Studio not found" }, { status: 404 });

  const invoiceNumber = `INV-${new Date().getFullYear()}-${Math.floor(Math.random() * 9000 + 1000)}`;
  const invoice = await prisma.invoice.create({
    data: {
      studioId: studio.id,
      bookingId,
      customerId,
      invoiceNumber,
      issueDate: new Date(),
      dueDate: null,
      status: "SENT",
      currency: "PHP",
      subtotal: unitPrice,
      taxAmount: 0,
      total: unitPrice,
      notes: null,
      lines: {
        create: [{
          description: serviceName ?? "Session",
          quantity: 1,
          unitPrice,
          lineTotal: unitPrice,
        }],
      },
    },
    include: { lines: true },
  });

  return NextResponse.json(invoice);
}
