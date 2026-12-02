export interface ArchitecturalMaterial {
  id: string;
  code: string;
  name: string;
  shortTitle: string;
  swatchColor: string;
  imageSrc: string;
  imageAlt: string;
  originQuarry: string;
  surfaceFinishAndPatina: string;
  thermalAcoustic: string;
  poeticNote: string;
  pairedProjectSlugs: string[];
}

export const MATERIALS: ArchitecturalMaterial[] = [
  {
    id: "deccan-basalt",
    code: "MAT-01",
    name: "Hand-Dressed Deccan Basalt",
    shortTitle: "Deccan Basalt",
    swatchColor: "#2C2B29",
    imageSrc: "/images/details/residence-material-basalt-teak.jpg",
    imageAlt: "Hand-dressed black Deccan basalt masonry meeting warm lime plaster and Burma teak",
    originQuarry: "Tandur & Zaheerabad Basalt Quarries, Telangana",
    surfaceFinishAndPatina:
      "Hand-chiseled split face with flamed water-court treads; darkens subtly when rain-washed and resists coastal glare.",
    thermalAcoustic:
      "High thermal flywheel mass (2,850 kg/m³) buffering diurnal heat spikes across exposed southern plinths.",
    poeticNote:
      "Grounds cantilevered volumes in geological permanence, registering shadow movement across every coarse chisel mark.",
    pairedProjectSlugs: ["residence-in-stone", "deccan-ridge-retreat"],
  },
  {
    id: "slaked-lime-plaster",
    code: "MAT-02",
    name: "Breathable Slaked Lime Plaster",
    shortTitle: "Lime Plaster",
    swatchColor: "#DFD9CE",
    imageSrc: "/images/details/gallery-material-plinth.jpg",
    imageAlt: "Hand-troweled slaked lime plaster gallery plane diffused by zenithal daylight",
    originQuarry: "Kiln-Slaked Pit Lime, Rajasthan & Mineral Pigments",
    surfaceFinishAndPatina:
      "Three-coat hand-burnished marmorino finished with natural beeswax soap; develops gentle cloud-like tonal depth over decades.",
    thermalAcoustic:
      "Vapor-permeable mineral skin regulating indoor humidity while softening mid-frequency gallery reverberation.",
    poeticNote:
      "Replaces clinical drywall with an atmospheric membrane that drinks morning light and returns a warm mineral glow.",
    pairedProjectSlugs: ["residence-in-stone", "the-travertine-gallery", "monolith-courtyard"],
  },
  {
    id: "burma-teak",
    code: "MAT-03",
    name: "Reclaimed Burma Teak",
    shortTitle: "Burma Teak",
    swatchColor: "#755233",
    imageSrc: "/images/details/monolith-joinery.jpg",
    imageAlt: "Seasoned Burma teak and smoked timber millwork in a sunlit architectural alcove",
    originQuarry: "Certified Architectural Salvage & Aged Colonial Timbers",
    surfaceFinishAndPatina:
      "Quarter-sawn, wire-brushed, and oiled with cold-pressed tung oil; ages from warm amber-chestnut to silver-taupe outdoors.",
    thermalAcoustic:
      "Natural silica and tectoquinone resin content delivers multi-decade monsoon resilience and warm acoustic absorption.",
    poeticNote:
      "Lines deep recessed soffits and tall pivoting thresholds so heavy stone architecture welcomes human touch.",
    pairedProjectSlugs: ["residence-in-stone", "pavilion-of-silence", "chhatarpur-house"],
  },
  {
    id: "unlacquered-brass-copper",
    code: "MAT-04",
    name: "Unlacquered Brushed Brass & Copper",
    shortTitle: "Brushed Bronze",
    swatchColor: "#7A6A53",
    imageSrc: "/images/details/deccan-material-earth.jpg",
    imageAlt: "Patinated copper fascia and warm earth stratification under evening soffit lighting",
    originQuarry: "Architectural Foundry Sheet & Custom-Milled Profiles",
    surfaceFinishAndPatina:
      "Hand-grained hairline satin with zero synthetic lacquer; oxidizes organically along touchpoints and drip edges.",
    thermalAcoustic:
      "Precision structural flashing, shadow-gap reveals, and weighted hardware engineered for century-scale tolerance.",
    poeticNote:
      "Marks time honestly along threshold channels, pendant stems, and cantilevered roof eaves.",
    pairedProjectSlugs: ["deccan-ridge-retreat", "the-travertine-gallery", "chhatarpur-house"],
  },
  {
    id: "travertine-kota",
    code: "MAT-05",
    name: "Honed Roman Travertine & Kota",
    shortTitle: "Roman Travertine",
    swatchColor: "#C7BFA9",
    imageSrc: "/images/details/monolith-material-travertine.jpg",
    imageAlt: "Book-matched vein-cut Roman travertine hearth bathed in slatted afternoon sunlight",
    originQuarry: "Tivoli Vein-Cut Blocks & Ramganj Mandi Kota, Rajasthan",
    surfaceFinishAndPatina:
      "Unfilled dry-honed pores and leather-finished limestone slabs laid with 1.5mm zero-lippage hairline joints.",
    thermalAcoustic:
      "Cool barefoot conductivity across semi-open verandahs paired with dense mineral mass around architectural hearths.",
    poeticNote:
      "Records prehistoric geological strata as quiet horizontal bands across hearths, plinths, and stepped water terraces.",
    pairedProjectSlugs: ["monolith-courtyard", "pavilion-of-silence", "the-travertine-gallery"],
  },
];
