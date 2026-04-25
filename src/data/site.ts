export const navLinks = [
  { label: "Vision", href: "/#vision" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;

export const services = [
  {
    id: "residential",
    index: "01",
    eyebrow: "Residential",
    title: "Luxury towers shaped with hotel-grade precision and urban speed.",
    description:
      "Krishna BuildX choreographs structure, facade, MEP, and interior delivery as one system, creating residences that feel crafted rather than mass produced.",
    metrics: [
      "High-rise residences",
      "Integrated communities",
      "Premium mixed-use towers",
    ],
    glow:
      "from-[#f3d78a]/55 via-[#d4af37]/20 to-transparent",
  },
  {
    id: "commercial",
    index: "02",
    eyebrow: "Commercial",
    title: "Commercial districts with the clarity of aerospace-level coordination.",
    description:
      "From headquarters and business parks to logistics ecosystems, our teams compress complexity into precise sequencing, elegant detailing, and faster readiness.",
    metrics: [
      "Corporate campuses",
      "Industrial logistics",
      "Retail and hospitality",
    ],
    glow:
      "from-[#cdd3de]/42 via-[#cdd3de]/12 to-transparent",
  },
  {
    id: "infrastructure",
    index: "03",
    eyebrow: "Infrastructure",
    title: "Nation-scale infrastructure delivered with disciplined, digital control.",
    description:
      "We combine automation, live progress intelligence, and engineering rigor to move highways, transit corridors, utilities, and public assets from concept to commissioning.",
    metrics: [
      "Transit corridors",
      "Urban infrastructure",
      "Civil and industrial systems",
    ],
    glow:
      "from-[#d4af37]/38 via-[#9db5d8]/16 to-transparent",
  },
] as const;

export const projects = [
  {
    name: "Astra Skyline Quarter",
    region: "Mumbai",
    type: "Residential transformation",
    metric: "2.4M sq ft delivered through a single digital command model",
    description:
      "An aging parcel reimagined into a premium vertical district with sky gardens, private amenities, and a tightly sequenced facade package.",
    beforeLabel: "Brownfield parcel",
    afterLabel: "Vertical luxury district",
    beforeClass:
      "bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.12),transparent_28%),linear-gradient(160deg,#161616,#090909_58%,#040404)]",
    afterClass:
      "bg-[radial-gradient(circle_at_30%_25%,rgba(212,175,55,0.4),transparent_24%),linear-gradient(145deg,#131313,#080808_40%,#040404),linear-gradient(90deg,transparent,rgba(212,175,55,0.18),transparent)]",
  },
  {
    name: "Aurum Commerce Spine",
    region: "Bengaluru",
    type: "Commercial district",
    metric: "1.1 km of commercial frontage synchronized across shell, core, and interiors",
    description:
      "Krishna BuildX compressed a multi-building business ecosystem into one sharply coordinated delivery stream, from piling to premium arrival sequences.",
    beforeLabel: "Fragmented site grid",
    afterLabel: "Integrated commerce spine",
    beforeClass:
      "bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.1),transparent_20%),linear-gradient(135deg,#131313,#080808_58%,#030303)]",
    afterClass:
      "bg-[radial-gradient(circle_at_70%_25%,rgba(205,211,222,0.3),transparent_24%),linear-gradient(145deg,#0d1013,#060708_44%,#020202),linear-gradient(90deg,transparent,rgba(205,211,222,0.14),transparent)]",
  },
  {
    name: "Transit Loop North",
    region: "Delhi NCR",
    type: "Infrastructure expansion",
    metric: "Live corridor execution with AI-assisted sequencing and asset visibility",
    description:
      "A future-ready public mobility corridor shaped through construction intelligence, dynamic staging, and a field-first command architecture.",
    beforeLabel: "Legacy traffic bottleneck",
    afterLabel: "Smart mobility corridor",
    beforeClass:
      "bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.08),transparent_24%),linear-gradient(150deg,#151515,#070707_62%,#030303)]",
    afterClass:
      "bg-[radial-gradient(circle_at_45%_20%,rgba(157,181,216,0.28),transparent_22%),radial-gradient(circle_at_55%_25%,rgba(212,175,55,0.24),transparent_22%),linear-gradient(145deg,#091118,#050608_42%,#020202)]",
  },
] as const;

export const technologies = [
  {
    id: "ai",
    title: "AI Sequencing",
    description:
      "Dynamic schedule intelligence maps trade overlap, procurement movement, and site constraints before they become cost.",
  },
  {
    id: "digital-twin",
    title: "Digital Twin Control",
    description:
      "Every major package is visualized across design, execution, and handover so leaders can steer with live visibility.",
  },
  {
    id: "automation",
    title: "Automation on Site",
    description:
      "Laser layout, prefabrication logic, and robotics-ready workflows reduce rework and sharpen precision at speed.",
  },
  {
    id: "smart-procurement",
    title: "Smart Procurement",
    description:
      "Integrated supplier intelligence keeps premium finishes, structural steel, and critical systems aligned to site reality.",
  },
] as const;

export const stats = [
  { value: 120, suffix: "+", label: "Projects orchestrated", decimals: 0 },
  { value: 38, suffix: "", label: "Cities in active delivery", decimals: 0 },
  { value: 9.2, suffix: "M", label: "Sq ft under execution intelligence", decimals: 1 },
  { value: 97, suffix: "%", label: "Client repeat and referral rate", decimals: 0 },
] as const;

export const contactSignals = [
  "Fast concept-to-feasibility alignment",
  "Dedicated senior engineering leadership",
  "Luxury detailing with infrastructure discipline",
] as const;
