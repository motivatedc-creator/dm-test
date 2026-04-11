import { 
  Zap, 
  Settings, 
  Wrench, 
  Activity, 
  ShieldCheck, 
  BatteryCharging, 
  ThermometerSnowflake,
  Disc
} from "lucide-react";

export const brands = [
  { name: "BMW", path: "/contact?brand=BMW", color: "hover:border-blue-500" },
  { name: "Mercedes-Benz", path: "/contact?brand=Mercedes-Benz", color: "hover:border-gray-400" },
  { name: "Audi", path: "/contact?brand=Audi", color: "hover:border-red-500" },
  { name: "Porsche", path: "/contact?brand=Porsche", color: "hover:border-yellow-500" },
  { name: "Volkswagen", path: "/contact?brand=Volkswagen", color: "hover:border-blue-400" },
  { name: "Toyota", path: "/contact?brand=Toyota", color: "hover:border-red-600" },
  { name: "Nissan", path: "/contact?brand=Nissan", color: "hover:border-gray-500" },
  { name: "Land Rover", path: "/contact?brand=Land%20Rover", color: "hover:border-green-600" }
];

export const quickServices = [
  {
    title: "ECU Tuning",
    slug: "ecu-tuning",
    description: "Unlock hidden horsepower, increase torque, and improve overall driveability with custom ECU remapping tailored to your platform.",
    longDescription: "At DriverMade, ECU tuning is our signature service. Factory engine calibrations are designed conservatively to account for varying fuel qualities and climates across the globe. In the UAE, where 98 RON fuel is readily available and conditions are predictable, there is significant untapped potential inside your engine's ECU.\n\nOur certified tuning specialists use industry-leading tools to safely recalibrate your vehicle's fuel maps, ignition timing, boost pressure, and throttle response — all tailored specifically for Abu Dhabi's climate and fuel quality. Every tune is developed on a rolling road or with data-logged real-world driving to ensure maximum safety and reliability.",
    features: [
      "Custom ECU mapping for 98 RON UAE fuel",
      "Stage 1, Stage 2, and Stage 3 calibrations",
      "TCU (Transmission Control Unit) tuning for faster shifts",
      "Speed limiter removal",
      "Rev limiter adjustments",
      "Pops & Bangs exhaust overrun (optional)",
      "Data logging before and after for verified results"
    ],
    benefits: [
      "Up to 40% increase in horsepower and torque",
      "Sharper throttle response and reduced turbo lag",
      "Smoother power delivery across the entire rev range",
      "Improved fuel efficiency under normal driving",
      "Fully reversible to stock at any time"
    ],
    icon: Zap,
    href: "/services/ecu-tuning",
  },
  {
    title: "Diagnostics",
    slug: "diagnostics",
    description: "Dealer-level fault scanning, live data logging, and electrical troubleshooting to identify root performance issues.",
    longDescription: "Modern vehicles are complex networks of sensors, modules, and electronic control units. When something goes wrong, generic code readers only scratch the surface. At DriverMade, we use the same factory-level diagnostic platforms trusted by authorized dealerships — combined with deep technical expertise — to pinpoint the exact root cause of any issue.\n\nWhether it's a persistent check-engine light, a rough idle, intermittent misfires, or a mysterious warning on your dashboard, our diagnostic process covers every subsystem: engine, transmission, ABS, airbag, HVAC, body electronics, and more. We provide a clear, transparent report of our findings along with honest repair recommendations.",
    features: [
      "Full vehicle OBD-II and manufacturer-specific scanning",
      "Live sensor data monitoring and recording",
      "Electrical fault tracing and wiring diagnostics",
      "Pre-purchase vehicle inspections",
      "Post-tune health checks and validation",
      "Freeze frame and readiness monitor analysis"
    ],
    benefits: [
      "Eliminate guesswork with pinpoint-accurate fault identification",
      "Avoid unnecessary part replacements and repair costs",
      "Catch developing issues before they become expensive failures",
      "Factory-grade diagnostics at a fraction of dealer pricing",
      "Transparent reporting with no upselling"
    ],
    icon: Activity,
    href: "/services/diagnostics",
  },
  {
    title: "Maintenance",
    slug: "maintenance",
    description: "Factory-scheduled servicing including synthetic oil changes, filter replacements, and multipoint health checks.",
    longDescription: "Regular maintenance is the foundation of a reliable, high-performance vehicle. At DriverMade, we follow and often exceed manufacturer-recommended service intervals to keep your car performing at its absolute best. We exclusively use genuine OEM parts or premium-grade equivalents — never cutting corners on quality.\n\nOur maintenance service covers everything from basic oil changes to comprehensive multi-point inspections. Each service includes a detailed digital report of your vehicle's condition, so you always know exactly where you stand. Whether you drive a daily sedan or a weekend track car, we customize the service plan to match your driving habits and vehicle demands.",
    features: [
      "Full synthetic oil service with premium filters",
      "Multi-point vehicle health inspection (50+ checkpoints)",
      "Brake fluid, coolant, and transmission fluid checks",
      "Air filter and cabin filter replacement",
      "Tire pressure and tread depth inspection",
      "Battery health testing and terminal cleaning",
      "Digital service report with photos"
    ],
    benefits: [
      "Manufacturer warranty compliance maintained",
      "Extended engine and drivetrain lifespan",
      "Prevent small issues from becoming costly repairs",
      "Higher resale value with documented service history",
      "Convenient, hassle-free appointments"
    ],
    icon: Wrench,
    href: "/services/maintenance",
  },
  {
    title: "Brake Service",
    slug: "brake-service",
    description: "High-performance pad and rotor upgrades, fluid flushes, and big brake kit installations for ultimate stopping power.",
    longDescription: "Brakes aren't just a safety system — on a performance vehicle, they're a critical part of the driving experience. Worn pads, glazed rotors, or old brake fluid can dramatically reduce your stopping power and pedal feel, especially under aggressive driving or track use in the UAE heat.\n\nDriverMade offers complete brake service ranging from standard pad and rotor replacements to full big brake kit (BBK) installations. We source pads and rotors from trusted performance brands and ensure every installation is torqued to specification. We also perform brake fluid flushes using high-temperature DOT 4 or DOT 5.1 fluid to prevent brake fade during spirited driving.",
    features: [
      "Performance brake pad and rotor upgrades",
      "Big Brake Kit (BBK) supply and installation",
      "Brake fluid flush with high-temperature fluid",
      "Brake line inspection and stainless steel upgrades",
      "Caliper servicing, painting, and rebuild",
      "Brake squeal and vibration diagnostics"
    ],
    benefits: [
      "Drastically reduced stopping distances",
      "Fade-free braking even in extreme UAE heat",
      "Improved pedal feel and driver confidence",
      "Track-ready braking performance for street cars",
      "Longer service life with performance-grade components"
    ],
    icon: Disc,
    href: "/services/brake-service",
  },
  {
    title: "Suspension",
    slug: "suspension",
    description: "Coilover installations, lowering springs, sway bars, and track-oriented alignments for sharper handling.",
    longDescription: "Your suspension is what connects your vehicle to the road. Factory suspension setups are designed for comfort and broad appeal, but performance-focused drivers need something sharper. At DriverMade, we specialize in suspension upgrades that transform your vehicle's handling without sacrificing daily usability.\n\nFrom height-adjustable coilover systems and performance lowering springs to upgraded sway bars and dampers, we tailor every setup to your driving style. After every suspension modification, we perform a precision four-wheel alignment to ensure optimal tire contact and predictable handling characteristics.",
    features: [
      "Coilover system supply and installation",
      "Performance lowering spring kits",
      "Adjustable sway bar and end link upgrades",
      "Strut, shock absorber, and mount replacement",
      "Precision 4-wheel alignment (camber, caster, toe)",
      "Bushing and bearing inspection and replacement"
    ],
    benefits: [
      "Noticeably sharper turn-in and cornering grip",
      "Reduced body roll during aggressive driving",
      "Improved stance and visual presence",
      "Customizable ride height and damping",
      "Better tire wear and extended tire life"
    ],
    icon: Settings,
    href: "/services/suspension",
  },
  {
    title: "Performance Upgrades",
    slug: "performance-upgrades",
    description: "Bolt-on modifications including intakes, exhaust systems, and intercoolers to support higher ECU tuning stages.",
    longDescription: "When software tuning alone isn't enough, hardware is the next step. DriverMade offers a full range of bolt-on performance upgrades designed to complement and maximize your ECU tune. Every part we install is carefully selected for quality, fitment, and proven power gains on your specific platform.\n\nWhether you're looking for the aggressive sound of a performance exhaust, the improved airflow of a cold air intake, or the charge cooling benefits of an upgraded intercooler, we handle it all — from sourcing to installation to post-install calibration. We also support full turbo upgrade packages for customers chasing serious power targets.",
    features: [
      "Cold air intake and high-flow filter systems",
      "Performance downpipe and exhaust systems",
      "Upgraded intercoolers and charge pipes",
      "Turbo and supercharger upgrade packages",
      "Blow-off valve and wastegate upgrades",
      "Fuel system upgrades (injectors, pumps, regulators)",
      "Post-install ECU recalibration included"
    ],
    benefits: [
      "Significant horsepower and torque gains over tune alone",
      "Improved engine breathing and cooling efficiency",
      "Aggressive exhaust tone and turbo sounds",
      "Foundation for higher tuning stages (Stage 2, Stage 3)",
      "All parts sourced from trusted performance brands"
    ],
    icon: ShieldCheck,
    href: "/services/performance-upgrades",
  }
];

