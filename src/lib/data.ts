export const COMPANY = {
  name: "Diamond Products Group",
  shortName: "Diamond Products",
  tagline: "South Africa's #1 Diamond Tool Specialist",
  description:
    "Leading manufacturer, assembler and supplier of premium diamond tools and equipment for construction, flooring, glass, and quarrying industries across South Africa.",
  phone: "0861 757 575",
  phoneIntl: "+27 11 552 8310",
  email: "sales@diamondpc.co.za",
  address: "Jet Park, Ekurhuleni, Gauteng",
  established: "1998",
  website: "https://www.diamondpc.co.za",
  locations: [
    { region: "Gauteng", city: "Jet Park", phone: "011 552 8310" },
    { region: "KwaZulu-Natal", city: "Durban", phone: "031 000 0000" },
    { region: "Western Cape", city: "Cape Town", phone: "021 000 0000" },
    { region: "Eastern Cape", city: "Port Elizabeth", phone: "041 000 0000" },
  ],
  social: {
    facebook: "https://facebook.com/diamondproductsgroup",
    instagram: "https://instagram.com/diamondproductsgroup",
    youtube: "https://youtube.com/diamondproductsgroup",
  },
};

// ─── CATEGORY STRUCTURE ──────────────────────────────────────────────────────
// Restructured for SA buyer intent, SEO keyword clusters, and GEO/AI citation.
// Based on research: how SA contractors describe their work (not just product names).
// 9 top-level categories vs the previous 12 — consolidated around job intent.
// Each category has subcategories for long-tail keywords + schema markup.

export type Subcategory = {
  slug: string;
  name: string;
  searchTerms: string[]; // SA-specific long-tail keywords
  description: string;
};

export type Category = {
  slug: string;
  name: string;
  shortName: string;
  description: string;         // Buyer-intent paragraph for category landing page
  icon: string;
  productCount: number;
  featured: boolean;
  isComplianceRelevant: boolean; // Flag for OEL/silica regulation upsell
  buyerTypes: string[];          // Who buys this: "contractor" | "flooring" | "quarry" | "glass" | "civil"
  applications: string[];        // Job applications (for solution pages + AI citation)
  subcategories: Subcategory[];
  seoTitle: string;
  seoDescription: string;
  seoFaqs: { question: string; answer: string }[];
};

