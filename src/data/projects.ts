export type ProjectCategory =
  | "PRIVATE RESIDENCES"
  | "ESTATES & VILLAS"
  | "COMMERCIAL & HOSPITALITY";

export type SolarMoodKey = "morning" | "golden" | "dusk";

export interface SolarMoodStudy {
  key: SolarMoodKey;
  timeLabel: string;
  title: string;
  filterCss: string;
  overlayTint: string;
  commentary: string;
}

export interface GalleryPlate {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspect: "wide" | "landscape" | "portrait" | "square";
  layout: "full" | "diptych-left" | "diptych-right";
}

export interface MaterialStudy {
  imageSrc: string;
  imageAlt: string;
  title: string;
  notes: string;
  quarryAndFinish: string;
}

export interface SchematicDrawing {
  drawingCode: string;
  title: string;
  scale: string;
  datums: string[];
  variant: "cantilever" | "courtyard" | "atrium" | "vault" | "terraced" | "axis";
}

export interface ProjectMonograph {
  index: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  typology: string;
  location: string;
  city: string;
  coordinates: string;
  scaleSqFt: string;
  budgetTier: string;
  year: string;
  scope: string;
  palette: string;
  featuredInHero?: boolean;
  ambientVideoUrl?: string;
  coverImage: string;
  coverAlt: string;
  editorialAspect: "landscape" | "portrait";
  shortNote: string;
  essay: [string, string];
  interiorPerspective: {
    src: string;
    alt: string;
    caption: string;
  };
  materialStudy: MaterialStudy;
  schematic: SchematicDrawing;
  solarMoods: Record<SolarMoodKey, SolarMoodStudy>;
  galleryPlates: GalleryPlate[];
}

