export type Solution = {
  slug: string;
  audience: string;
  title: string;
  problem: string;
  approach: string[];
  technologies: string[];
};

export const solutions: Solution[] = [
  {
    slug: "homes",
    audience: "Homes",
    title: "Lower bills and dependable power for Kerala homes",
    problem:
      "Bi-monthly KSEB bills climb with every fan, pump, fridge and air conditioner, and power cuts during storms interrupt work and study at home.",
    approach: [
      "An on-grid rooftop system offsets daytime use and exports the surplus under net metering.",
      "Where power cuts are the bigger problem, an off-grid system with solar inverter batteries keeps essential loads running.",
      "A solar water heater handles hot water, often one of the largest uses of electricity in a home.",
      "Lightning protection and proper earthing protect the house and the investment.",
    ],
    technologies: ["on-grid-solar", "off-grid-solar", "solar-water-heaters", "lightning-protection"],
  },
  {
    slug: "business",
    audience: "Shops, offices and institutions",
    title: "Solar sized to your working hours",
    problem:
      "Commercial tariffs are higher, and most of a shop, clinic, school or office's demand falls during daylight, exactly when solar generates.",
    approach: [
      "An on-grid plant sized to daytime demand reduces energy charges.",
      "Battery backup for critical loads such as billing counters, servers, CCTV and refrigeration.",
      "Solar water heaters for hostels, canteens and clinics.",
      "Solar garden lamps for compounds, gates and parking areas.",
    ],
    technologies: ["on-grid-solar", "battery-storage", "solar-water-heaters", "solar-garden-lamps"],
  },
  {
    slug: "farms-remote",
    audience: "Farms and remote sites",
    title: "Power where the grid is weak or absent",
    problem:
      "Estates, pump houses and remote properties often have long, unreliable supply lines, or none at all.",
    approach: [
      "Off-grid solar with battery storage, sized to the loads that matter.",
      "Solar garden and compound lamps that need no wiring.",
      "Lightning protection for exposed, open locations.",
    ],
    technologies: ["off-grid-solar", "battery-storage", "solar-garden-lamps", "lightning-protection"],
  },
];

/**
 * PM Surya Ghar: Muft Bijli Yojana. Figures as published by MNRE for residential rooftop solar.
 * Check https://pmsuryaghar.gov.in for current rates before relying on them.
 */
export const suryaGhar = {
  url: "https://pmsuryaghar.gov.in",
  rows: [
    { size: "Up to 2 kW", subsidy: "₹30,000 per kW" },
    { size: "Additional capacity up to 3 kW", subsidy: "₹18,000 for the additional kW" },
    { size: "Above 3 kW", subsidy: "Capped at ₹78,000 in total" },
  ],
};