export const CATEGORIES: Category[] = [
  // ── 1. DIAMOND SAW BLADES ────────────────────────────────────────────────
  {
    slug: "diamond-saw-blades",
    name: "Diamond Saw Blades",
    shortName: "Saw Blades",
    description:
      "South Africa's widest range of professional diamond saw blades for cutting concrete, asphalt, brick, masonry, natural stone, and reinforced concrete. All blades are laser-welded at our Jet Park facility — the only in-house diamond tool laser welding operation in South Africa — ensuring performance in the abrasive aggregate conditions found in local concrete mixes.",
    icon: "⚡",
    productCount: 48,
    featured: true,
    isComplianceRelevant: false,
    buyerTypes: ["contractor", "civil", "flooring", "quarry"],
    applications: [
      "Concrete cutting",
      "Asphalt cutting",
      "Brick and block cutting",
      "Road saw cutting",
      "Wall chasing",
      "Floor saw cutting",
      "Green concrete cutting",
    ],
    subcategories: [
      {
        slug: "segmented-blades",
        name: "Segmented Diamond Blades",
        searchTerms: ["segmented diamond blade South Africa", "concrete cutting disc", "diamond cutting blade 300mm"],
        description: "Segmented turbo blades for fast, aggressive cutting of concrete, brick, block, and masonry. Ideal for angle grinders and floor saws.",
      },
      {
        slug: "turbo-blades",
        name: "Turbo Diamond Blades",
        searchTerms: ["turbo diamond blade SA", "general purpose diamond blade", "fast cutting diamond disc"],
        description: "Continuous turbo rim for fast, versatile cutting across multiple substrates. The all-rounder for SA contractors.",
      },
      {
        slug: "continuous-rim-blades",
        name: "Continuous Rim Blades (Tile & Stone)",
        searchTerms: ["tile cutting blade South Africa", "continuous rim diamond blade", "porcelain tile blade SA"],
        description: "Smooth, chip-free cutting for ceramic tiles, porcelain, granite, marble, and engineered stone.",
      },
      {
        slug: "asphalt-blades",
        name: "Asphalt & Road Cutting Blades",
        searchTerms: ["asphalt diamond blade South Africa", "road saw blade SA", "tar cutting blade"],
        description: "Specialist blades engineered for asphalt, tar, and road surfacing applications. Designed for high-speed road saws.",
      },
      {
        slug: "floor-saw-blades",
        name: "Floor Saw Blades (350mm–900mm)",
        searchTerms: ["floor saw blade South Africa", "large diameter diamond blade", "road saw blade 450mm"],
        description: "Large-diameter diamond blades (350mm–900mm) for walk-behind floor saws and road cutting equipment.",
      },
      {
        slug: "green-concrete-blades",
        name: "Green & Early Entry Concrete Blades",
        searchTerms: ["green concrete blade South Africa", "early entry saw blade", "fresh concrete cutting blade"],
        description: "Engineered for cutting freshly poured concrete within hours of placement. Prevents ravelling and eliminates random cracking.",
      },
    ],
    seoTitle: "Diamond Saw Blades South Africa | Concrete, Asphalt, Tile & Stone",
    seoDescription:
      "Buy laser-welded diamond saw blades in South Africa. Segmented, turbo, continuous rim and asphalt blades for concrete, brick, tile and stone. Made in SA. Same-day dispatch nationwide.",
    seoFaqs: [
      {
        question: "What diamond saw blade do I need for cutting reinforced concrete in South Africa?",
        answer:
          "For reinforced concrete (rebar-containing slabs), you need a laser-welded segmented diamond blade rated for reinforced concrete — typically a hard bond specification. South African concrete aggregates are highly abrasive, so a blade with a medium-to-hard bond matrix and a diamond count of 30–40 carats/cm³ works best. Contact our technical team on 0861 757 575 for a free blade recommendation based on your specific application.",
      },
      {
        question: "Which diamond blade is best for cutting asphalt in South Africa?",
        answer:
          "Asphalt diamond blades have a soft bond segment that releases diamonds faster as the relatively soft asphalt wears the matrix down. For South African road applications, we recommend our purpose-built asphalt blades — using a concrete blade on asphalt causes rapid segment loss and is dangerous. Asphalt blades are also designed to manage the higher heat generated by tar.",
      },
      {
        question: "Can I use a 115mm diamond cutting disc on a 230mm angle grinder?",
        answer:
          "No — never use a smaller blade on a larger grinder. A 115mm blade must only be used on a 115mm angle grinder. Using mismatched sizes is dangerous and illegal. We stock diamond blades from 115mm to 900mm for every application. Always match the blade diameter to your grinder or saw.",
      },
      {
        question: "How long does a diamond saw blade last when cutting SA concrete?",
        answer:
          "South African concrete uses locally quarried aggregates (often quartzite-rich in Gauteng and granite-rich in the Western Cape) that are highly abrasive. A quality laser-welded segmented blade from Diamond Products Group will typically last 20–40% longer than budget imported blades on local materials. Exact lifespan depends on application, operator technique, and wet vs dry cutting.",
      },
    ],
  },

  // ── 2. CORE DRILLING ─────────────────────────────────────────────────────
  {
    slug: "core-drilling",
    name: "Core Drilling Equipment & Bits",
    shortName: "Core Drilling",
    description:
      "Complete core drilling solutions for creating clean, round holes in concrete, reinforced concrete, brick, masonry, and natural stone. We supply both diamond core bits (consumables) and core drilling machines — including electric and hydraulic rigs — for civil engineering, plumbing, electrical, HVAC, and structural applications across South Africa.",
    icon: "🔩",
    productCount: 42,
    featured: true,
    isComplianceRelevant: false,
    buyerTypes: ["contractor", "civil", "plumbing", "electrical"],
    applications: [
      "Utility penetrations (plumbing, electrical, HVAC)",
      "Structural concrete drilling",
      "Reinforced concrete boring",
      "Anchor bolt hole cutting",
      "Drainage and sewer pipe installation",
      "Concrete sampling",
    ],
    subcategories: [
      {
        slug: "wet-diamond-core-bits",
        name: "Wet Diamond Core Bits",
        searchTerms: ["wet core bit South Africa", "diamond core bit reinforced concrete", "wet core drill bit SA"],
        description: "Wet-use diamond core bits for fast, cool drilling in reinforced and mass concrete. Available 26mm–500mm diameter.",
      },
      {
        slug: "dry-diamond-core-bits",
        name: "Dry Diamond Core Bits",
        searchTerms: ["dry core bit South Africa", "dry core drill bit", "brick core bit SA"],
        description: "Dry diamond core bits for drilling in brick, block, and softer masonry without water. Ideal for electrical and plumbing penetrations.",
      },
      {
        slug: "electric-core-drilling-machines",
        name: "Electric Core Drilling Machines",
        searchTerms: ["core drilling machine South Africa", "electric core drill", "core drill rig Johannesburg"],
        description: "Single-speed and variable-speed electric core drilling rigs for professional concrete boring. Wet and dry capability.",
      },
      {
        slug: "hydraulic-core-drilling-machines",
        name: "Hydraulic Core Drilling Machines",
        searchTerms: ["hydraulic core drill South Africa", "heavy duty core drilling machine", "core drill rig civil engineering"],
        description: "Heavy-duty hydraulic core drilling machines for large-diameter boring in highly reinforced concrete and civil engineering structures.",
      },
      {
        slug: "core-drilling-accessories",
        name: "Core Drilling Accessories",
        searchTerms: ["core drill stand South Africa", "core drill chuck adapter", "diamond drilling lubricant SA"],
        description: "Drill stands, adapters, extension rods, guide frames, and drilling lubricants for core drilling setups.",
      },
    ],
    seoTitle: "Core Drilling Equipment & Diamond Core Bits South Africa",
    seoDescription:
      "Professional diamond core bits and core drilling machines in South Africa. Wet & dry core bits from 26mm–500mm. Electric & hydraulic rigs. Free delivery over R2,000. Call 0861 757 575.",
    seoFaqs: [
      {
        question: "What size core bit do I need for a standard 110mm drain pipe in South Africa?",
        answer:
          "For a 110mm HDPE or PVC drain pipe, you typically need a 127mm or 132mm diameter wet core bit to give adequate clearance for sleeving and movement. For SANS-compliant installations through reinforced concrete slabs, always use a laser-welded wet core bit rated for reinforced concrete. Our technical team can advise on the exact specification for your application.",
      },
      {
        question: "What is the difference between wet and dry diamond core bits?",
        answer:
          "Wet core bits use water as a coolant and to flush debris from the borehole. They last longer, cut faster, and are essential for reinforced concrete above 50mm diameter. Dry core bits are used where water cannot be introduced — in electrical work, overhead drilling, or when drilling into brick and block. Dry core drilling generates more dust, so dust extraction is mandatory under SA OEL regulations.",
      },
      {
        question: "Can I hire a core drilling machine from Diamond Products Group?",
        answer:
          "Yes, we offer short and long-term hire on core drilling machines at all four of our branches (Gauteng, KZN, Western Cape, Eastern Cape). Hire includes operator training and technical support. Contact your nearest branch for availability and rates.",
      },
    ],
  },

  // ── 3. FLOOR GRINDING & SURFACE PREPARATION ──────────────────────────────
  // CONSOLIDATED: Floor Grinders + Floor Grinding Tools + Scarifiers + Shotblasters + Floor Strippers
  // SA contractors call this workflow "surface prep" and source from one supplier.
  {
    slug: "floor-grinding-surface-preparation",
    name: "Floor Grinding & Surface Preparation",
    shortName: "Floor Grinding & Prep",
    description:
      "South Africa's most comprehensive range of floor grinding and concrete surface preparation equipment. From single-head floor grinders to multi-head planetary machines, PCD coating-removal tools, scarifiers, and shot blasters — everything SA flooring contractors need for surface prep in one place. Our range prepares concrete floors for epoxy, polyurethane, polished concrete, self-levelling screeds, and vinyl installations.",
    icon: "🏗️",
    productCount: 68,
    featured: true,
    isComplianceRelevant: true,
    buyerTypes: ["flooring", "contractor", "industrial"],
    applications: [
      "Epoxy coating removal",
      "Glue and adhesive removal",
      "Floor levelling",
      "Concrete surface profiling (CSP)",
      "Hardener and sealant removal",
      "Paint and coating removal",
      "Vinyl and tile adhesive removal",
    ],
    subcategories: [
      {
        slug: "single-head-floor-grinders",
        name: "Single Head Floor Grinders",
        searchTerms: ["single head floor grinder South Africa", "concrete grinder hire Johannesburg", "floor grinding machine SA"],
        description: "Manoeuvrable single-head grinders (250mm–350mm) for medium-sized floor areas, tight spaces, and perimeter work.",
      },
      {
        slug: "planetary-floor-grinders",
        name: "Multi-Head Planetary Floor Grinders",
        searchTerms: ["planetary floor grinder South Africa", "Lavina floor grinder SA", "multi head grinder concrete"],
        description: "High-production planetary grinders with 3–4 rotating satellite heads for fast, level grinding on large commercial and industrial floors.",
      },
      {
        slug: "pcd-tools",
        name: "PCD Tools & Coating Removal",
        searchTerms: ["PCD tool South Africa", "epoxy removal tool concrete", "PCD grinding tool SA"],
        description: "Polycrystalline Diamond (PCD) tools for aggressive removal of epoxy, polyurethane coatings, tile adhesive, carpet glue, and paint from concrete.",
      },
      {
        slug: "diamond-grinding-segments",
        name: "Diamond Grinding Segments & Cup Wheels",
        searchTerms: ["diamond grinding segment South Africa", "cup wheel concrete", "grinding segment Lavina HTC"],
        description: "Diamond segments, cup wheels, and grinding plates compatible with Lavina, HTC, Husqvarna, and most major floor grinder brands.",
      },
      {
        slug: "scarifiers",
        name: "Scarifiers & Concrete Milling Machines",
        searchTerms: ["scarifier hire South Africa", "concrete scarifier Johannesburg", "milling machine surface preparation"],
        description: "Electric scarifiers with interchangeable cutters for aggressive concrete profiling, joint levelling, and high-spot removal. Ideal pre-treatment for epoxy and resin coatings.",
      },
      {
        slug: "shot-blasters",
        name: "Shot Blasters",
        searchTerms: ["shot blaster hire South Africa", "shot blasting machine Gauteng", "shot blast surface preparation"],
        description: "Walk-behind shot blasting machines for cost-effective, dust-contained surface preparation of large concrete floor areas. Creates ideal CSP for industrial coatings.",
      },
      {
        slug: "floor-strippers",
        name: "Floor Strippers & Tile Removers",
        searchTerms: ["floor stripper machine South Africa", "tile removal machine hire SA", "vinyl floor removal Johannesburg"],
        description: "Walk-behind and ride-on floor stripping machines for removing vinyl, carpet, ceramic tiles, parquet, and sheet linoleum from concrete substrates.",
      },
    ],
    seoTitle: "Floor Grinding & Surface Preparation Equipment South Africa",
    seoDescription:
      "Buy or hire floor grinders, scarifiers, shot blasters, PCD tools and floor strippers in South Africa. Complete concrete surface preparation solutions. Gauteng, KZN, Western Cape. Call 0861 757 575.",
    seoFaqs: [
      {
        question: "What is the difference between a floor grinder, scarifier, and shot blaster for concrete surface preparation?",
        answer:
          "A floor grinder uses rotating diamond segments to abrade and level concrete — ideal for removing thin coatings, smoothing high spots, and preparing CSP 1–4 profiles. A scarifier uses rotating carbide or steel cutters to aggressively chip and mill the concrete surface — better for removing thick coatings, severe laitance, or line markings. A shot blaster propels steel shot at high velocity to create a consistent, clean profile — most efficient for large open areas and industrial flooring. For most SA flooring projects, the workflow is: scarify first (if heavy coating) → grind → shot blast → apply new coating.",
      },
      {
        question: "How do I choose the right floor grinder for a South African warehouse floor?",
        answer:
          "For a warehouse floor (typically 500m²+), we recommend a multi-head planetary grinder — either the Lavina 30 or Lavina 46 — for production speed. Pair it with diamond segments rated for hard concrete (Gauteng and inland areas typically have harder concrete due to quartzite aggregate). For perimeter work and tight corners, add a single-head grinder. Call our technical team on 0861 757 575 for a free equipment recommendation and quotation.",
      },
      {
        question: "Can I remove epoxy coating with a floor grinder in South Africa?",
        answer:
          "Yes, but you need PCD (Polycrystalline Diamond) tools, not standard diamond segments. PCD tools are extremely hard and will strip epoxy, polyurethane, and tile adhesive rapidly. Once the bulk of the coating is removed, switch to diamond segments for final profiling. We stock the full range of PCD tools compatible with all major floor grinders. Under SA OEL silica dust regulations (March 2025), dust extraction must be connected during all grinding operations.",
      },
    ],
  },

  // ── 4. CONCRETE FLOOR POLISHING ──────────────────────────────────────────
  {
    slug: "floor-polishing",
    name: "Concrete & Stone Floor Polishing",
    shortName: "Floor Polishing",
    description:
      "Professional polishing equipment, diamond pads, and tooling for producing polished concrete, terrazzo, marble, and natural stone floors. From coarse grinding through to 3000-grit mirror finishes — the complete system for high-end decorative and functional floor polishing across South Africa.",
    icon: "✨",
    productCount: 28,
    featured: true,
    isComplianceRelevant: false,
    buyerTypes: ["flooring", "contractor"],
    applications: [
      "Polished concrete floors",
      "Terrazzo polishing and restoration",
      "Marble and granite polishing",
      "Engineered stone polishing",
      "Decorative concrete finishing",
      "Industrial floor polishing",
    ],
    subcategories: [
      {
        slug: "floor-polishing-machines",
        name: "Floor Polishing Machines",
        searchTerms: ["floor polishing machine South Africa", "concrete polishing machine SA", "terrazzo polishing machine Johannesburg"],
        description: "Single and multi-head polishing machines for concrete, marble, terrazzo, and natural stone. Wet and dry polishing capability.",
      },
      {
        slug: "diamond-polishing-pads",
        name: "Diamond Polishing Pads (50–3000 Grit)",
        searchTerms: ["diamond polishing pad South Africa", "concrete polishing pad 400 grit", "marble polishing pad SA"],
        description: "Wet and dry resin-bond diamond polishing pads in full grit sequences (50, 100, 200, 400, 800, 1500, 3000). For concrete, marble, granite, and terrazzo.",
      },
      {
        slug: "floor-polishing-compounds",
        name: "Polishing Compounds & Densifiers",
        searchTerms: ["concrete densifier South Africa", "floor hardener SA", "polishing compound concrete"],
        description: "Lithium silicate densifiers, hardeners, and polishing compounds to increase surface hardness and achieve high-gloss finishes on polished concrete.",
      },
      {
        slug: "glass-polishing",
        name: "Glass Polishing & Restoration Tools",
        searchTerms: ["glass polishing machine South Africa", "glass scratch removal tools SA", "glass restoration equipment"],
        description: "Specialist glass polishing machines, diamond tools, and pads for scratch removal, edge polishing, and glass restoration.",
      },
    ],
    seoTitle: "Floor Polishing Equipment South Africa | Concrete, Marble & Stone",
    seoDescription:
      "Professional floor polishing machines and diamond polishing pads for concrete, marble, terrazzo and stone in South Africa. Full grit sequences. Finance available. Call 0861 757 575.",
    seoFaqs: [
      {
        question: "What equipment do I need to polish a concrete floor in South Africa?",
        answer:
          "To polish concrete, you need: (1) A planetary floor grinder with diamond tooling — start at 30 or 50 grit for rough concrete, working up through the grit sequence; (2) A concrete densifier applied at the 200–400 grit stage to harden the surface; (3) Resin-bond diamond polishing pads from 400 grit through to 1500 or 3000 grit for your desired finish; (4) A dust extraction vacuum (mandatory under SA OEL regulations). Diamond Products Group supplies the complete system — call 0861 757 575 for a tailored quotation.",
      },
      {
        question: "How much does it cost to polish a concrete floor in South Africa?",
        answer:
          "Professional concrete polishing in South Africa typically costs R150–R450/m² depending on the existing condition of the slab, number of grit steps required, and final gloss level. The main cost driver is the number of grinder passes. A well-prepared industrial concrete slab can be polished to a Class 4 high-gloss finish with 7–9 grit steps.",
      },
    ],
  },

  // ── 5. DUST-FREE CUTTING & OEL COMPLIANCE ───────────────────────────────
  // SA-specific category: new 2025 silica OEL regulations (0.05 mg/m³) are driving
  // compliance-led equipment purchases. No competitor owns this category yet.
  {
    slug: "dust-free-cutting-oel-compliance",
    name: "Dust-Free Equipment & OEL Compliance",
    shortName: "Dust Control & Safety",
    description:
      "South Africa's new Occupational Exposure Limit (OEL) for respirable crystalline silica, effective March 2025, requires construction sites to maintain silica dust below 0.05 mg/m³. Our range of industrial vacuums, HEPA dust extractors, dust-free cutting systems, and low-dust diamond tooling helps contractors meet Gazette 52388 compliance requirements and protect workers from silicosis.",
    icon: "💨",
    productCount: 18,
    featured: true,
    isComplianceRelevant: true,
    buyerTypes: ["contractor", "flooring", "civil", "industrial"],
    applications: [
      "OEL compliance on construction sites",
      "Silica dust control during cutting and grinding",
      "HEPA filtration for fine particle capture",
      "Slurry management during wet cutting",
      "Health & safety compliance",
    ],
    subcategories: [
      {
        slug: "industrial-hepa-vacuums",
        name: "Industrial HEPA Vacuums",
        searchTerms: ["industrial HEPA vacuum South Africa", "construction vacuum cleaner SA", "M-class vacuum silica dust"],
        description: "M-class and H-class HEPA industrial vacuums for capturing fine silica dust during cutting, drilling, and grinding on SA construction sites.",
      },
      {
        slug: "dust-collectors",
        name: "Dust Collectors & Extraction Systems",
        searchTerms: ["dust collector construction South Africa", "on-tool dust extraction", "dust extractor grinder SA"],
        description: "Centralised and portable dust collection systems for coupling with floor grinders, scarifiers, and cutting equipment.",
      },
      {
        slug: "dust-free-cutting-systems",
        name: "Dust-Free Cutting Attachments",
        searchTerms: ["dust free cutting South Africa", "AirDuster angle grinder SA", "dust shroud cutting disc"],
        description: "Dust shrouds, blade attachments, and vacuum-integrated cutting systems that capture dust at source — the most effective compliance tool for angle grinder cutting.",
      },
      {
        slug: "slurry-management",
        name: "Slurry Management & Wet Cutting Vacuums",
        searchTerms: ["slurry vacuum South Africa", "wet cutting slurry removal", "construction site slurry management"],
        description: "Slurry vacuums and containment systems for managing water and concrete slurry during wet cutting and core drilling — required on most SA construction sites.",
      },
    ],
    seoTitle: "Dust-Free Cutting Equipment & OEL Compliance South Africa | Silica Dust Control",
    seoDescription:
      "Meet South Africa's new silica OEL (Gazette 52388, March 2025). HEPA vacuums, dust extractors, and dust-free cutting systems for SA construction sites. Protect your workers. Call 0861 757 575.",
    seoFaqs: [
      {
        question: "What are South Africa's new silica dust regulations for construction sites?",
        answer:
          "South Africa's Government Gazette 52388 (March 28, 2025) amended the Mine Health and Safety Regulations to reduce the OEL for respirable crystalline silica to 0.05 mg/m³ — half the previous limit. While this initially applies to mining, the Occupational Health and Safety Act (Act 85 of 1993) imposes the same duty of care on construction employers. Cutting, grinding, and drilling concrete without dust extraction now carries significant legal risk. Employers must provide OEL-compliant equipment to workers.",
      },
      {
        question: "Do I need a HEPA vacuum when cutting concrete in South Africa?",
        answer:
          "Yes. Under Section 8 of the OHS Act, employers must maintain a safe working environment. Concrete cutting and grinding generates respirable crystalline silica — a known carcinogen that causes silicosis (an irreversible lung disease). An M-class HEPA vacuum (capturing 99.9% of particles ≥0.5 microns) coupled with a dust shroud or on-tool extraction is the minimum requirement for dry cutting and grinding on SA sites.",
      },
      {
        question: "What is the AirDuster dust-free cutting system?",
        answer:
          "The AirDuster is a patented blade guard and dust shroud attachment that fits standard 230mm angle grinders and captures cutting dust at the source. It connects to any standard vacuum and can reduce airborne silica by up to 98% compared to uncontrolled cutting. It is available as a bundle with a compatible diamond cutting disc from Diamond Products Group.",
      },
    ],
  },

  // ── 6. DIAMOND WIRE & WALL SAWING ────────────────────────────────────────
  {
    slug: "diamond-wire-wall-sawing",
    name: "Diamond Wire & Wall Sawing",
    shortName: "Wire & Wall Sawing",
    description:
      "Specialist diamond wire saws and wall sawing equipment for precision cutting of reinforced concrete, mass concrete structures, and natural stone. Used in controlled demolition, bridge maintenance, dam work, quarrying, and confined-space cutting where conventional blades cannot reach.",
    icon: "🔗",
    productCount: 15,
    featured: false,
    isComplianceRelevant: false,
    buyerTypes: ["civil", "quarry", "demolition"],
    applications: [
      "Controlled demolition",
      "Bridge deck cutting",
      "Retaining wall removal",
      "Quarrying granite and marble",
      "Subsea concrete cutting",
      "Confined-space structure removal",
    ],
    subcategories: [
      {
        slug: "diamond-wire-quarrying",
        name: "Diamond Wire for Quarrying",
        searchTerms: ["diamond wire saw South Africa", "quarry wire saw granite", "diamond wire marble quarry SA"],
        description: "Diamond wire for quarrying granite, marble, limestone, and other natural stone. Suitable for both open-pit and underground operations.",
      },
      {
        slug: "diamond-wire-concrete",
        name: "Diamond Wire for Concrete Cutting",
        searchTerms: ["diamond wire concrete cutting South Africa", "wire saw reinforced concrete", "concrete demolition wire SA"],
        description: "High-speed diamond wire for cutting reinforced concrete, pre-stressed concrete, and mass concrete structures in civil engineering and demolition.",
      },
      {
        slug: "wall-saws",
        name: "Wall Saw Systems & Blades",
        searchTerms: ["wall saw South Africa", "wall saw machine concrete", "track wall saw SA"],
        description: "Track-mounted electric wall saw systems and diamond wall saw blades for precision vertical and overhead cutting of concrete walls and slabs.",
      },
    ],
    seoTitle: "Diamond Wire Saws & Wall Sawing Equipment South Africa",
    seoDescription:
      "Diamond wire saws for quarrying and concrete cutting in South Africa. Wall saw systems for controlled demolition and civil engineering. Specialist advice from Diamond Products Group.",
    seoFaqs: [
      {
        question: "What is a diamond wire saw used for in South Africa?",
        answer:
          "Diamond wire saws are used for cutting large or complex shapes in concrete, reinforced concrete, and natural stone where circular blades cannot reach. Common applications in South Africa include: quarrying granite and marble in the Northern Cape; removing bridge decks and retaining walls in civil engineering; controlled demolition of reinforced concrete structures; and cutting in confined spaces or underwater where conventional saws would be impractical.",
      },
    ],
  },

  // ── 7. HANDHELD POWER TOOLS & ANGLE GRINDER ACCESSORIES ─────────────────
  {
    slug: "power-tools-accessories",
    name: "Power Tools & Angle Grinder Accessories",
    shortName: "Power Tools",
    description:
      "Professional handheld power tools, angle grinders, and diamond cutting accessories for construction sites, tiling, glazing, and general contracting across South Africa. Authorised distributor of AGP and Bosch professional power tools.",
    icon: "🔧",
    productCount: 32,
    featured: false,
    isComplianceRelevant: false,
    buyerTypes: ["contractor", "tiler", "builder"],
    applications: [
      "Angle grinding",
      "Diamond disc cutting",
      "Tile cutting",
      "Stone grinding",
      "Metal cutting",
    ],
    subcategories: [
      {
        slug: "angle-grinders",
        name: "Professional Angle Grinders",
        searchTerms: ["professional angle grinder South Africa", "AGP grinder SA", "9 inch grinder 230mm SA"],
        description: "Professional-grade angle grinders (115mm, 125mm, 180mm, 230mm) from AGP, Bosch, and Diamond Products own-brand for construction and industrial use.",
      },
      {
        slug: "diamond-discs-angle-grinder",
        name: "Diamond Discs for Angle Grinders",
        searchTerms: ["diamond disc 115mm South Africa", "angle grinder cutting disc SA", "230mm diamond disc"],
        description: "Diamond cutting and grinding discs in 115mm, 125mm, 180mm, and 230mm for use on angle grinders. Concrete, tile, brick, and stone variants.",
      },
      {
        slug: "accessories-lubricants",
        name: "Accessories, Adapters & Lubricants",
        searchTerms: ["diamond tool accessories South Africa", "core drill lubricant SA", "grinding accessory kit"],
        description: "Flanges, arbor adapters, thread adaptors, blade lubricants, and maintenance accessories for all diamond tool systems.",
      },
    ],
    seoTitle: "Power Tools & Diamond Accessories South Africa | AGP, Bosch",
    seoDescription:
      "Buy professional angle grinders, diamond discs, and power tool accessories in South Africa. AGP and Bosch authorised distributor. 115mm–230mm diamond discs for concrete, tile and stone.",
    seoFaqs: [
      {
        question: "What angle grinder size do I need for cutting concrete in South Africa?",
        answer:
          "For light-duty concrete cutting (slabs up to 70mm deep), a 230mm angle grinder with a segmented diamond blade is most common on SA construction sites. For deeper cuts, a floor saw or road saw is required. For tile and thin masonry, a 115mm or 125mm grinder offers more control. Always use an angle grinder at its rated capacity — never force a blade deeper than the guard allows.",
      },
    ],
  },

  // ── 8. MATERIAL-SPECIFIC BLADES & TOOLS (Quarrying & Natural Stone) ──────
  {
    slug: "quarrying-natural-stone-tools",
    name: "Quarrying & Natural Stone Tools",
    shortName: "Quarrying Tools",
    description:
      "Specialist diamond tools and blades for the South African quarrying, stone processing, and natural stone finishing industries. Granite, marble, sandstone, slate, limestone, and bluestone — we supply purpose-built diamond tooling for each material, engineered for SA geological conditions.",
    icon: "⛏️",
    productCount: 22,
    featured: false,
    isComplianceRelevant: false,
    buyerTypes: ["quarry", "stone-processor", "stonemason"],
    applications: [
      "Granite quarrying",
      "Marble block extraction",
      "Natural stone tile production",
      "Monument and masonry work",
      "Stone countertop fabrication",
      "Landscaping stone cutting",
    ],
    subcategories: [
      {
        slug: "quarry-diamond-blades",
        name: "Quarry Diamond Blades",
        searchTerms: ["quarry diamond blade South Africa", "stone quarrying blade", "granite quarry blade SA"],
        description: "Heavy-duty diamond blades for primary and secondary cutting of granite, marble, sandstone, and limestone in South African quarries.",
      },
      {
        slug: "stone-processing-blades",
        name: "Stone Processing & Fabrication Blades",
        searchTerms: ["stone fabrication blade South Africa", "marble cutting blade", "granite tile blade SA"],
        description: "Precision diamond blades for stone processing plants, bridge saws, and CNC stone cutting machinery.",
      },
      {
        slug: "stone-polishing-tools",
        name: "Stone Polishing & Finishing Tools",
        searchTerms: ["granite polishing tools South Africa", "stone polishing pads SA", "marble polishing equipment"],
        description: "Frankfurt and Magnesite abrasives, resin diamond pads, and polishing discs for granite, marble, and engineered stone surface finishing.",
      },
    ],
    seoTitle: "Quarrying & Natural Stone Diamond Tools South Africa | Granite, Marble",
    seoDescription:
      "Diamond tools for granite quarrying, marble processing, and natural stone fabrication in South Africa. Quarry blades, stone processing blades, and polishing tools. Expert advice available.",
    seoFaqs: [
      {
        question: "What diamond blade is best for cutting granite in South Africa?",
        answer:
          "Granite is one of the hardest natural stones and requires a diamond blade with a soft bond matrix that allows diamonds to be exposed as they wear — a hard bond will glaze over and stop cutting. For South African granite quarrying, we recommend our purpose-built quarry diamond blades with high diamond concentration and a soft bond specification. Contact our technical team for a recommendation based on your specific granite hardness and sawing equipment.",
      },
    ],
  },

  // ── 9. COMPLETE FLOOR PREPARATION SYSTEMS (Solution Packages) ───────────
  // GEO play: AI assistants answer "what do I need to prepare a floor for epoxy coating?"
  // This category captures that intent with a solution-framing approach.
  {
    slug: "floor-preparation-systems",
    name: "Complete Floor Preparation Systems",
    shortName: "Floor Prep Systems",
    description:
      "Ready-to-deploy floor preparation systems — complete equipment and consumable packages for common South African flooring projects. Whether you're preparing a warehouse floor for epoxy coating, polishing a retail concrete floor, or stripping a vinyl tile floor in an office block, our system packages give you the right machine, tooling, and extraction — with technical support included.",
    icon: "🏢",
    productCount: 12,
    featured: false,
    isComplianceRelevant: true,
    buyerTypes: ["flooring", "contractor"],
    applications: [
      "Epoxy floor coating preparation",
      "Polished concrete system",
      "Industrial floor renovation",
      "Retail floor stripping and preparation",
      "Warehouse floor treatment",
    ],
    subcategories: [
      {
        slug: "epoxy-preparation-systems",
        name: "Epoxy Floor Coating Preparation Packages",
        searchTerms: ["epoxy floor preparation equipment South Africa", "floor prep for epoxy coating SA", "concrete profile epoxy"],
        description: "Complete machine and tooling packages for preparing concrete floors to the correct CSP profile for epoxy and polyurethane coating application.",
      },
      {
        slug: "polished-concrete-systems",
        name: "Polished Concrete Floor Systems",
        searchTerms: ["polished concrete system South Africa", "concrete polishing package SA", "complete polishing kit"],
        description: "Full polished concrete systems — grinder, densifier, pads, and extraction — packaged for professional contractors.",
      },
    ],
    seoTitle: "Floor Preparation System Packages South Africa | Epoxy, Polish & Strip",
    seoDescription:
      "Complete floor preparation equipment packages for South African contractors. Epoxy prep, polished concrete, and floor stripping systems. Machine + tooling + extraction included. Call 0861 757 575.",
    seoFaqs: [
      {
        question: "What surface preparation is required before applying epoxy to a concrete floor in South Africa?",
        answer:
          "For epoxy floor coatings in South Africa, SANS specifications and most coating manufacturer requirements call for a Concrete Surface Profile (CSP) of 3–5 for thin-film epoxy (CSP 2–3) and thicker broadcast systems (CSP 4–5). This is achieved by: (1) Removing any existing coatings with PCD tools or a scarifier; (2) Opening the concrete surface with diamond grinding segments; (3) Shot blasting for large areas to achieve a consistent profile; (4) Cleaning and vacuuming with a HEPA extractor. Our technical team can advise on the exact CSP required for your coating system — call 0861 757 575.",
      },
    ],
  },
];