export const PROJECTS: ProjectMonograph[] = [
  {
    index: "01",
    slug: "residence-in-stone",
    title: "RESIDENCE IN BASALT & LIGHT",
    category: "PRIVATE RESIDENCES",
    typology: "Private Residence",
    location: "Jubilee Hills, Hyderabad",
    city: "HYDERABAD",
    coordinates: "17.3850° N, 78.4867° E",
    scaleSqFt: "14,500",
    budgetTier: "₹14 Cr",
    year: "2026",
    scope: "Architecture, Spatial Planning & Bespoke Interiors",
    palette: "Hand-dressed Basalt, Lime Plaster, Burma Teak, Brushed Brass",
    featuredInHero: true,
    coverImage: "/images/projects/residence-in-stone-hero.jpg",
    coverAlt:
      "Cantilevered basalt and lime-plaster volumes suspended above a quiet travertine reflection court in Jubilee Hills",
    editorialAspect: "landscape",
    shortNote:
      "Cantilevered Deccan basalt and lime-plaster volumes anchored beside a black-stone reflection court.",
    essay: [
      "Anchored into a granitic contour in Jubilee Hills, Residence in Basalt & Light unfolds as a sequence of weighted horizontal planes calibrated against intense southern daylight. Rather than resisting the site's natural basalt shelf, the lower living pavilion locks directly into hand-dressed stone masonry, creating a thermally serene plinth shaded by three-meter Burma teak soffits.",
      "Above the reflection court, monolithic volumes finished in hand-troweled slaked lime plaster cantilever silently over still water. As the morning sun moves across the western facade, sparse frangipani canopies cast shifting botanical calligraphy across raw travertine steps—turning climate mitigation into quiet daily theater.",
    ],
    interiorPerspective: {
      src: "/images/details/residence-cantilever.jpg",
      alt: "Deep Burma teak soffit and cantilevered lime-plaster upper volume framing shaded glass bays",
      caption:
        "Deep Burma teak soffits temper high-altitude glare while sheltering recessed bronze-anodized glazing along the courtyard axis.",
    },
    materialStudy: {
      imageSrc: "/images/details/residence-material-basalt-teak.jpg",
      imageAlt: "Close-up of hand-dressed Deccan basalt, Burma teak timber soffit, and slaked lime plaster",
      title: "Basalt, Teak & Lime Junction",
      notes:
        "Shadow-gap reveals isolate the upper mineral plaster mass from the load-bearing basalt piers, allowing rainwater runoff without surface staining.",
      quarryAndFinish: "Tandur Black Basalt (Flamed) · Aged Burma Teak · Slaked Lime Putty",
    },
    schematic: {
      drawingCode: "DWG. A-104 / SECTION B-B'",
      title: "Cantilever & Thermal Water Court Axis",
      scale: "1 : 150",
      datums: ["+7.80 M ROOF EAVE", "+4.10 M CANTILEVER SOFFIT", "+0.00 M TRAVERTINE PLINTH"],
      variant: "cantilever",
    },
    solarMoods: {
      morning: {
        key: "morning",
        timeLabel: "09:00 MORNING LIGHT",
        title: "Crisp Eastern Raking Shadow",
        filterCss: "brightness(1.04) contrast(0.98) saturate(0.92)",
        overlayTint: "rgba(243, 240, 234, 0.08)",
        commentary:
          "Low-angle morning sun glances cleanly across slaked lime plaster while cooling breezes draw off the eastern basalt water table.",
      },
      golden: {
        key: "golden",
        timeLabel: "16:30 GOLDEN HOUR",
        title: "Warm Mineral Radiance",
        filterCss: "brightness(0.98) contrast(1.04) sepia(0.18) saturate(1.08)",
        overlayTint: "rgba(186, 134, 72, 0.14)",
        commentary:
          "Late-afternoon sun activates iron undertones within the plaster skin and kindles amber reflections beneath deep Burma teak soffits.",
      },
      dusk: {
        key: "dusk",
        timeLabel: "20:00 ARCHITECTURAL DUSK",
        title: "Nocturnal Basalt Stillness",
        filterCss: "brightness(0.76) contrast(1.12) saturate(0.84)",
        overlayTint: "rgba(20, 19, 18, 0.34)",
        commentary:
          "Concealed 2700K step washers float the travertine bridge above blackened basalt water while upper bedrooms retreat into shadow.",
      },
    },
    galleryPlates: [
      {
        id: "ris-1",
        src: "/images/projects/residence-in-stone-hero.jpg",
        alt: "Primary water court elevation at morning golden hour",
        caption:
          "Morning raking light grazes hand-troweled lime plaster while black basalt piers ground the western wing over a calm water table.",
        aspect: "wide",
        layout: "full",
      },
      {
        id: "ris-2",
        src: "/images/details/residence-cantilever.jpg",
        alt: "Upper volume overhang and recessed courtyard facade",
        caption:
          "Cantilevered sleeping quarters hover four meters above the ground loggia, eliminating exterior columns along the primary gallery.",
        aspect: "landscape",
        layout: "diptych-left",
      },
      {
        id: "ris-3",
        src: "/images/details/residence-plinth.jpg",
        alt: "Floating travertine step sequence above dark basalt water basin",
        caption:
          "Honed travertine slabs project effortlessly over the reflection pond, framing the axial threshold into the main foyer.",
        aspect: "landscape",
        layout: "diptych-right",
      },
    ],
  },
  {
    index: "02",
    slug: "pavilion-of-silence",
    title: "PAVILION OF SILENCE",
    category: "ESTATES & VILLAS",
    typology: "Coastal Estate Villa",
    location: "Alibaug, Maharashtra",
    city: "ALIBAUG",
    coordinates: "18.6414° N, 72.8722° E",
    scaleSqFt: "11,200",
    budgetTier: "₹11.5 Cr",
    year: "2025",
    scope: "Coastal Estate Architecture & Water Court Design",
    palette: "Board-Formed Concrete, Honed Kota Stone, Weathered Teak, Raw Linen",
    coverImage: "/images/projects/pavilion-of-silence-hero.jpg",
    coverAlt:
      "Minimalist coastal concrete threshold with tall pivoting timber-framed glass opening onto a misty courtyard pool",
    editorialAspect: "portrait",
    shortNote:
      "A monastic coastal threshold cast in cedar-grained concrete opening onto monsoon palms.",
    essay: [
      "Conceived as a monsoon refuge along the Konkan coast, Pavilion of Silence distills coastal living down to a single axial breezeway between two board-formed concrete wings. Every wall retains the tactile cedar grain of its timber shuttering, softening monolithic massing under diffused coastal mist.",
      "Double-height pivoting teak doors dissolve the threshold between interior gallery and courtyard reflection pool. Honed grey-beige Kota stone runs seamlessly from sheltered hall to rain-washed garden edge, deepening in tone as coastal humidity settles over the estate.",
    ],
    interiorPerspective: {
      src: "/images/details/pavilion-threshold.jpg",
      alt: "Pivot glass threshold framing misty courtyard greenery and green-hued stone pool",
      caption:
        "Full-height bronze-pivoted teak frames draw cross-ventilation off the courtyard basin through the central living corridor.",
    },
    materialStudy: {
      imageSrc: "/images/details/pavilion-material-concrete.jpg",
      imageAlt: "Board-formed concrete timber grain adjacent to carved weathered teak bench and honed Kota floor",
      title: "Board-Formed Grain & Kota Datum",
      notes:
        "Horizontal pine formwork imprints soften acoustic resonance along the corridor while an heirloom solid teak bench anchors the vestibule.",
      quarryAndFinish: "In-Situ Board Concrete · Leather-Honed Kota · Reclaimed Konkan Teak",
    },
    schematic: {
      drawingCode: "DWG. A-201 / PLAN & BREEZEWAY",
      title: "Axial Pavilion & Reflection Court Cut",
      scale: "1 : 100",
      datums: ["+4.80 M PARAPET DATUM", "+3.60 M PIVOT HEADER", "+0.00 M KOTA THRESHOLD"],
      variant: "courtyard",
    },
    solarMoods: {
      morning: {
        key: "morning",
        timeLabel: "09:00 MORNING LIGHT",
        title: "Diffused Coastal Mist",
        filterCss: "brightness(1.05) contrast(0.95) saturate(0.90)",
        overlayTint: "rgba(235, 240, 238, 0.12)",
        commentary:
          "Overcast Konkan sky floods the tall breezeway with even luminance, revealing delicate pine shuttering grain along concrete walls.",
      },
      golden: {
        key: "golden",
        timeLabel: "16:30 GOLDEN HOUR",
        title: "Reflected Pool Warmth",
        filterCss: "brightness(0.99) contrast(1.03) sepia(0.16) saturate(1.06)",
        overlayTint: "rgba(180, 138, 86, 0.13)",
        commentary:
          "Low western light bounces off the green Kota courtyard basin, rippling across raw board-formed ceilings.",
      },
      dusk: {
        key: "dusk",
        timeLabel: "20:00 ARCHITECTURAL DUSK",
        title: "Lantern Threshold Calm",
        filterCss: "brightness(0.75) contrast(1.14) saturate(0.85)",
        overlayTint: "rgba(20, 19, 18, 0.36)",
        commentary:
          "Recessed bronze jamb illumination turns the double-height portal into a silent coastal lantern above still monsoon water.",
      },
    },
    galleryPlates: [
      {
        id: "pos-1",
        src: "/images/projects/pavilion-of-silence-hero.jpg",
        alt: "Axial view through tall open timber doors toward misty palm courtyard",
        caption:
          "Diffused monsoon sky illuminates the board-formed passage, pulling reflection light deep across honed Kota stone.",
        aspect: "portrait",
        layout: "full",
      },
      {
        id: "pos-2",
        src: "/images/details/pavilion-material-concrete.jpg",
        alt: "Tactile study of weathered teak bench against board-formed concrete",
        caption:
          "Hand-planed teak joinery settles cleanly against raw timber-imprinted concrete with zero ornamental trim.",
        aspect: "square",
        layout: "diptych-left",
      },
      {
        id: "pos-3",
        src: "/images/details/pavilion-threshold.jpg",
        alt: "Threshold meeting pool edge and lush coastal flora",
        caption:
          "Flush brass floor channels conceal rainwater drainage along the exact alignment of the pivoting portal.",
        aspect: "landscape",
        layout: "diptych-right",
      },
    ],
  },
  {
    index: "03",
    slug: "monolith-courtyard",
    title: "MONOLITH COURTYARD",
    category: "PRIVATE RESIDENCES",
    typology: "Urban Sanctuary Residence",
    location: "Sadashivanagar, Bengaluru",
    city: "BENGALURU",
    coordinates: "13.0068° N, 77.5813° E",
    scaleSqFt: "8,400",
    budgetTier: "₹7.8 Cr",
    year: "2025",
    scope: "Double-Height Gallery Interiors, Millwork & Daylight Engineering",
    palette: "Honed Roman Travertine, Smoked Oak, Lime Wash, Patinated Bronze",
    coverImage: "/images/projects/monolith-courtyard-hero.jpg",
    coverAlt:
      "Double-height quiet luxury salon anchored by a monolithic travertine hearth and timber louver daylight wall",
    editorialAspect: "landscape",
    shortNote:
      "Double-height travertine hearth and vertical timber louvers choreographing afternoon shadow.",
    essay: [
      "Inside an established canopy neighborhood in Sadashivanagar, Monolith Courtyard transforms a voluminous residence into an introverted sanctuary of calm proportion. The double-height living gallery orbits a sculptural chimney block clad in book-matched, vein-cut Roman travertine.",
      "Along the eastern boundary, floor-to-ceiling smoked oak louvers filter Bengaluru's crisp afternoon sun into rhythmic light columns that glide across hand-troweled lime walls. Custom modular Belgian linen seating and recessed dark-stained cabinetry quietly defer to the stillness of stone and daylight.",
    ],
    interiorPerspective: {
      src: "/images/details/monolith-joinery.jpg",
      alt: "Mezzanine timber balustrade and bespoke smoked oak alcove joinery",
      caption:
        "Custom smoked oak millwork integrates concealed art niches and a continuous mezzanine gallery screen.",
    },
    materialStudy: {
      imageSrc: "/images/details/monolith-material-travertine.jpg",
      imageAlt: "Close-up of honed Roman travertine hearth veining under vertical louver light",
      title: "Vein-Cut Travertine & Louver Rhythm",
      notes:
        "Unfilled travertine pores preserve mineral depth under raking lateral sunlight, paired with charred-oil white oak flooring.",
      quarryAndFinish: "Tivoli Vein-Cut Travertine · Fumed European Oak · Mineral Lime Wash",
    },
    schematic: {
      drawingCode: "DWG. I-308 / SECTION A-A'",
      title: "Double-Height Salon & Louver Elevation",
      scale: "1 : 75",
      datums: ["+6.90 M GALLERY CLERESTORY", "+3.45 M MEZZANINE DATUM", "+0.00 M HEARTH PLINTH"],
      variant: "atrium",
    },
    solarMoods: {
      morning: {
        key: "morning",
        timeLabel: "09:00 MORNING LIGHT",
        title: "Slatted Sunbeams in Motion",
        filterCss: "brightness(1.03) contrast(1.02) saturate(0.96)",
        overlayTint: "rgba(243, 240, 234, 0.06)",
        commentary:
          "Crisp eastern shafts slice through vertical timber fins, drawing slow architectural stripes across the travertine monolith.",
      },
      golden: {
        key: "golden",
        timeLabel: "16:30 GOLDEN HOUR",
        title: "Amber Plaster Reverie",
        filterCss: "brightness(0.97) contrast(1.05) sepia(0.20) saturate(1.10)",
        overlayTint: "rgba(182, 132, 68, 0.16)",
        commentary:
          "Warm afternoon diffusion washes the double-height chimney plane while linen upholstery shifts into soft ochre warmth.",
      },
      dusk: {
        key: "dusk",
        timeLabel: "20:00 ARCHITECTURAL DUSK",
        title: "Hearth Glow & Mezzanine Shadow",
        filterCss: "brightness(0.74) contrast(1.12) saturate(0.86)",
        overlayTint: "rgba(20, 19, 18, 0.34)",
        commentary:
          "Micro-pinhole ceiling downlights graze solely the travertine hearth pores and smoked oak library shelves.",
      },
    },
    galleryPlates: [
      {
        id: "mc-1",
        src: "/images/projects/monolith-courtyard-hero.jpg",
        alt: "Double-height living gallery with monumental travertine chimney breast",
        caption:
          "Vein-cut travertine acts as a quiet sundial across the two-story salon, registering hourly shifts through vertical timber fins.",
        aspect: "wide",
        layout: "full",
      },
      {
        id: "mc-2",
        src: "/images/details/monolith-material-travertine.jpg",
        alt: "Raking daylight bands across honed travertine hearth",
        caption:
          "Dry-set mitered joints allow the hearth slab to read as a single carved geological mass.",
        aspect: "square",
        layout: "diptych-left",
      },
      {
        id: "mc-3",
        src: "/images/details/monolith-joinery.jpg",
        alt: "Smoked oak library cabinet and mezzanine slatted rail",
        caption:
          "Vertical oak balusters align optically with upper mezzanine apertures and recessed acoustic reveals.",
        aspect: "portrait",
        layout: "diptych-right",
      },
    ],
  },
  {
    index: "04",
    slug: "the-travertine-gallery",
    title: "THE TRAVERTINE GALLERY",
    category: "COMMERCIAL & HOSPITALITY",
    typology: "Private Art & Spatial Gallery",
    location: "Kala Ghoda, Mumbai",
    city: "MUMBAI",
    coordinates: "18.9281° N, 72.8321° E",
    scaleSqFt: "6,800",
    budgetTier: "₹6.4 Cr",
    year: "2025",
    scope: "Adaptive Spatial Architecture & Museum Lighting",
    palette: "Roman Travertine, Cast Lime Plaster, Burnished Steel, Acoustic Linen",
    coverImage: "/images/projects/travertine-gallery-hero.jpg",
    coverAlt:
      "Monumental Roman travertine arched threshold lined in blackened steel leading to a skylight-washed gallery room",
    editorialAspect: "portrait",
    shortNote:
      "An acoustic art sanctuary where a monolithic travertine arch frames diffuse zenithal daylight.",
    essay: [
      "Occupying a historic heritage footprint in Kala Ghoda, The Travertine Gallery inserts an autonomous mineral architecture inside a century-old stone shell. Visitors cross through a thick Roman travertine archway lined internally with curved burnished blackened steel, establishing an immediate acoustic and psychological decompression.",
      "Beyond the portal, seamless lime-plaster rooms receive pure north-sky illumination via concealed perimeter light coves. Every junction is suppressed to shadow-gap precision, allowing large-format sculptural works and rare design editions to inhabit pure daylight without visual noise.",
    ],
    interiorPerspective: {
      src: "/images/details/gallery-arch-steel.jpg",
      alt: "Detail of Roman travertine voussoir stones nested against rolled blackened steel liner",
      caption:
        "Precision-milled blackened steel liner sleeves the hand-cut travertine arch with a five-millimeter recessed shadow detail.",
    },
    materialStudy: {
      imageSrc: "/images/details/gallery-material-plinth.jpg",
      imageAlt: "Monolithic travertine viewing plinth resting on honed limestone gallery floor",
      title: "Honed Plinth & Lime Plaster Cove",
      notes:
        "Seamless mineral plaster walls eliminate baseboards entirely, terminating at a recessed shadow bead along limestone slabs.",
      quarryAndFinish: "Roman Classico Travertine · Cold-Rolled Waxed Steel · Marmorino Plaster",
    },
    schematic: {
      drawingCode: "DWG. C-112 / ARCH PORTAL SECTION",
      title: "Vaulted Threshold & Zenithal Light Scoop",
      scale: "1 : 50",
      datums: ["+5.40 M ZENITHAL LIGHT WELL", "+3.85 M ARCH CROWN", "+0.00 M LIMESTONE DATUM"],
      variant: "vault",
    },
    solarMoods: {
      morning: {
        key: "morning",
        timeLabel: "09:00 MORNING LIGHT",
        title: "North-Sky Zenithal Wash",
        filterCss: "brightness(1.04) contrast(0.97) saturate(0.90)",
        overlayTint: "rgba(243, 240, 234, 0.08)",
        commentary:
          "Overhead light scoops cast an atmospheric cool veil down the rear plaster apse behind the solitary travertine plinth.",
      },
      golden: {
        key: "golden",
        timeLabel: "16:30 GOLDEN HOUR",
        title: "Voussoir Warmth & Steel Sheen",
        filterCss: "brightness(0.98) contrast(1.04) sepia(0.15) saturate(1.06)",
        overlayTint: "rgba(176, 134, 84, 0.12)",
        commentary:
          "Warm bounced gallery radiance illuminates honey tones inside the Roman travertine arch and softens the waxed steel liner.",
      },
      dusk: {
        key: "dusk",
        timeLabel: "20:00 ARCHITECTURAL DUSK",
        title: "Nocturnal Exhibition Aperture",
        filterCss: "brightness(0.78) contrast(1.14) saturate(0.84)",
        overlayTint: "rgba(20, 19, 18, 0.32)",
        commentary:
          "Architectural linear coves preserve crisp museum-grade CRI 98 glow behind the darkened portal threshold.",
      },
    },
    galleryPlates: [
      {
        id: "ttg-1",
        src: "/images/projects/travertine-gallery-hero.jpg",
        alt: "Axial view through travertine arch into daylight-washed sculpture hall",
        caption:
          "Overhead skylight wash dissolves the rear plaster plane into atmospheric brightness behind a solitary travertine plinth.",
        aspect: "portrait",
        layout: "full",
      },
      {
        id: "ttg-2",
        src: "/images/details/gallery-arch-steel.jpg",
        alt: "Close-up of travertine arch ring and blackened steel threshold",
        caption:
          "Alternating mineral warmth and patinated steel delineate the ceremonial passage between archive rooms.",
        aspect: "landscape",
        layout: "diptych-left",
      },
      {
        id: "ttg-3",
        src: "/images/details/gallery-material-plinth.jpg",
        alt: "Travertine plinth centerpiece under soft skylight diffusion",
        caption:
          "Subtle horizontal bedding planes in the monolithic bench echo the stepped limestone floor datum.",
        aspect: "square",
        layout: "diptych-right",
      },
    ],
  },
  {
    index: "05",
    slug: "deccan-ridge-retreat",
    title: "DECCAN RIDGE RETREAT",
    category: "COMMERCIAL & HOSPITALITY",
    typology: "Boutique Hospitality Sanctuary",
    location: "Coorg, Karnataka",
    city: "COORG",
    coordinates: "12.4244° N, 75.7382° E",
    scaleSqFt: "22,000",
    budgetTier: "₹22 Cr",
    year: "2024",
    scope: "Hospitality Masterplan, Earth Architecture & Private Suites",
    palette: "Rammed Earth, Charred Basalt, Patinated Copper, Reclaimed Rosewood",
    coverImage: "/images/projects/deccan-ridge-retreat-hero.jpg",
    coverAlt:
      "Layered rammed-earth hospitality sanctuary cantilevered into misty Coorg rainforest hills at dusk",
    editorialAspect: "landscape",
    shortNote:
      "Rammed-earth wings and copper-clad overhangs emerging quietly from misty Kodagu cloud forest.",
    essay: [
      "Sited along a steep coffee-estate ridge in Kodagu, Deccan Ridge Retreat comprises twelve private suites and a communal hearth pavilion anchored directly into compacted local iron-rich earth. Low cantilevered roofs clad in naturally patinating copper shelter wide basalt walkways from torrential monsoon rain.",
      "At dusk, amber gallery illumination reflects off a dark basalt infinity basin, dissolving the boundary between architectural terrace and misty shola forest canopy. Every suite trades ornamental resort clichés for raw earth acoustics, wood-fired hearths, and uninterrupted horizon framing.",
    ],
    interiorPerspective: {
      src: "/images/details/deccan-pavilion-glow.jpg",
      alt: "Cantilevered glass hearth lounge suspended over rainforest slope at twilight",
      caption:
        "Frameless structural glazing suspends the main reading pavilion over a steep wooded valley at blue hour.",
    },
    materialStudy: {
      imageSrc: "/images/details/deccan-material-earth.jpg",
      imageAlt: "Close-up of compacted rammed earth stratification under warm soffit illumination",
      title: "Stratified Rammed Earth & Copper Eave",
      notes:
        "Excavated site red laterite mixed with natural lime stabilizer produces sedimentary bands that deepen gracefully in monsoon moisture.",
      quarryAndFinish: "Site-Excavated Rammed Earth · Patinated Copper Fascia · Split Basalt",
    },
    schematic: {
      drawingCode: "DWG. H-402 / RIDGE TERRACE SECTION",
      title: "Stepped Earth Retaining & Infinity Basin",
      scale: "1 : 200",
      datums: ["+6.20 M COPPER CANOPY", "+2.90 M HEARTH PAVILION", "+0.00 M BASALT WATER EDGE"],
      variant: "terraced",
    },
    solarMoods: {
      morning: {
        key: "morning",
        timeLabel: "09:00 MORNING LIGHT",
        title: "Cloud-Forest Mist Veil",
        filterCss: "brightness(1.06) contrast(0.94) saturate(0.95)",
        overlayTint: "rgba(226, 232, 236, 0.12)",
        commentary:
          "Morning valley mist drifts cleanly beneath low copper eaves while cool shola forest tones balance warm laterite lifts.",
      },
      golden: {
        key: "golden",
        timeLabel: "16:30 GOLDEN HOUR",
        title: "Ochre Laterite Illumination",
        filterCss: "brightness(1.0) contrast(1.04) sepia(0.18) saturate(1.12)",
        overlayTint: "rgba(184, 126, 62, 0.14)",
        commentary:
          "Slanting ridge light kindles iron-oxide striations inside compacted earth retaining walls before twilight sets in.",
      },
      dusk: {
        key: "dusk",
        timeLabel: "20:00 ARCHITECTURAL DUSK",
        title: "Blue-Hour Hearth Reflection",
        filterCss: "brightness(0.88) contrast(1.08) saturate(1.0)",
        overlayTint: "rgba(20, 19, 18, 0.18)",
        commentary:
          "2400K under-eave wash mirrors the glass hearth lounge across the dark basalt infinity basin against deep forest twilight.",
      },
    },
    galleryPlates: [
      {
        id: "drr-1",
        src: "/images/projects/deccan-ridge-retreat-hero.jpg",
        alt: "Twilight view of rammed earth colonnade and cantilevered sanctuary lounge",
        caption:
          "Warm low-kelvin lighting traces stratified earth walls while dusk mist settles across the Coorg ridge.",
        aspect: "wide",
        layout: "full",
      },
      {
        id: "drr-2",
        src: "/images/details/deccan-material-earth.jpg",
        alt: "Tactile rammed earth layers beside dry-stacked dark basalt pier",
        caption:
          "Hand-compacted sedimentary lifts meet split local basalt piers with concealed copper drip edges.",
        aspect: "square",
        layout: "diptych-left",
      },
      {
        id: "drr-3",
        src: "/images/details/deccan-pavilion-glow.jpg",
        alt: "Glass hearth pavilion hovering above shola forest valley",
        caption:
          "A deep cantilevered concrete terrace projects guests silently into the upper tree canopy.",
        aspect: "landscape",
        layout: "diptych-right",
      },
    ],
  },
  {
    index: "06",
    slug: "chhatarpur-house",
    title: "CHHATARPUR HOUSE",
    category: "ESTATES & VILLAS",
    typology: "Private Estate Architecture",
    location: "Chhatarpur, New Delhi",
    city: "NEW DELHI",
    coordinates: "28.4962° N, 77.1818° E",
    scaleSqFt: "12,600",
    budgetTier: "₹15 Cr",
    year: "2024",
    scope: "Interior Architecture, Custom Furniture & Material Styling",
    palette: "Chiseled Dholpur Stone, Fluted Walnut, Travertine, Aged Brass",
    coverImage: "/images/projects/chhatarpur-house-hero.jpg",
    coverAlt:
      "Serene double-aspect private dining hall in chiseled Dholpur stone and fluted walnut overlooking a sunlit courtyard",
    editorialAspect: "portrait",
    shortNote:
      "Chiseled Dholpur ashlar walls and fluted walnut library shelving calibrated around a carved travertine table.",
    essay: [
      "Designed for an art-collecting family on a wooded two-acre estate in Chhatarpur, this commission treats interior architecture as quiet joinery and tactile stonework. Along the eastern dining gallery, hand-chiseled Dholpur sandstone masonry counters full-height fluted American walnut cabinetry.",
      "At center axis, a monolithic sculpted travertine dining table sits beneath a single slender aged-brass pendulum luminaire, aligning directly with twin floor-to-ceiling courtyard apertures. The ensemble achieves formal stillness without austerity—warmed by late-afternoon Delhi sun.",
    ],
    interiorPerspective: {
      src: "/images/details/chhatarpur-walnut-slab.jpg",
      alt: "Fluted walnut cabinetry and sculpted travertine dining table alignment",
      caption:
        "Precision-routed fluted walnut panelling conceals pantry and climate systems behind continuous architectural rhythm.",
    },
    materialStudy: {
      imageSrc: "/images/details/chhatarpur-material-dholpur.jpg",
      imageAlt: "Chiseled Dholpur ashlar stone wall meeting brushed antique brass ceiling slot",
      title: "Dholpur Ashlar & Aged Brass Slot",
      notes:
        "Riven-face sandstone blocks are laid with tight hairline lime joints, absorbing echoes in the tall dining vestibule.",
      quarryAndFinish: "Chiseled Dholpur Beige · Hand-Rubbed Walnut · Unlacquered Brass",
    },
    schematic: {
      drawingCode: "DWG. I-109 / AXIAL DINING HALL",
      title: "Symmetrical Aperture & Joinery Section",
      scale: "1 : 50",
      datums: ["+4.50 M PLASTER CEILING", "+2.95 M GARDEN PORTAL", "+0.00 M LIMESTONE FLOOR"],
      variant: "axis",
    },
    solarMoods: {
      morning: {
        key: "morning",
        timeLabel: "09:00 MORNING LIGHT",
        title: "Crisp Garden Symmetry",
        filterCss: "brightness(1.03) contrast(0.99) saturate(0.96)",
        overlayTint: "rgba(243, 240, 234, 0.06)",
        commentary:
          "Clean courtyard daylight balances chiseled sandstone relief along the eastern wall with fluted walnut shadow lines.",
      },
      golden: {
        key: "golden",
        timeLabel: "16:30 GOLDEN HOUR",
        title: "Delhi Afternoon Sun Shafts",
        filterCss: "brightness(0.98) contrast(1.04) sepia(0.19) saturate(1.09)",
        overlayTint: "rgba(186, 134, 70, 0.15)",
        commentary:
          "Low-angle golden rays traverse twin botanical windows, striking the central lime-plaster pier and brass pendulum rod.",
      },
      dusk: {
        key: "dusk",
        timeLabel: "20:00 ARCHITECTURAL DUSK",
        title: "Candlelit Travertine Gathering",
        filterCss: "brightness(0.75) contrast(1.13) saturate(0.86)",
        overlayTint: "rgba(20, 19, 18, 0.35)",
        commentary:
          "A solitary brushed-brass linear luminaire pools intimate warm light exclusively across the carved Roman travertine slab.",
      },
    },
    galleryPlates: [
      {
        id: "ch-1",
        src: "/images/projects/chhatarpur-house-hero.jpg",
        alt: "Full-height axis through dining hall toward sunlit garden palms",
        caption:
          "Twin courtyard windows frame seasonal foliage like living botanical diptychs on either side of a lime-plaster pier.",
        aspect: "portrait",
        layout: "full",
      },
      {
        id: "ch-2",
        src: "/images/details/chhatarpur-material-dholpur.jpg",
        alt: "Warm sunlight hitting chiseled Dholpur sandstone masonry and brass pendant",
        caption:
          "Direct afternoon light reveals hand-tooled relief across Dholpur sandstone courses and brushed brass hardware.",
        aspect: "square",
        layout: "diptych-left",
      },
      {
        id: "ch-3",
        src: "/images/details/chhatarpur-walnut-slab.jpg",
        alt: "Carved travertine dining plinth beside fluted walnut shelving",
        caption:
          "Twin cylindrical stone bases anchor the honed travertine tabletop in quiet structural equilibrium.",
        aspect: "square",
        layout: "diptych-right",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectMonograph | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(currentSlug: string): ProjectMonograph {
  const idx = PROJECTS.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return PROJECTS[0];
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
