import { revalidatePath } from "next/cache";
import { getStudioBySlug, updateStudioTheme } from "@/lib/studios";

const headingFonts = ["Montserrat", "Poppins", "Playfair Display", "Inter"];
const bodyFonts = ["Inter", "Open Sans", "DM Sans", "Work Sans"];
const borderRadiusOptions: Record<string, string> = {
  Subtle: "0.5rem",
  Rounded: "0.75rem",
  Pill: "9999px",
};

export default async function BrandSettingsPage({ params }: { params: { studioSlug: string } }) {
  const studio = await getStudioBySlug(params.studioSlug);
  if (!studio) return <div className="p-6">Studio not found.</div>;

  async function updateStudio(formData: FormData) {
    "use server";
    const payload = {
      name: formData.get("name") as string,
      logoUrl: (formData.get("logoUrl") as string) || null,
      primaryColor: formData.get("primaryColor") as string,
      secondaryColor: formData.get("secondaryColor") as string,
      accentColor: formData.get("accentColor") as string,
      backgroundColor: formData.get("backgroundColor") as string,
      textColor: formData.get("textColor") as string,
      headingFont: formData.get("headingFont") as string,
      bodyFont: formData.get("bodyFont") as string,
      borderRadius: formData.get("borderRadius") as string,
      customDomain: (formData.get("customDomain") as string) || null,
    };
    await updateStudioTheme(params.studioSlug, payload);
    revalidatePath(`/${params.studioSlug}/admin/settings/brand`);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-wide text-brand">Branding</p>
          <h1 className="font-heading text-2xl font-semibold">White-label theme</h1>
        </div>
        {studio.logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={studio.logoUrl} alt={studio.name} className="h-12 w-12 rounded-brand" />
        ) : null}
      </div>

      <form action={updateStudio} className="grid gap-6 rounded-brand border border-brand/10 bg-white/80 p-6 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-1">
            <span className="text-sm font-medium">Studio name</span>
            <input name="name" defaultValue={studio.name} className="w-full rounded-brand border px-3 py-2" required />
          </label>
          <label className="space-y-1">
            <span className="text-sm font-medium">Logo URL</span>
            <input name="logoUrl" defaultValue={studio.logoUrl ?? ""} className="w-full rounded-brand border px-3 py-2" />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            { name: "primaryColor", label: "Primary color" },
            { name: "secondaryColor", label: "Secondary color" },
            { name: "accentColor", label: "Accent color" },
            { name: "backgroundColor", label: "Background color" },
            { name: "textColor", label: "Text color" },
          ].map((field) => (
            <label key={field.name} className="space-y-1">
              <span className="text-sm font-medium">{field.label}</span>
              <input
                type="color"
                name={field.name}
                defaultValue={(studio as any)[field.name]}
                className="h-10 w-full rounded-brand border px-3 py-2"
              />
            </label>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <label className="space-y-1">
            <span className="text-sm font-medium">Heading font</span>
            <select name="headingFont" defaultValue={studio.headingFont} className="w-full rounded-brand border px-3 py-2">
              {headingFonts.map((font) => (
                <option key={font}>{font}</option>
              ))}
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-sm font-medium">Body font</span>
            <select name="bodyFont" defaultValue={studio.bodyFont} className="w-full rounded-brand border px-3 py-2">
              {bodyFonts.map((font) => (
                <option key={font}>{font}</option>
              ))}
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-sm font-medium">Border radius</span>
            <select name="borderRadius" defaultValue={studio.borderRadius} className="w-full rounded-brand border px-3 py-2">
              {Object.entries(borderRadiusOptions).map(([label, value]) => (
                <option key={label} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="space-y-1">
          <span className="text-sm font-medium">Custom domain</span>
          <input name="customDomain" defaultValue={studio.customDomain ?? ""} className="w-full rounded-brand border px-3 py-2" />
        </label>

        <div className="rounded-brand border border-brand/10 bg-brand/5 p-4">
          <p className="font-semibold">Live preview</p>
          <div className="mt-3 flex items-center gap-4 rounded-brand bg-background p-4 text-text" style={{
            backgroundColor: studio.backgroundColor,
            color: studio.textColor,
            borderRadius: studio.borderRadius,
          }}>
            <div className="rounded-brand bg-brand px-3 py-2 text-brandForeground" style={{
              backgroundColor: studio.primaryColor,
              color: studio.secondaryColor,
              borderRadius: studio.borderRadius,
            }}>
              Primary button
            </div>
            <div className="rounded-brand border border-brand/20 px-3 py-2" style={{ borderColor: studio.accentColor }}>
              <p className="font-heading text-lg" style={{ fontFamily: studio.headingFont }}>
                Heading sample
              </p>
              <p className="font-body text-sm" style={{ fontFamily: studio.bodyFont }}>
                Body text preview using your selected tokens.
              </p>
            </div>
          </div>
        </div>

        <button type="submit" className="w-fit rounded-brand bg-brand px-4 py-2 font-semibold text-brandForeground">
          Save theme
        </button>
      </form>
    </div>
  );
}
