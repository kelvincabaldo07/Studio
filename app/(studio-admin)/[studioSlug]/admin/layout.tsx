import Link from "next/link";
import { ReactNode } from "react";
import { getStudioBySlug, studioToCssVariables } from "@/lib/studios";

const navItems = [
  { href: "bookings", label: "Bookings" },
  { href: "customers", label: "Customers" },
  { href: "services", label: "Services" },
  { href: "invoices", label: "Invoices" },
  { href: "finance", label: "Finance" },
  { href: "settings/brand", label: "Brand" },
];

export default async function StudioAdminLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: { studioSlug: string };
}) {
  const studio = await getStudioBySlug(params.studioSlug);
  if (!studio) {
    return <div className="p-8">Studio not found.</div>;
  }

  const variables = studioToCssVariables(studio);

  return (
    <html lang="en">
      <body
        className="min-h-screen bg-background text-text font-body"
        style={variables as React.CSSProperties}
      >
        <div className="flex min-h-screen">
          <aside className="w-64 border-r border-brand/10 bg-brand/5 p-6">
            <div className="mb-8 flex items-center gap-3">
              {studio.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={studio.logoUrl} alt={studio.name} className="h-10 w-10 rounded-brand" />
              ) : null}
              <div>
                <p className="text-xs uppercase tracking-wide text-brand">Studio Admin</p>
                <h2 className="font-heading text-lg font-semibold">{studio.name}</h2>
              </div>
            </div>
            <nav className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={`/${studio.slug}/admin/${item.href}`}
                  className="block rounded-brand px-3 py-2 text-sm font-medium hover:bg-brand/10 hover:text-brand"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </aside>
          <main className="flex-1 p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-brand">Control Center</p>
                <h1 className="font-heading text-2xl font-semibold">{studio.name}</h1>
              </div>
              <div className="rounded-brand bg-brand px-4 py-2 text-sm font-semibold text-brandForeground">
                Logged in as admin
              </div>
            </div>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
