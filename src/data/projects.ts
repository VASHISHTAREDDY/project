export type WorkCategory = "RESIDENCES" | "VILLAS" | "HOSPITALITY";

export type AtmosphereMode = "daylight" | "dusk";

export interface AtmosphereGrade {
  mode: AtmosphereMode;
  label: string;
  filterCss: string;
  overlayTint: string;
  note: string;
}

export interface GalleryFrame {
  id: string;
  src: string;
  alt: string;
  note: string;
  layout: "full" | "diptych-left" | "diptych-right";
  aspect: "cinema" | "landscape" | "portrait" | "square";
}

export interface ArchitecturalWork {
  index: string;
  slug: string;
  title: string;
  category: WorkCategory;
  location: string;
  area: string;
  year: string;
  materials: string;
  ambientVideoUrl?: string;
  heroImage: string;
  heroAlt: string;
  leadInterior: {
    src: string;
    alt: string;
  };
  essay: [string, string];
  atmosphere: Record<AtmosphereMode, AtmosphereGrade>;
  frames: GalleryFrame[];
}

export const PROJECTS: ArchitecturalWork[] = [
  {
    index: "01",
    slug: "residence-in-stone",
    title: "Residence in Basalt & Light",
    category: "RESIDENCES",
    location: "Hyderabad",
    area: "14,500 sq.ft",
    year: "2026",
    materials: "Hand-dressed Basalt, Slaked Lime Plaster, Burma Teak, Brushed Bronze",
    heroImage: "/images/projects/residence-in-stone-hero.jpg",
    heroAlt:
      "Cantilevered lime-plaster and hand-dressed basalt volumes suspended above a tranquil travertine reflection court",
    leadInterior: {
      src: "/images/details/residence-cantilever.jpg",
      alt: "Deep Burma teak soffit hovering above shaded courtyard basalt walls",
    },
    essay: [
      "Anchored into a natural granitic shelf in Jubilee Hills, this private residence unfolds as a quiet dialogue between weighted stone and cantilevered plaster. Rather than imposing upon the terrain, lower living rooms lock directly into hand-dressed black basalt masonry, insulated beneath three-meter Burma teak eaves.",
      "Above a silent reflection court, sleeping pavilions finished in mineral lime plaster appear weightless against the afternoon sky. Sparse frangipani trees cast shifting shadows across honed travertine treads, allowing southern daylight to measure time softly across every room.",
    ],
    atmosphere: {
      daylight: {
        mode: "daylight",
        label: "DAYLIGHT",
        filterCss: "brightness(1.03) contrast(0.99) saturate(0.95)",
        overlayTint: "rgba(245, 242, 235, 0.06)",
        note: "Raking morning sun illuminates hand-troweled lime plaster while deep Burma teak soffits cool the basalt colonnade below.",
      },
      dusk: {
        mode: "dusk",
        label: "DUSK",
        filterCss: "brightness(0.76) contrast(1.12) sepia(0.14) saturate(0.88)",
        overlayTint: "rgba(14, 13, 12, 0.36)",
        note: "At twilight, concealed low-kelvin step washes float the travertine bridge above mirrored black stone water.",
      },
    },
    frames: [
      {
        id: "ris-full-1",
        src: "/images/projects/residence-in-stone-hero.jpg",
        alt: "Primary reflection court elevation bathed in golden morning light",
        note: "Hand-dressed Tandur basalt grounds the western gallery along an unbroken mirror of still water.",
        layout: "full",
        aspect: "cinema",
      },
      {
        id: "ris-dip-1",
        src: "/images/details/residence-material-basalt-teak.jpg",
        alt: "Burma teak timber soffit meeting lime plaster and dark basalt stone",
        note: "Recessed shadow reveals separate breathable lime plaster from load-bearing masonry.",
        layout: "diptych-left",
        aspect: "square",
      },
      {
        id: "ris-dip-2",
        src: "/images/details/residence-plinth.jpg",
        alt: "Stepped travertine plinth extending silently over still courtyard basin",
        note: "Monolithic travertine slabs cantilever over the reflection court toward the main threshold.",
        layout: "diptych-right",
        aspect: "landscape",
      },
    ],
  },
  {
    index: "02",
    slug: "pavilion-of-silence",
    title: "Pavilion of Silence",
    category: "VILLAS",
    location: "Alibaug",
    area: "11,200 sq.ft",
    year: "2025",
    materials: "Board-Formed Concrete, Honed Kota Stone, Reclaimed Teak, Raw Linen",
    heroImage: "/images/projects/pavilion-of-silence-hero.jpg",
    heroAlt:
      "Tall pivoting teak and glass doorway opening from a board-formed concrete hall onto a misty courtyard pool",
    leadInterior: {
      src: "/images/details/pavilion-threshold.jpg",
      alt: "Pivoting doorway threshold framing green Kota stone water court and palms",
    },
    essay: [
      "Conceived as a monsoon sanctuary along the Konkan coast, Pavilion of Silence narrows coastal architecture down to one calm axial breezeway between two monolithic concrete wings. Every wall preserves the warm timber grain of pine shuttering, softening solid mass under diffused sea mist.",
      "Double-height pivoting teak doors erase the threshold between interior gallery and courtyard water basin. Honed Kota limestone continues uninterrupted from sheltered hall to garden edge, deepening in tone whenever monsoon rain washes across the estate.",
    ],
    atmosphere: {
      daylight: {
        mode: "daylight",
        label: "DAYLIGHT",
        filterCss: "brightness(1.04) contrast(0.96) saturate(0.92)",
        overlayTint: "rgba(245, 242, 235, 0.08)",
        note: "Soft coastal haze draws luminous reflections from the green Kota pool across timber-grained concrete walls.",
      },
      dusk: {
        mode: "dusk",
        label: "DUSK",
        filterCss: "brightness(0.74) contrast(1.14) sepia(0.12) saturate(0.86)",
        overlayTint: "rgba(14, 13, 12, 0.38)",
        note: "Warm interior glow turns the monumental timber portal into a quiet lantern overlooking still evening palms.",
      },
    },
    frames: [
      {
        id: "pos-full-1",
        src: "/images/projects/pavilion-of-silence-hero.jpg",
        alt: "Axial corridor looking out through open pivoting glass doors",
        note: "Full-height pivoting bronze-and-teak doors invite cross-breezes through the central limestone spine.",
        layout: "full",
        aspect: "portrait",
      },
      {
        id: "pos-dip-1",
        src: "/images/details/pavilion-material-concrete.jpg",
        alt: "Carved reclaimed teak bench resting beside board-formed concrete wall",
        note: "An heirloom solid teak bench anchors the quiet entry threshold against raw shuttered concrete.",
        layout: "diptych-left",
        aspect: "square",
      },
      {
        id: "pos-dip-2",
        src: "/images/details/pavilion-threshold.jpg",
        alt: "Courtyard water court surrounded by coastal monsoon foliage",
        note: "Flush bronze floor channels carry monsoon water invisibly beneath honed limestone slabs.",
        layout: "diptych-right",
        aspect: "landscape",
      },
    ],
  },
  {
    index: "03",
    slug: "monolith-courtyard",
    title: "Monolith Courtyard",
    category: "RESIDENCES",
    location: "Bengaluru",
    area: "8,400 sq.ft",
    year: "2025",
    materials: "Roman Travertine, Smoked Oak, Mineral Lime Wash, Patinated Bronze",
    heroImage: "/images/projects/monolith-courtyard-hero.jpg",
    heroAlt:
      "Double-height living sanctuary anchored by a sculptural Roman travertine hearth and vertical timber louvers",
    leadInterior: {
      src: "/images/details/monolith-material-travertine.jpg",
      alt: "Sunlight striping a vein-cut Roman travertine hearth beside vertical timber screens",
    },
    essay: [
      "Tucked beneath old rain trees in Sadashivanagar, Monolith Courtyard shapes an introverted urban residence around height, silence, and rhythmic daylight. Its double-volume living hall orbits a single monolithic fireplace clad in dry-honed, vein-cut Roman travertine.",
      "Along the eastern boundary, tall smoked oak louvers filter crisp Bengaluru afternoon sunlight into moving columns across lime-washed plaster. Low linen seating and recessed dark-oak joinery yield the room entirely to stone and shadow.",
    ],
    atmosphere: {
      daylight: {
        mode: "daylight",
        label: "DAYLIGHT",
        filterCss: "brightness(1.03) contrast(1.01) saturate(0.96)",
        overlayTint: "rgba(245, 242, 235, 0.05)",
        note: "Vertical timber louvers slice afternoon daylight into slow kinetic bands across unfilled travertine pores.",
      },
      dusk: {
        mode: "dusk",
        label: "DUSK",
        filterCss: "brightness(0.75) contrast(1.13) sepia(0.16) saturate(0.90)",
        overlayTint: "rgba(14, 13, 12, 0.34)",
        note: "Pinpoint ceiling apertures wash only the geological bedding lines of the travertine hearth at nightfall.",
      },
    },
    frames: [
      {
        id: "mc-full-1",
        src: "/images/projects/monolith-courtyard-hero.jpg",
        alt: "Double-height living room featuring monumental travertine chimney breast",
        note: "Book-matched travertine forms an immovable architectural anchor beneath a six-meter lime ceiling.",
        layout: "full",
        aspect: "cinema",
      },
      {
        id: "mc-dip-1",
        src: "/images/details/monolith-joinery.jpg",
        alt: "Smoked oak library cabinetry and vertical mezzanine balustrade",
        note: "Bespoke smoked oak millwork aligns seamlessly with upper mezzanine apertures.",
        layout: "diptych-left",
        aspect: "portrait",
      },
      {
        id: "mc-dip-2",
        src: "/images/details/monolith-material-travertine.jpg",
        alt: "Warm sun bands crossing honed travertine hearth texture",
        note: "Dry-set mitered joints allow the fireplace surround to read as a single carved block.",
        layout: "diptych-right",
        aspect: "square",
      },
    ],
  },
  {
    index: "04",
    slug: "the-travertine-gallery",
    title: "The Travertine Gallery",
    category: "HOSPITALITY",
    location: "Mumbai",
    area: "6,800 sq.ft",
    year: "2025",
    materials: "Roman Classico Travertine, Marmorino Lime Plaster, Blackened Steel",
    heroImage: "/images/projects/travertine-gallery-hero.jpg",
    heroAlt:
      "Sculptural Roman travertine arch lined with blackened steel framing a skylight-washed sanctuary",
    leadInterior: {
      src: "/images/details/gallery-arch-steel.jpg",
      alt: "Close view of Roman travertine arch curve meeting cold-rolled blackened steel",
    },
    essay: [
      "Inserted inside a heritage footprint in Kala Ghoda, The Travertine Gallery conceives hospitality and exhibition space as pure spatial decompression. Guests cross beneath a thick Roman travertine archway sleeved in rolled blackened steel, leaving Mumbai's street cadence behind in a single step.",
      "Beyond the portal, seamless lime-plaster rooms open beneath diffused zenithal skylight scoops. Free of baseboards or hardware noise, every surface holds quiet stillness around sculptural limestone plinths.",
    ],
    atmosphere: {
      daylight: {
        mode: "daylight",
        label: "DAYLIGHT",
        filterCss: "brightness(1.04) contrast(0.97) saturate(0.92)",
        overlayTint: "rgba(245, 242, 235, 0.06)",
        note: "Zenithal skylight scoops wash rear lime plaster walls in cool north light behind the warm travertine threshold.",
      },
      dusk: {
        mode: "dusk",
        label: "DUSK",
        filterCss: "brightness(0.77) contrast(1.13) sepia(0.14) saturate(0.87)",
        overlayTint: "rgba(14, 13, 12, 0.34)",
        note: "Concealed cove illumination maintains gentle gallery glow inside the arched stone portal after dark.",
      },
    },
    frames: [
      {
        id: "ttg-full-1",
        src: "/images/projects/travertine-gallery-hero.jpg",
        alt: "Axial perspective through travertine arch into sunlit plaster hall",
        note: "Overhead skylight diffusion transforms seamless lime walls into soft atmospheric planes.",
        layout: "full",
        aspect: "portrait",
      },
      {
        id: "ttg-dip-1",
        src: "/images/details/gallery-arch-steel.jpg",
        alt: "Curved travertine voussoirs and waxed blackened steel reveal",
        note: "Precision-rolled steel sleeves the carved stone arch along a crisp recessed reveal.",
        layout: "diptych-left",
        aspect: "landscape",
      },
      {
        id: "ttg-dip-2",
        src: "/images/details/gallery-material-plinth.jpg",
        alt: "Solid travertine bench resting inside luminous plaster gallery",
        note: "Horizontal stone veining echoes stepped limestone joints across the gallery floor.",
        layout: "diptych-right",
        aspect: "square",
      },
    ],
  },
  {
    index: "05",
    slug: "deccan-ridge-retreat",
    title: "Deccan Ridge Retreat",
    category: "HOSPITALITY",
    location: "Coorg",
    area: "22,000 sq.ft",
    year: "2024",
    materials: "Rammed Laterite Earth, Split Basalt, Patinated Copper, Reclaimed Rosewood",
    heroImage: "/images/projects/deccan-ridge-retreat-hero.jpg",
    heroAlt:
      "Layered rammed-earth hospitality sanctuary perched over misty Coorg rainforest ridges at twilight",
    leadInterior: {
      src: "/images/details/deccan-pavilion-glow.jpg",
      alt: "Cantilevered glass hearth lounge glowing amber above rainforest mist",
    },
    essay: [
      "Resting along a steep coffee-estate contour in Kodagu, Deccan Ridge Retreat comprises twelve private suites and a cantilevered reading lounge sculpted directly from excavated iron-rich earth. Deep copper-clad roof eaves shelter stone colonnades against relentless monsoon rain.",
      "As evening mist rises from the valley floor, warm interior hearth light mirrors across a black basalt infinity basin—dissolving architecture quietly back into the surrounding shola canopy.",
    ],
    atmosphere: {
      daylight: {
        mode: "daylight",
        label: "DAYLIGHT",
        filterCss: "brightness(1.06) contrast(0.95) saturate(0.96)",
        overlayTint: "rgba(235, 240, 238, 0.1)",
        note: "Diffused cloud-forest light cools compacted red laterite walls beneath dark patinating copper overhangs.",
      },
      dusk: {
        mode: "dusk",
        label: "DUSK",
        filterCss: "brightness(0.90) contrast(1.06) saturate(1.0)",
        overlayTint: "rgba(14, 13, 12, 0.16)",
        note: "Amber lounge glow reflects softly across the basalt water basin as forest mist settles over the ridge.",
      },
    },
    frames: [
      {
        id: "drr-full-1",
        src: "/images/projects/deccan-ridge-retreat-hero.jpg",
        alt: "Twilight elevation of rammed-earth hospitality colonnade and cantilevered pavilion",
        note: "Low horizontal eaves track the mountain ridge contour above a still basalt reflection court.",
        layout: "full",
        aspect: "cinema",
      },
      {
        id: "drr-dip-1",
        src: "/images/details/deccan-material-earth.jpg",
        alt: "Compacted stratified rammed earth meeting split black basalt pier",
        note: "Site-excavated laterite lifts create natural mineral bands that deepen in monsoon air.",
        layout: "diptych-left",
        aspect: "square",
      },
      {
        id: "drr-dip-2",
        src: "/images/details/deccan-pavilion-glow.jpg",
        alt: "Frameless glass hearth pavilion hovering over Coorg rainforest",
        note: "Structural cantilevers suspend the shared hearth room directly into the upper canopy.",
        layout: "diptych-right",
        aspect: "landscape",
      },
    ],
  },
  {
    index: "06",
    slug: "chhatarpur-house",
    title: "Chhatarpur House",
    category: "VILLAS",
    location: "New Delhi",
    area: "12,600 sq.ft",
    year: "2024",
    materials: "Chiseled Dholpur Stone, Fluted Walnut, Roman Travertine, Aged Brass",
    heroImage: "/images/projects/chhatarpur-house-hero.jpg",
    heroAlt:
      "Serene double-aspect villa dining gallery in Dholpur stone and fluted walnut opening onto sunlit palms",
    leadInterior: {
      src: "/images/details/chhatarpur-walnut-slab.jpg",
      alt: "Sculpted Roman travertine table aligned beside fluted American walnut shelving",
    },
    essay: [
      "Set on two wooded acres in Chhatarpur, this private villa celebrates architectural joinery and hand-worked North Indian stone. Along its dining hall, chiseled Dholpur sandstone masonry faces full-height fluted walnut cabinetry in balanced stillness.",
      "At the center axis, a carved travertine slab rests beneath an unlacquered brass pendulum light, framed by twin garden portals that bring changing Delhi seasons directly to the table.",
    ],
    atmosphere: {
      daylight: {
        mode: "daylight",
        label: "DAYLIGHT",
        filterCss: "brightness(1.03) contrast(0.99) saturate(0.96)",
        overlayTint: "rgba(245, 242, 235, 0.05)",
        note: "Warm afternoon rays graze riven Dholpur sandstone courses and highlight subtle walnut fluting.",
      },
      dusk: {
        mode: "dusk",
        label: "DUSK",
        filterCss: "brightness(0.75) contrast(1.13) sepia(0.15) saturate(0.88)",
        overlayTint: "rgba(14, 13, 12, 0.36)",
        note: "A slender brushed-brass linear pendant concentrates warm intimacy solely upon the monolithic stone slab.",
      },
    },
    frames: [
      {
        id: "ch-full-1",
        src: "/images/projects/chhatarpur-house-hero.jpg",
        alt: "Axial view through Dholpur stone dining hall toward garden courtyard",
        note: "Twin full-height garden portals frame living greenery on either side of a lime-plaster pier.",
        layout: "full",
        aspect: "portrait",
      },
      {
        id: "ch-dip-1",
        src: "/images/details/chhatarpur-material-dholpur.jpg",
        alt: "Sunlight hitting chiseled Dholpur stone wall and slender brass pendant",
        note: "Hand-dressed sandstone blocks soften acoustic resonance inside the tall vestibule.",
        layout: "diptych-left",
        aspect: "square",
      },
      {
        id: "ch-dip-2",
        src: "/images/details/chhatarpur-walnut-slab.jpg",
        alt: "Carved travertine dining plinth beside fluted walnut joinery",
        note: "Twin travertine cylinder pedestals ground the room with quiet sculptural weight.",
        layout: "diptych-right",
        aspect: "square",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ArchitecturalWork | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(currentSlug: string): ArchitecturalWork {
  const idx = PROJECTS.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return PROJECTS[0];
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
