import Link from "next/link";
import { getStudioBySlug } from "@/lib/studios";

export default async function StudioLanding({ params }: { params: { studioSlug: string } }) {
  const studio = await getStudioBySlug(params.studioSlug);
  if (!studio) return <div className="p-8">Studio not found.</div>;

  return (
    <div className="space-y-4">
      <h1 className="font-heading text-3xl font-semibold">{studio.name}</h1>
      <p className="text-lg text-text/80">Book a self-shoot, photographer-led, or seasonal session.</p>
      <Link
        href={`/${studio.slug}/book`}
        className="inline-flex rounded-brand bg-brand px-4 py-2 font-semibold text-brandForeground"
      >
        Start booking
      </Link>
    </div>
  );
}