// ─── FEATURED PRODUCTS ───────────────────────────────────────────────────────

export const FEATURED_PRODUCTS = [
  {
    id: 1,
    slug: "dp-300mm-single-head-floor-grinder",
    name: "DP 300mm Single Head Floor Grinder",
    category: "floor-grinding-surface-preparation",
    categoryName: "Floor Grinding & Surface Preparation",
    price: 32977,
    salePrice: null,
    image: "/images/products/floor-grinder-300.jpg",
    rating: 4.8,
    reviewCount: 24,
    badge: "Best Seller",
    badgeColor: "blue",
    inStock: true,
    sku: "DP-FG300",
    shortDescription:
      "Heavy-duty single-head floor grinder ideal for concrete preparation, coating removal and surface leveling on commercial projects.",
    specs: ["300mm grinding width", "3kW motor", "0–500 RPM variable speed", "230V/50Hz"],
  },
  {
    id: 2,
    slug: "dp-200e-electrical-scarifier",
    name: "DP-200E Electrical Scarifier",
    category: "floor-grinding-surface-preparation",
    categoryName: "Floor Grinding & Surface Preparation",
    price: 38870,
    salePrice: null,
    image: "/images/products/scarifier-200e.jpg",
    rating: 4.9,
    reviewCount: 17,
    badge: "Professional",
    badgeColor: "green",
    inStock: true,
    sku: "DP-SC200E",
    shortDescription:
      "High-performance electric scarifier for aggressive concrete surface preparation, texturing, and line marking removal.",
    specs: ["200mm cutting width", "2.2kW motor", "Replaceable carbide cutters", "Dust port connection"],
  },
  {
    id: 3,
    slug: "airduster-230mm-dust-free-bundle",
    name: "AirDuster 230mm Dust-Free Bundle",
    category: "dust-free-cutting-oel-compliance",
    categoryName: "Dust-Free Equipment & OEL Compliance",
    price: 1295,
    salePrice: 971.75,
    image: "/images/products/airduster-bundle.jpg",
    rating: 4.7,
    reviewCount: 38,
    badge: "OEL Compliant",
    badgeColor: "green",
    inStock: true,
    sku: "AD-230-BUNDLE",
    shortDescription:
      "Complete dust-free cutting solution meeting SA OEL silica regulations. AirDuster attachment + diamond blade + dust bag. Works with any 230mm angle grinder.",
    specs: ["Fits 230mm grinders", "HEPA dust capture", "OEL Gazette 52388 compliant", "Includes diamond blade"],
  },
  {
    id: 4,
    slug: "flexible-polishing-pads-set",
    name: "Flexible Wet Polishing Pads (Set of 7)",
    category: "floor-polishing",
    categoryName: "Concrete & Stone Floor Polishing",
    price: 1907,
    salePrice: 1590,
    image: "/images/products/polishing-pads.jpg",
    rating: 4.6,
    reviewCount: 52,
    badge: "Popular",
    badgeColor: "orange",
    inStock: true,
    sku: "FPP-SET7",
    shortDescription:
      "Professional wet polishing pads for marble, granite, engineered stone and concrete. Full grit sequence from 50 to 3000.",
    specs: ["7-pad set (50–3000 grit)", "100mm Velcro backing", "Wet use", "Long-life diamond abrasive"],
  },
  {
    id: 5,
    slug: "diamond-core-bit-112mm-wet",
    name: "112mm Wet Diamond Core Bit",
    category: "core-drilling",
    categoryName: "Core Drilling Equipment & Bits",
    price: 1850,
    salePrice: null,
    image: "/images/products/core-bit-112.jpg",
    rating: 4.8,
    reviewCount: 31,
    badge: "Trade Favourite",
    badgeColor: "blue",
    inStock: true,
    sku: "CB-112-WET",
    shortDescription:
      "Heavy-duty wet diamond core bit for reinforced concrete. Laser-welded segments for extended life and fast cutting speeds.",
    specs: ["112mm diameter", "450mm barrel length", "1-1/4\" UNC thread", "Reinforced concrete rated"],
  },
  {
    id: 6,
    slug: "grinder-blades-segmented-300mm",
    name: "300mm Segmented Diamond Blade",
    category: "diamond-saw-blades",
    categoryName: "Diamond Saw Blades",
    price: 1598.5,
    salePrice: null,
    image: "/images/products/diamond-blade-300.jpg",
    rating: 4.7,
    reviewCount: 44,
    badge: "Laser Welded",
    badgeColor: "purple",
    inStock: true,
    sku: "DB-300-SEG",
    shortDescription:
      "Premium laser-welded segmented diamond blade for concrete, brick and masonry. Made with South African aggregate conditions in mind.",
    specs: ["300mm diameter", "20mm bore", "Laser-welded segments", "Concrete & brick rated"],
  },
];

