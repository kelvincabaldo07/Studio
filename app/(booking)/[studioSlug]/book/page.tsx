import Link from "next/link";
import { getStudioBySlug } from "@/lib/studios";

const servicesByCategory = {
  SELF_SHOOT: [
    { id: "self-15", name: "Self-Shoot 15", description: "15-minute quick session", durationMin: 15, price: 1200 },
    { id: "self-30", name: "Self-Shoot 30", description: "30-minute creative session", durationMin: 30, price: 2000 },
  ],
  WITH_PHOTOGRAPHER: [
    { id: "pro-60", name: "With Photographer", description: "60 minutes with pro", durationMin: 60, price: 4500 },
  ],
  SEASONAL: [{ id: "holiday", name: "Holiday Set", description: "Seasonal backdrop", durationMin: 30, price: 2500 }],
};

export default async function SelectServicePage({ params }: { params: { studioSlug: string } }) {
  const studio = await getStudioBySlug(params.studioSlug);
  if (!studio) return <div className="p-8">Studio not found.</div>;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-wide text-brand">Step 1</p>
        <h1 className="font-heading text-2xl font-semibold">Select a service</h1>
      </div>
      <div className="space-y-4">
        {Object.entries(servicesByCategory).map(([category, services]) => (
          <div key={category} className="space-y-2">
            <h2 className="font-heading text-lg font-semibold">{category.replace(/_/g, " ")}</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {services.map((service) => (
                <Link
                  key={service.id}
                  href={`/${studio.slug}/book/schedule?serviceId=${service.id}&duration=${service.durationMin}&price=${service.price}&serviceName=${encodeURIComponent(service.name)}`}
                  className="block rounded-brand border border-brand/10 p-4 hover:border-brand/40"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-heading text-lg font-semibold">{service.name}</h3>
                      <p className="text-sm text-text/70">{service.description}</p>
                    </div>
                    <div className="text-right font-semibold">
                      <p>{service.durationMin} min</p>
                      <p className="text-brand">₱{service.price.toLocaleString()}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
