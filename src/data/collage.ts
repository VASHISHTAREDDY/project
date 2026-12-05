export interface CollageFrame {
  /** 1-based canonical identifier */
  id: number;
  src: string;
  title: string;
  architect: string;
  location: string;
  year: string;
  material: string;
  orientation: "portrait" | "landscape";
  /** Which continuous marquee band the plate rides inside */
  ribbon: "upper" | "lower";
  /** Percentage of the ribbon height (creates authentic asymmetric pinboard sizing) */
  heightPct: number;
  /** Target aspect ratio string CSS value (`w / h`) matching photo orientation */
  aspectRatio: string;
  /** Vertical anchoring within the horizontal collage band */
  align: "start" | "center" | "end";
}

/**
 * 20 real-life executed architectural works split across two staggered asymmetric
 * collage bands gliding left-to-right endlessly around the LIME STUDIO wordmark.
 */
export const COLLAGE_WORKS: CollageFrame[] = [
  // --- UPPER COLLAGE BAND (10 plates) ---
  {
    id: 1,
    src: "/images/collage/arch-05.jpg",
    title: "Sunny Hills Cidori Pavilion",
    architect: "Kengo Kuma",
    location: "Tokyo, Japan",
    year: "2013",
    material: "Japanese Cedar Lattice",
    orientation: "portrait",
    ribbon: "upper",
    heightPct: 94,
    aspectRatio: "3 / 4",
    align: "end",
  },
  {
    id: 2,
    src: "/images/collage/arch-01.jpg",
    title: "Hyogo Prefectural Museum Rotunda",
    architect: "Tadao Ando",
    location: "Kobe, Japan",
    year: "2002",
    material: "Precast Exposed Concrete",
    orientation: "landscape",
    ribbon: "upper",
    heightPct: 78,
    aspectRatio: "4 / 3",
    align: "start",
  },
  {
    id: 3,
    src: "/images/collage/arch-14.jpg",
    title: "Kunsthaus Bregenz Facade",
    architect: "Peter Zumthor",
    location: "Bregenz, Austria",
    year: "1997",
    material: "Etched Frosted Glass Shingles",
    orientation: "landscape",
    ribbon: "upper",
    heightPct: 86,
    aspectRatio: "16 / 10",
    align: "end",
  },
  {
    id: 4,
    src: "/images/collage/arch-06.jpg",
    title: "Fallingwater Residence",
    architect: "Frank Lloyd Wright",
    location: "Mill Run, Pennsylvania",
    year: "1939",
    material: "Cantilevered Concrete & Sandstone",
    orientation: "portrait",
    ribbon: "upper",
    heightPct: 92,
    aspectRatio: "3 / 4",
    align: "center",
  },
  {
    id: 5,
    src: "/images/collage/arch-13.jpg",
    title: "Museum Voorlinden Colonnade",
    architect: "Kraaijvanger Architects",
    location: "Wassenaar, Netherlands",
    year: "2016",
    material: "Natural Stone & Louvered Roof",
    orientation: "landscape",
    ribbon: "upper",
    heightPct: 76,
    aspectRatio: "3 / 2",
    align: "start",
  },
  {
    id: 6,
    src: "/images/collage/arch-09.jpg",
    title: "Cube Berlin Glass Envelope",
    architect: "3XN Architects",
    location: "Berlin, Germany",
    year: "2020",
    material: "Folded Solar-Control Glazing",
    orientation: "portrait",
    ribbon: "upper",
    heightPct: 95,
    aspectRatio: "3 / 4",
    align: "end",
  },
  {
    id: 7,
    src: "/images/collage/arch-03.jpg",
    title: "Vitra Conference Pavilion Wall",
    architect: "Tadao Ando",
    location: "Weil am Rhein, Germany",
    year: "1993",
    material: "Fair-Faced Silky Concrete",
    orientation: "landscape",
    ribbon: "upper",
    heightPct: 74,
    aspectRatio: "4 / 3",
    align: "center",
  },
  {
    id: 8,
    src: "/images/collage/arch-11.jpg",
    title: "Farnsworth House Pavilion",
    architect: "Mies van der Rohe",
    location: "Plano, Illinois",
    year: "1951",
    material: "White Structural Steel & Clear Glass",
    orientation: "landscape",
    ribbon: "upper",
    heightPct: 88,
    aspectRatio: "16 / 10",
    align: "start",
  },
  {
    id: 9,
    src: "/images/collage/arch-16.jpg",
    title: "Teshima Art Museum Portal",
    architect: "Ryue Nishizawa",
    location: "Teshima, Japan",
    year: "2010",
    material: "Seamless Freeform White Concrete",
    orientation: "portrait",
    ribbon: "upper",
    heightPct: 90,
    aspectRatio: "3 / 4",
    align: "end",
  },
  {
    id: 10,
    src: "/images/collage/arch-04.jpg",
    title: "Barcelona Pavilion Courtyard",
    architect: "Mies van der Rohe",
    location: "Barcelona, Spain",
    year: "1929",
    material: "Roman Travertine & Chromed Steel",
    orientation: "landscape",
    ribbon: "upper",
    heightPct: 82,
    aspectRatio: "4 / 3",
    align: "center",
  },

  // --- LOWER COLLAGE BAND (10 plates) ---
  {
    id: 11,
    src: "/images/collage/arch-18.jpg",
    title: "Church of the Light",
    architect: "Tadao Ando",
    location: "Ibaraki, Osaka",
    year: "1989",
    material: "Board-Formed Cast Concrete",
    orientation: "portrait",
    ribbon: "lower",
    heightPct: 94,
    aspectRatio: "3 / 4",
    align: "start",
  },
  {
    id: 12,
    src: "/images/collage/arch-07.jpg",
    title: "Lucas Glass House Walkway",
    architect: "Bill & Ruth Lucas",
    location: "Sydney, Australia",
    year: "1957",
    material: "Hardwood Louvers & Steel",
    orientation: "landscape",
    ribbon: "lower",
    heightPct: 80,
    aspectRatio: "4 / 3",
    align: "end",
  },
  {
    id: 13,
    src: "/images/collage/arch-10.jpg",
    title: "CaixaForum Living Elevation",
    architect: "Herzog & de Meuron",
    location: "Madrid, Spain",
    year: "2008",
    material: "Corten Steel & Exposed Brick",
    orientation: "landscape",
    ribbon: "lower",
    heightPct: 86,
    aspectRatio: "3 / 2",
    align: "start",
  },
  {
    id: 14,
    src: "/images/collage/arch-02.jpg",
    title: "Lee U-Fan Museum Forecourt",
    architect: "Tadao Ando",
    location: "Naoshima, Japan",
    year: "2010",
    material: "Poured Concrete & Meadow Earth",
    orientation: "landscape",
    ribbon: "lower",
    heightPct: 74,
    aspectRatio: "4 / 3",
    align: "center",
  },
  {
    id: 15,
    src: "/images/collage/arch-17.jpg",
    title: "Tama Art University Arcade",
    architect: "Toyo Ito",
    location: "Tokyo, Japan",
    year: "2007",
    material: "Thin Steel-Plate Arches & Concrete",
    orientation: "landscape",
    ribbon: "lower",
    heightPct: 90,
    aspectRatio: "3 / 2",
    align: "end",
  },
  {
    id: 16,
    src: "/images/collage/arch-12.jpg",
    title: "Maison Hermès Glass Lantern",
    architect: "Renzo Piano",
    location: "Ginza, Tokyo",
    year: "2001",
    material: "Artisanal Illuminated Glass Blocks",
    orientation: "landscape",
    ribbon: "lower",
    heightPct: 84,
    aspectRatio: "4 / 3",
    align: "start",
  },
  {
    id: 17,
    src: "/images/collage/arch-20.jpg",
    title: "Rolex Learning Center Vaults",
    architect: "SANAA",
    location: "Lausanne, Switzerland",
    year: "2010",
    material: "Post-Tensioned Concrete Shells",
    orientation: "landscape",
    ribbon: "lower",
    heightPct: 76,
    aspectRatio: "16 / 10",
    align: "center",
  },
  {
    id: 18,
    src: "/images/collage/arch-08.jpg",
    title: "Oslo Opera House Cantilever",
    architect: "Snøhetta",
    location: "Oslo, Norway",
    year: "2008",
    material: "Carrara Marble & Anodized Aluminum",
    orientation: "landscape",
    ribbon: "lower",
    heightPct: 88,
    aspectRatio: "3 / 2",
    align: "start",
  },
  {
    id: 19,
    src: "/images/collage/arch-15.jpg",
    title: "Benesse House Park Wing",
    architect: "Tadao Ando",
    location: "Naoshima, Japan",
    year: "2006",
    material: "Heavy Timber Truss & Concrete",
    orientation: "landscape",
    ribbon: "lower",
    heightPct: 78,
    aspectRatio: "4 / 3",
    align: "end",
  },
  {
    id: 20,
    src: "/images/collage/arch-19.jpg",
    title: "21st Century Museum Pavilion",
    architect: "SANAA",
    location: "Kanazawa, Japan",
    year: "2004",
    material: "Circular Curved Low-Iron Glass",
    orientation: "landscape",
    ribbon: "lower",
    heightPct: 84,
    aspectRatio: "4 / 3",
    align: "center",
  },
];