// ─── TESTIMONIALS ────────────────────────────────────────────────────────────

export const TESTIMONIALS = [
  {
    name: "Riaan van der Merwe",
    company: "VDM Construction, Pretoria",
    rating: 5,
    text: "Diamond Products has been our go-to supplier for 8 years. Their blades last twice as long as the cheaper imports and their technical support is second to none. When our floor grinder went down on a critical job, their team had us sorted within hours.",
    project: "Commercial flooring project, Menlyn Mall",
  },
  {
    name: "Sipho Dlamini",
    company: "Dlamini Civil Engineers, KZN",
    rating: 5,
    text: "The laser-welded core bits are phenomenal. We drill through heavily reinforced concrete daily and the performance difference is noticeable. Fast delivery to Durban and always on stock.",
    project: "Civil engineering infrastructure, Durban port",
  },
  {
    name: "Johan Botha",
    company: "ProFloor Solutions, Cape Town",
    rating: 5,
    text: "Switched to Diamond Products' floor grinding tools two years ago and haven't looked back. The quality-to-price ratio is unbeatable and they actually understand the flooring industry.",
    project: "Industrial warehouse flooring, Parow",
  },
  {
    name: "Fatima Petersen",
    company: "Cape Glass Specialists, Cape Town",
    rating: 5,
    text: "Their glass polishing equipment is specialist-grade. The diamond tooling for glass work is hard to source in SA but Diamond Products always has stock and the team knows exactly what they're talking about.",
    project: "High-rise glass restoration, Cape Town CBD",
  },
];

