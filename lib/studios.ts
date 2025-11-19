import { prisma } from "./db";

export async function getStudioBySlug(slug: string) {
  return prisma.studio.findUnique({ where: { slug } });
}

export async function updateStudioTheme(slug: string, data: {
  name?: string;
  logoUrl?: string | null;
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  backgroundColor?: string;
  textColor?: string;
  headingFont?: string;
  bodyFont?: string;
  borderRadius?: string;
  customDomain?: string | null;
}) {
  return prisma.studio.update({ where: { slug }, data });
}

export function studioToCssVariables(studio: {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  headingFont: string;
  bodyFont: string;
  borderRadius: string;
}) {
  return {
    "--color-brand": studio.primaryColor,
    "--color-brand-foreground": studio.secondaryColor,
    "--color-background": studio.backgroundColor,
    "--color-text": studio.textColor,
    "--color-accent": studio.accentColor,
    "--font-heading": studio.headingFont,
    "--font-body": studio.bodyFont,
    "--radius-brand": studio.borderRadius,
  } as Record<string, string>;
}
