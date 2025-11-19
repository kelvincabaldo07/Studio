import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  const payload = await request.json();
  const { studioSlug, serviceId, customerName, customerEmail, customerPhone, startDateTime, endDateTime, notes } = payload;

  const studio = await prisma.studio.findUnique({ where: { slug: studioSlug } });
  if (!studio) return NextResponse.json({ error: "Studio not found" }, { status: 404 });

  const service = await prisma.service.findUnique({ where: { id: serviceId } });
  if (!service || service.studioId !== studio.id) {
    return NextResponse.json({ error: "Service not found" }, { status: 404 });
  }

  const booking = await prisma.booking.create({
    data: {
      studioId: studio.id,
      serviceId: service.id,
      customerId: null,
      customerName,
      customerEmail,
      customerPhone,
      startDateTime: new Date(startDateTime),
      endDateTime: new Date(endDateTime),
      status: "CONFIRMED",
      source: "WEB",
      notes: notes ?? null,
    },
  });

  return NextResponse.json(booking);
}
