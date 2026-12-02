export interface SocialLink {
  label: string;
  href: string;
}

export interface StudioMetric {
  value: string;
  label: string;
}

export interface StudioConfig {
  name: string;
  shortName: string;
  tagline: string;
  editorialSubtitle: string;
  city: string;
  address: string;
  coordinates: string;
  timeZone: string;
  email: string;
  phone: string;
  minimumCommission: string;
  annualCommissionCap: string;
  copyrightYear: number;
  metrics: StudioMetric[];
  socialLinks: SocialLink[];
}

/**
 * Single source of truth for studio identity.
 * Replace `name`, `coordinates`, `city`, or contact info here to rebrand across the entire site in 10 seconds.
 */
export const STUDIO_CONFIG: StudioConfig = {
  name: "ATELIER MONOLITH",
  shortName: "STUDIO [NAME]",
  tagline: "Monolithic Tactile Quiet Luxury",
  editorialSubtitle:
    "Bespoke private residences, estates, boutique hospitality, and cultural sanctuaries crafted through raw stone, filtered daylight, and unhurried proportion.",
  city: "Hyderabad · Mumbai · Bengaluru",
  address: "Plot 42, Road No. 45, Jubilee Hills, Hyderabad 500033",
  coordinates: "17.3850° N, 78.4867° E",
  timeZone: "Asia/Kolkata",
  email: "commissions@atelier-monolith.in",
  phone: "+91 40 2355 8100",
  minimumCommission: "₹1 Cr+",
  annualCommissionCap: "Accepting four private commissions annually.",
  copyrightYear: 2026,
  metrics: [
    { value: "14+ Years", label: "ARCHITECTURAL PRACTICE" },
    { value: "₹1 Cr – ₹25 Cr+", label: "COMMISSION SCALE" },
    { value: "Pan-India & Global", label: "GEOGRAPHIC REACH" },
  ],
  socialLinks: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Journal", href: "https://architecturaldigest.in" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
};