export const UPPER_RIBBON_WORKS = COLLAGE_WORKS.filter((w) => w.ribbon === "upper");
export const LOWER_RIBBON_WORKS = COLLAGE_WORKS.filter((w) => w.ribbon === "lower");

/**
 * Curated alternating upper/lower order for automatic full-screen spotlight tours.
 */
export const SPOTLIGHT_SEQUENCE: number[] = [
  15, // Maison Hermes Glass Lantern
  9,  // Barcelona Pavilion Courtyard
  12, // CaixaForum Living Elevation
  0,  // Sunny Hills Cidori Pavilion
  17, // Oslo Opera House
  7,  // Farnsworth House Pavilion
  10, // Church of the Light
  3,  // Fallingwater Residence
  14, // Tama Art University Arcade
  8,  // Teshima Art Museum Portal
  19, // 21st Century Museum Pavilion
  5,  // Cube Berlin Glass Envelope
  16, // Rolex Learning Center Vaults
  2,  // Kunsthaus Bregenz Facade
  11, // Lucas Glass House Walkway
  4,  // Museum Voorlinden Colonnade
  18, // Benesse House Park Wing
  1,  // Hyogo Museum Rotunda
  13, // Lee U-Fan Museum Forecourt
  6,  // Vitra Conference Wall
];