export const maintenanceServices = [
  { title: "Engine Oil Service", desc: "Premium synthetic fluid changes and OEM filters.", icon: Wrench },
  { title: "Brake Pads & Discs", desc: "Replacement of wear items and performance upgrades.", icon: Disc },
  { title: "Suspension Inspection", desc: "Strut, shock, bearing, and bushing evaluations.", icon: Settings },
  { title: "AC Service", desc: "Refrigerant recharge and compressor tests.", icon: ThermometerSnowflake },
  { title: "Battery Replacement", desc: "High-CCA battery installs and charging tests.", icon: BatteryCharging },
  { title: "Cooling System", desc: "Radiator flushes, water pump and thermostat checks.", icon: Activity },
];

export const tuningStages = [
  {
    stage: "Stage 1",
    title: "ECU Remap",
    description: "Software-only upgrade maximizing power safely on stock hardware. Perfect for daily drivers looking for sharper response.",
    power: "+15-25% Power Increase",
    hardware: "No Hardware Required",
    price: "From 1,200 AED"
  },
  {
    stage: "Stage 2",
    title: "Software + Bolt-Ons",
    description: "A more aggressive tune requiring upgraded intake and downpipe. Delivers raw acceleration and unlocked exhaust tones.",
    power: "+25-40% Power Increase",
    hardware: "Requires Intake & Downpipe",
    price: "From 1,800 AED (Tune only)"
  },
  {
    stage: "Stage 3",
    title: "Turbo Upgrades",
    description: "Full potential unlocked with larger turbos, upgraded fueling, and custom calibration. Track-ready performance.",
    power: "+40-100% Power Increase",
    hardware: "Requires significant hardware",
    price: "Custom Quote"
  }
];

