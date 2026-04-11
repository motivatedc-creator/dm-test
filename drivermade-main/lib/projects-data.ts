export interface Callout {
  label: string;
  description: string;
  /** Position as percentage from top-left of the image container */
  x: number;
  y: number;
  /** Anchor point of the line: which side the label sits on */
  side: "left" | "right";
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  car: string;
  subtitle: string;
  specs: {
    horsepower: string;
    engine: string;
    acceleration: string;
    mods: string[];
  };
  description: string;
  imageUrl: string;
  explodedImageUrl: string;
  aspectRatio?: string;
  accentColor: string;
  callouts: Callout[];
}

export const projects: Project[] = [
  {
    id: 1,
    slug: "project-obsidian",
    title: "Project Obsidian",
    car: "2023 Porsche 911 GT3 RS",
    subtitle: "Track-Focused Overhaul",
    specs: {
      horsepower: "518 hp",
      engine: "4.0L Flat-6",
      acceleration: "0-60 in 3.0s",
      mods: ["Custom Titanium Exhaust", "Carbon Aero Kit", "Stage 2 Tune"],
    },
    description:
      "A complete track-focused overhaul. We took this already potent GT3 RS and turned it into an absolute weapon for the Yas Marina circuit.",
    imageUrl: "/projects/porsche-gt3rs.png",
    explodedImageUrl: "/projects/porsche-gt3rs-exploded.png",
    accentColor: "#a855f7",
    callouts: [
      {
        label: "Custom Titanium Exhaust",
        description: "Full titanium exhaust system, reducing weight by 12kg",
        x: 18,
        y: 42,
        side: "left",
      },
      {
        label: "Carbon Aero Kit",
        description: "Full carbon fiber aerodynamic body kit for maximum downforce",
        x: 82,
        y: 28,
        side: "right",
      },
      {
        label: "Stage 2 ECU Calibration",
        description: "Custom ECU remap optimized for UAE climate and fuel",
        x: 78,
        y: 58,
        side: "right",
      },
      {
        label: "Suspension Overhaul",
        description: "Track-tuned coilovers with adjustable damping",
        x: 22,
        y: 72,
        side: "left",
      },
    ],
  },
  {
    id: 2,
    slug: "desert-phantom",
    title: "Desert Phantom",
    car: "2024 Mercedes-AMG G63",
    subtitle: "Dune Dominator Build",
    specs: {
      horsepower: "700 hp",
      engine: "4.0L BiTurbo V8",
      acceleration: "0-60 in 3.9s",
      mods: ["Brabus Widestar Kit", "Lift Kit", "Offroad Valved Exhaust"],
    },
    description:
      "Built to dominate both the dunes and the highway. The Desert Phantom features a massive suspension lift and aggressive widebody styling.",
    imageUrl: "/projects/mercedes-g63.png",
    explodedImageUrl: "/projects/mercedes-g63-exploded.png",
    accentColor: "#a855f7",
    callouts: [
      {
        label: "Brabus Widestar Kit",
        description: "Full widebody conversion with flared fenders",
        x: 80,
        y: 32,
        side: "right",
      },
      {
        label: "Suspension Lift Kit",
        description: "4-inch suspension lift for desert terrain clearance",
        x: 20,
        y: 68,
        side: "left",
      },
      {
        label: "Offroad Valved Exhaust",
        description: "Switchable exhaust valves: stealth or full roar",
        x: 18,
        y: 40,
        side: "left",
      },
      {
        label: "ECU Remap +100hp",
        description: "BiTurbo V8 tuned from 585hp to 700hp",
        x: 82,
        y: 60,
        side: "right",
      },
    ],
  },
  {
    id: 3,
    slug: "apex-predator",
    title: "Apex Predator",
    car: "McLaren 765LT",
    subtitle: "Hypercar Killer Build",
    specs: {
      horsepower: "850 hp",
      engine: "4.0L Twin-Turbo V8",
      acceleration: "0-60 in 2.6s",
      mods: ["Stage 3 Tune", "Catless Downpipes", "Forged Wheels"],
    },
    description:
      "The definition of lightweight performance. We extracted every ounce of power from the twin-turbo V8 to create a true hypercar killer.",
    imageUrl: "/projects/mclaren-765lt.png",
    explodedImageUrl: "/projects/mclaren-765lt-exploded.png",
    accentColor: "#a855f7",
    callouts: [
      {
        label: "Stage 3 ECU & TCU",
        description: "Full powertrain calibration unlocking 850hp",
        x: 82,
        y: 28,
        side: "right",
      },
      {
        label: "Catless Downpipes",
        description: "Custom fabricated downpipes for unrestricted flow",
        x: 70,
        y: 82,
        side: "right",
      },
      {
        label: "Forged Wheels",
        description: "Lightweight forged alloy wheels saving 8kg per corner",
        x: 15,
        y: 85,
        side: "left",
      },
      {
        label: "Upgraded Intercooler",
        description: "High-flow intercooler for sustained boost in UAE heat",
        x: 28,
        y: 48,
        side: "left",
      },
    ],
  },
  {
    id: 4,
    slug: "oblivion-standard",
    title: "OBLIVION Standard",
    car: "BMW M550i (G30)",
    subtitle: "Full Forged Engine Build",
    specs: {
      horsepower: "Built Block",
      engine: "Fully Forged Core",
      acceleration: "0-100 in 2.8s",
      mods: ["Stage 3 Turbos", "CP Carrillo Internals", "Custom Widebody"],
    },
    description:
      "We tore this G30 down to the block and forged the foundation. Built to handle sustained load, heat, and abuse, the OBLIVION standard is for serious collectors seeking control, not clout.",
    imageUrl: "/projects/oblivion.png",
    explodedImageUrl: "/projects/BMW-M550-FINAL1.png",
    accentColor: "#facc15",
    callouts: [
      {
        label: "Fully Forged Block",
        description: "CP Carrillo rods & forged pistons rated to 1000hp",
        x: 30,
        y: 82,
        side: "left",
      },
      {
        label: "Stage 3 Turbos",
        description: "Upgraded turbochargers with reinforced wastegates",
        x: 42,
        y: 75,
        side: "left",
      },
      {
        label: "Custom Widebody",
        description: "Hand-shaped widebody fenders for aggressive stance",
        x: 85,
        y: 50,
        side: "right",
      },
      {
        label: "Reinforced Drivetrain",
        description: "Upgraded clutch packs & xDrive transfer case",
        x: 70,
        y: 88,
        side: "right",
      },
    ],
  },
  {
    id: 5,
    slug: "q60-dark-noir",
    title: "Q60 Dark Noir",
    car: "Infiniti Q60 Widebody",
    subtitle: "Signature Street Build",
    specs: {
      horsepower: "450 hp",
      engine: "3.0L Twin-Turbo V6",
      acceleration: "Full Aero Kit",
      mods: ["Custom Widebody", "Carbon Fiber Hood", "Bronze Forged Wheels"],
    },
    description:
      "A menacing presence on the streets of Abu Dhabi. This Q60 was stripped down and rebuilt with a full custom widebody, carbon aero, and bronze forged wheels — a DriverMade signature build.",
    imageUrl: "/projects/infiniti-q60.png",
    explodedImageUrl: "/projects/infiniti-q60-exploded.png",
    accentColor: "#cd7f32",
    callouts: [
      {
        label: "Custom Widebody",
        description: "One-off widebody fender flares, hand-finished",
        x: 80,
        y: 35,
        side: "right",
      },
      {
        label: "Carbon Fiber Hood",
        description: "Lightweight vented carbon fiber hood with heat extraction",
        x: 20,
        y: 30,
        side: "left",
      },
      {
        label: "Bronze Forged Wheels",
        description: "Custom bronze forged wheels with aggressive fitment",
        x: 22,
        y: 72,
        side: "left",
      },
      {
        label: "Full Aero Package",
        description: "Front splitter, side skirts & rear diffuser",
        x: 78,
        y: 65,
        side: "right",
      },
    ],
  },
  {
    id: 6,
    slug: "copper-fury",
    title: "Copper Fury",
    car: "Mercedes-Benz CLS 550 AMG",
    subtitle: "Full Widebody Transformation",
    specs: {
      horsepower: "750 hp",
      engine: "5.5L BiTurbo V8",
      acceleration: "Full Widebody",
      mods: ["Carbon Fiber Hood", "Widebody Kit", "Custom Burnt Orange Wrap"],
    },
    description:
      "Impossible to ignore. This CLS was transformed with a full widebody conversion, carbon fiber aero, and a stunning burnt orange finish that turns every street into a runway.",
    imageUrl: "/projects/mercedes-cls.png",
    explodedImageUrl: "/projects/mercedes-cls-exploded.png",
    accentColor: "#e8751a",
    callouts: [
      {
        label: "Carbon Fiber Hood",
        description: "Full carbon hood with exposed weave finish",
        x: 20,
        y: 28,
        side: "left",
      },
      {
        label: "Widebody Kit",
        description: "Complete widebody conversion with blended fenders",
        x: 82,
        y: 35,
        side: "right",
      },
      {
        label: "Burnt Orange Wrap",
        description: "Premium vinyl wrap in custom burnt orange metallic",
        x: 78,
        y: 62,
        side: "right",
      },
      {
        label: "BiTurbo V8 Tuning",
        description: "ECU optimization for maximum torque response",
        x: 18,
        y: 55,
        side: "left",
      },
    ],
  },
];