// ─── BRANDS ──────────────────────────────────────────────────────────────────

export const BRANDS = [
  { name: "Lavina", logo: "/images/brands/lavina.png", category: "Floor Grinders" },
  { name: "Bosch", logo: "/images/brands/bosch.png", category: "Power Tools" },
  { name: "AGP", logo: "/images/brands/agp.png", category: "Power Tools" },
  { name: "Shibuya", logo: "/images/brands/shibuya.png", category: "Core Drilling" },
  { name: "Enduro", logo: "/images/brands/enduro.png", category: "Core Bits" },
  { name: "SupraShine", logo: "/images/brands/suprashine.png", category: "Polishing" },
  { name: "ADI", logo: "/images/brands/adi.png", category: "Diamond Tools" },
  { name: "LaserPro", logo: "/images/brands/laserpro.png", category: "Saw Blades" },
];

// ─── FAQs (Homepage — GEO optimised for AI citation) ─────────────────────────

export const FAQS = [
  {
    question: "What types of diamond saw blades do you stock for South African conditions?",
    answer:
      "We stock a full range of diamond saw blades including segmented blades for concrete and masonry, turbo blades for fast cutting, continuous rim blades for tile and stone, specialist asphalt blades, large-diameter floor saw blades (up to 900mm), and green concrete blades. All our blades are laser-welded at our Jet Park facility — the only in-house laser welding operation in the South African diamond tools industry — and are engineered for the abrasive quartzite and granite aggregates found in local concrete mixes.",
  },
  {
    question: "Do you offer finance on equipment purchases?",
    answer:
      "Yes, we offer finance options on equipment purchases above R10,000. We work with leading South African financial institutions to provide flexible payment terms. Contact our sales team on 0861 757 575 or email sales@diamondpc.co.za for a tailored finance quote.",
  },
  {
    question: "What is the difference between wet and dry diamond core bits?",
    answer:
      "Wet diamond core bits use water for cooling and flushing debris from the bore hole. They last longer and cut faster in reinforced concrete. Dry core bits are used where water isn't practical, typically on smaller diameter holes in softer materials like brick. We recommend wet core bits for reinforced concrete above 50mm diameter. Under SA OEL regulations, dry core drilling must always be performed with dust extraction connected.",
  },
  {
    question: "Do you hire equipment as well as sell it?",
    answer:
      "Yes, we offer short and long-term hire on selected equipment including floor grinders, floor strippers, scarifiers, and core drilling machines at all four of our branches across South Africa. Equipment hire includes full technical support and operator training.",
  },
  {
    question: "How does South Africa's new silica dust OEL regulation affect diamond tool users?",
    answer:
      "Government Gazette 52388 (March 2025) reduced the permissible occupational exposure limit for respirable crystalline silica to 0.05 mg/m³. All concrete cutting, grinding, and drilling operations generate silica dust — which causes silicosis, an irreversible lung disease. SA employers are legally required under the OHS Act to provide dust extraction equipment. Diamond Products Group supplies HEPA vacuums, dust-free cutting attachments, and OEL-compliant grinding systems specifically for this requirement.",
  },
  {
    question: "What is the best floor grinder for concrete surface preparation in South Africa?",
    answer:
      "For smaller areas (under 200m²), our single-head floor grinders offer excellent maneuverability. For large commercial or industrial projects (warehouses, factories), our Lavina multi-head planetary grinders deliver faster production. South African concrete (especially Gauteng aggregate) is harder than most, so diamond segment bond specification is critical — our technical team will match the tooling to your exact slab. Call 0861 757 575 for a free recommendation.",
  },
  {
    question: "Can I get on-site technical support and training in South Africa?",
    answer:
      "Absolutely. Our technical team offers on-site training, product demonstrations, and troubleshooting support across all four provinces — Gauteng, KwaZulu-Natal, Western Cape, and Eastern Cape. Use our 'Book a Demo' service to schedule a demonstration at your site or at our Jet Park showroom.",
  },
  {
    question: "How long does delivery take to major South African cities?",
    answer:
      "We offer same-day dispatch on in-stock items ordered before 11am. Delivery to Johannesburg and Pretoria takes 1–2 business days. Cape Town and Durban 2–3 business days. Other areas 3–5 business days. Overnight courier is available for urgent orders. Free delivery on orders over R2,000 nationwide.",
  },
];

