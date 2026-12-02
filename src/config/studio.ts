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
  tagline: string;
  heroSubtitle: string;
  editorialStatement: string;
  city: string;
  address: string;
  email: string;
  phone: string;
  minimumCommission: string;
  copyrightYear: number;
  metrics: StudioMetric[];
  socialLinks: SocialLink[];
}

/**
 * Single source of truth for studio identity.
 * Swap `name`, `city`, or contact details here to rebrand the entire site in seconds.
 */
export const STUDIO_CONFIG: StudioConfig = {
  name: "STUDIO MONOLITH",
  tagline: "Architecture of Silence & Light",
  heroSubtitle:
    "Private Residences & Spatial Sanctuaries — Hyderabad · Mumbai · Alibaug",
  editorialStatement:
    "We design monolithic spaces shaped by climate, raw stone, and the quiet passage of daylight—built to endure for generations.",
  city: "Hyderabad · Mumbai · Alibaug",
  address: "Road No. 45, Jubilee Hills, Hyderabad",
  email: "commissions@studiomonolith.in",
  phone: "+91 40 2355 8100",
  minimumCommission: "₹1 Cr+",
  copyrightYear: 2026,
  metrics: [
    { value: "14+ Years", label: "of Practice" },
    { value: "₹1 Cr – ₹25 Cr+", label: "Commissions" },
    { value: "Pan-India & Global", label: "Sanctuaries" },
  ],
  socialLinks: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Journal", href: "https://architecturaldigest.in" },
  ],
};
