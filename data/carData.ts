export type Spec = {
  label: string;
  value: string;
};

export type Phase = {
  id: string;
  range: [number, number];
  title: string;
  subtitle: string;
  specs: Spec[];
  action?: string;
};

export const hudPhases: Phase[] = [
  {
    id: "hero",
    range: [0, 0.25],
    title: "LAMBORGHINI SIÁN",
    subtitle: "FKP 37",
    specs: [
      { label: "STARTING AT", value: "$3.6M" },
      { label: "UNITS PRODUCED", value: "63" },
    ],
    action: "Inquire Now",
  },
  {
    id: "design",
    range: [0.25, 0.5],
    title: "FUTURISTIC AERODYNAMICS",
    subtitle: "PIONEERING DESIGN",
    specs: [
      { label: "DOWNFORCE", value: "OPTIMIZED" },
      { label: "CHASSIS", value: "CARBON FIBER" },
    ],
  },
  {
    id: "engine",
    range: [0.5, 0.75],
    title: "V12 NATURALLY ASPIRATED",
    subtitle: "UNMATCHED POWER",
    specs: [
      { label: "MAX POWER", value: "819 HP" },
      { label: "TOP SPEED", value: "> 350 KM/H" },
      { label: "0-100 KM/H", value: "< 2.8s" },
    ],
  },
  {
    id: "hybrid",
    range: [0.75, 1.0],
    title: "SUPERCAPACITOR HYBRID",
    subtitle: "WORLD FIRST",
    specs: [
      { label: "WEIGHT-TO-POWER", value: "1.0 kg/CV" },
      { label: "ENERGY STORAGE", value: "3X POWER" },
    ],
  },
];