// ─── INDUSTRIES ───────────────────────────────────────────────────────────────

export const INDUSTRIES = [
  {
    name: "Construction",
    slug: "construction",
    description:
      "Diamond blades, core bits, and drilling machines for civil engineering, building construction, and infrastructure projects across South Africa.",
    tools: ["Diamond Saw Blades", "Core Drilling Equipment", "Surface Preparation"],
    icon: "🏗️",
  },
  {
    name: "Flooring",
    slug: "flooring",
    description:
      "Complete floor preparation, grinding, and polishing solutions for commercial, industrial, and decorative concrete flooring contractors.",
    tools: ["Floor Grinding & Prep", "Floor Polishing", "Dust Control & OEL Compliance"],
    icon: "🏢",
  },
  {
    name: "Glass Industry",
    slug: "glass",
    description:
      "Specialist diamond tools and polishing equipment for glaziers, glass fabricators, and restoration specialists.",
    tools: ["Floor Polishing (Glass Tools)", "Power Tools & Accessories"],
    icon: "🔬",
  },
  {
    name: "Quarrying & Mining",
    slug: "quarrying",
    description:
      "Heavy-duty diamond wire, quarry blades, and drilling equipment for natural stone quarrying, aggregate, and mining applications.",
    tools: ["Diamond Wire & Wall Sawing", "Quarrying & Natural Stone Tools"],
    icon: "⛏️",
  },
];

// ─── UTILS ───────────────────────────────────────────────────────────────────

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    minimumFractionDigits: 2,
  }).format(price);
}

// Helper: get category total product count
export function getTotalProducts(): number {
  return CATEGORIES.reduce((sum, cat) => sum + cat.productCount, 0);
}

// Helper: get featured categories for nav mega-menu
export function getFeaturedCategories() {
  return CATEGORIES.filter((c) => c.featured);
}

// Helper: get compliance-relevant categories (for OEL upsell banner)
export function getComplianceCategories() {
  return CATEGORIES.filter((c) => c.isComplianceRelevant);
}