export const testimonials = [
  {
    name: "Omar K.",
    vehicle: "BMW M340i",
    quote: "Brought my M340i in for a Stage 1 tune. The power delivery is incredibly smooth, and the team was super transparent about the process. Highly recommended.",
    rating: 5
  },
  {
    name: "Ahmed S.",
    vehicle: "Toyota Supra MK5",
    quote: "DriverMade installed my downpipe and took care of the custom calibration. My Supra sounds insane and pulls much harder. Best garage in Abu Dhabi.",
    rating: 5
  },
  {
    name: "Faisal M.",
    vehicle: "Mercedes C550S",
    quote: "Stopped by for routine maintenance and brake replacement. They use genuine parts but charge way less than the dealer. Excellent service and clean workshop.",
    rating: 5
  }
];

export const galleryBuilds = [
  {
    slug: "bmw-m5-competition",
    model: "BMW M5 Competition",
    service: "Full Bolt-on & Custom ECU Remap",
    result: "800+ HP",
    image: "/mock-cars/m5_night.png",

    eyebrow: "COMPREHENSIVE INSPECTION & BUILD",
    pageTitle: "M5 DOMINATOR",
    pageSubtitle: "BMW M5 Competition - Full Performance Build",

    specCards: {
      build: "Custom",
      engine: "4.4L V8",
      aero: "Full Kit",
    },

    sections: [
      {
        title: "BODY & AERO",
        items: [
          "Carbon front lip & diffuser",
          "Aggressive stance setup",
          "Forged wheels",
        ],
      },
      {
        title: "ENGINE & EXHAUST",
        items: [
          "Full bolt-on setup",
          "Custom ECU remap",
          "Upgraded cooling system",
        ],
      },
      {
        title: "WARRANTY",
        items: ["DriverMade warranty included"],
      },
    ],

    footerNote: "Built for power, reliability, and street dominance.",
  },

  {
    slug: "mercedes-cls-550s",
    model: "Mercedes CLS 550S",
    service: "Turbo Upgrade + Track Suspension",
    result: "V8 Dominance",
    image: "/mock-cars/group_logo.png",

    eyebrow: "COMPREHENSIVE INSPECTION & BUILD",
    pageTitle: "CLS BEAST",
    pageSubtitle: "CLS 550S - Widebody Performance Build",

    specCards: {
      build: "Track",
      engine: "5.5L V8",
      aero: "Widebody",
    },

    sections: [
      {
        title: "BODY & AERO",
        items: [
          "Widebody conversion",
          "Carbon hood",
          "Custom paint finish",
        ],
      },
      {
        title: "ENGINE & EXHAUST",
        items: [
          "Turbo upgrade",
          "Custom exhaust",
          "ECU tuning",
        ],
      },
      {
        title: "WARRANTY",
        items: ["DriverMade warranty included"],
      },
    ],

    footerNote: "Built to dominate road presence and performance.",
  },

  {
    slug: "q60-dark-noir",
    model: "Infiniti Q60 (Track Spec)",
    service: "Meth Injection & Drag Radials",
    result: "10.00s 1/4 Mile",
    image: "/mock-cars/q60_drag.png",

    eyebrow: "COMPREHENSIVE INSPECTION & BUILD",
    pageTitle: "Q60 DARK NOIR",
    pageSubtitle: "Infiniti Q60 Widebody - Signature Street Build",

    specCards: {
      build: "Custom",
      engine: "3.0L V6",
      aero: "Full Kit",
    },

    sections: [
      {
        title: "BODY & AERO",
        items: [
          "1/1 DriverMade widebody kit",
          "Carbon fiber hood with heat vents",
          "Bronze forged wheels – aggressive fitment",
        ],
      },
      {
        title: "ENGINE & EXHAUST",
        items: [
          "Full titanium exhaust system",
          "Catless downpipes",
          "Upgraded heat exchanger",
          "Stage 2 tune – 450 HP",
        ],
      },
      {
        title: "WARRANTY",
        items: ["1-year DriverMade warranty included"],
      },
    ],

    footerNote: "Built as a complete package - not a project.",
  },
];