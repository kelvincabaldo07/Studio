import { ReactNode } from "react";
import { getStudioBySlug, studioToCssVariables } from "@/lib/studios";

export default async function BookingLayout({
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
        <header className="border-b border-brand/20 bg-brand text-brandForeground">
          <div className="mx-auto flex max-w-5xl items-center gap-4 px-6 py-4">
            {studio.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={studio.logoUrl} alt={studio.name} className="h-10 w-10 rounded-brand" />
            ) : null}
            <div>
              <p className="text-sm uppercase tracking-wide opacity-80">Book a session</p>
              <h1 className="font-heading text-xl font-semibold">{studio.name}</h1>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
      </body>
    </html>
  );
}
