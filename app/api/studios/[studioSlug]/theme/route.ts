import { NextResponse } from "next/server";
import { updateStudioTheme } from "@/lib/studios";

export async function PATCH(
  request: Request,
  { params }: { params: { studioSlug: string } },
) {
  const body = await request.json();
  const updated = await updateStudioTheme(params.studioSlug, body);
  return NextResponse.json(updated);
}
