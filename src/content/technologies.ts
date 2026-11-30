export type DiagramKey =
  | "on-grid"
  | "off-grid"
  | "hybrid"
  | "battery"
  | "inverter"
  | "panels"
  | "water-heater"
  | "lightning"
  | "garden-lamp";

export type Technology = {
  slug: string;
  name: string;
  short: string;
  eyebrow: string;
  /** Only published technologies appear on the site. Energy management waits for the business to confirm what it offers. */
  published: boolean;
  /** Featured technologies get the large treatment on the homepage. */
  featured?: boolean;
  diagram: DiagramKey;
  whatItIs: string[];
  howItWorks: { title: string; body: string }[];
  applications: string[];
  advantages: string[];
  whoBenefits: string[];
  goodToKnow?: string[];
  equipment?: string[];
  /** Key of a real reference photo in sitePhotos (content/projects.ts). */
  sitePhoto?: "batteryBank";
  enquiryLabel: string;
};

export const technologies: Technology[] = [
  {
    slug: "on-grid-solar",
    name: "On-grid solar systems",
    short: "Rooftop solar connected to the KSEB grid. Your home or business uses solar first, and surplus power is exported through a net meter.",
    eyebrow: "Grid-connected",
    published: true,
    featured: true,
    diagram: "on-grid",
    whatItIs: [
      "An on-grid (grid-tied) system connects your solar panels to the KSEB supply through a grid-tie inverter. There is no battery: the grid acts as your store.",
      "During the day the building runs on solar power first. When the panels produce more than you use, the extra is exported to the grid. At night, or on heavy-load days, you draw from the grid as usual.",
    ],
    howItWorks: [
      { title: "Panels generate DC power", body: "Sunlight on the solar modules produces direct current (DC), even on bright overcast days, at reduced output." },
      { title: "The inverter converts and synchronises", body: "A grid-tie inverter converts DC to AC and matches it to the grid's voltage and frequency." },
      { title: "Your loads use solar first", body: "Lights, fans, pumps and appliances take solar power before any grid power is drawn." },
      { title: "The net meter records both directions", body: "A bidirectional meter records what you export and import, and billing follows the KSEB and KSERC rules in force for your connection." },
    ],
    applications: ["Homes with a regular KSEB connection", "Shops, clinics and offices with daytime loads", "Schools, religious institutions and community buildings", "Small industrial units with steady daytime demand"],
    advantages: [
      "No batteries, so a lower upfront cost and very little maintenance",
      "Surplus generation is credited under the applicable net-metering rules",
      "Residential systems may qualify for the central PM Surya Ghar rooftop subsidy, subject to scheme rules",
      "Long-life equipment with few moving parts",
    ],
    whoBenefits: ["Households with high electricity bills and a usable roof", "Businesses whose demand peaks during daylight hours"],
    goodToKnow: [
      "For the safety of line workers, a grid-tie inverter switches off when the grid fails. An on-grid system alone does not give backup during power cuts. If backup matters, ask about off-grid or battery solutions.",
      "Net-metering terms are set by KSERC and applied by KSEB, and they change from time to time. We explain the current rules for your connection type before you decide.",
    ],
    equipment: ["Solar panels", "Grid-tie inverter", "AC and DC distribution boxes", "Earthing and lightning protection", "Bidirectional (net) meter, supplied through KSEB"],
    enquiryLabel: "On-grid solar system",
  },
  {
    slug: "off-grid-solar",
    name: "Off-grid solar systems",
    short: "Solar with battery storage that runs independently of the grid. Power stays available through outages and in places without reliable supply.",
    eyebrow: "Independent power",
    published: true,
    featured: true,
    diagram: "off-grid",
    sitePhoto: "batteryBank",
    whatItIs: [
      "An off-grid system stores solar energy in batteries and powers your loads without depending on KSEB supply.",
      "It suits sites where the grid is absent or unreliable, and essential loads that must keep running through power cuts.",
    ],
    howItWorks: [
      { title: "Panels generate DC power", body: "Solar modules produce DC power through the day." },
      { title: "A charge controller manages the battery", body: "An MPPT or PWM charge controller, often built into the solar inverter, charges the battery bank safely." },
      { title: "Batteries store the energy", body: "Solar inverter batteries hold energy for the evening, the night and cloudy spells." },
      { title: "The inverter powers your loads", body: "The inverter converts stored DC into AC for lights, fans, computers, pumps and other connected loads." },
    ],
    applications: ["Homes and farmhouses with frequent power cuts", "Remote properties, estates and pump houses", "Essential loads such as lighting, communication and security", "Sites where a new grid connection is costly or slow"],
    advantages: ["Power during grid outages", "No dependence on grid availability", "Can be sized around the loads you consider essential", "Can be expanded with more panels and batteries"],
    whoBenefits: ["Households and businesses that lose work or comfort to power cuts", "Agricultural and remote sites"],
    goodToKnow: [
      "Battery capacity decides how many hours of backup you get. We size the system from your load list and the backup hours you need.",
      "Batteries have a finite service life and need replacing over the life of the system. We explain the maintenance each battery type needs.",
    ],
    equipment: ["Solar panels", "Solar inverter or PCU with charge controller", "Solar inverter batteries", "DC protection and distribution", "Earthing and lightning protection"],
    enquiryLabel: "Off-grid solar system",
  },
  {
    slug: "hybrid-solar",
    name: "Hybrid solar systems",
    short: "Grid-connected solar with battery backup. Solar runs your loads first, the battery takes over during power cuts, and the grid fills any gap.",
    eyebrow: "Grid plus backup",
    published: true,
    featured: true,
    diagram: "hybrid",
    sitePhoto: "batteryBank",
    whatItIs: [
      "A hybrid system combines the bill savings of on-grid solar with the backup of a battery. A hybrid inverter manages three sources at once: the panels, the battery and the KSEB grid.",
      "It answers the most common problem with on-grid solar in Kerala: an on-grid system switches off during a power cut, but a hybrid system keeps your chosen loads running from the battery.",
    ],
    howItWorks: [
      { title: "Solar first", body: "During the day, the hybrid inverter supplies your loads from the panels before drawing anything from the grid." },
      { title: "Surplus charges the battery", body: "Extra solar charges the battery. Once it is full, surplus can be exported where the connection allows it." },
      { title: "Battery during outages", body: "When the grid fails, the inverter switches the backed-up loads to the battery and keeps them running." },
      { title: "Grid when needed", body: "At night or on heavy-load days, the grid covers whatever solar and battery cannot." },
    ],
    applications: [
      "Homes that want lower bills and backup through power cuts",
      "Clinics, shops and offices with loads that cannot stop",
      "Work-from-home setups that need reliable power",
      "Sites upgrading from an inverter and battery to solar",
    ],
    advantages: [
      "Backup for selected loads during power cuts",
      "Solar energy can be used after sunset from the battery",
      "Keeps the grid connection for heavy loads and cloudy days",
      "One inverter manages panels, battery and grid",
    ],
    whoBenefits: ["Homes and businesses that face frequent outages but still want to cut electricity bills"],
    goodToKnow: [
      "Battery capacity decides the backup hours. We size it from the loads you want backed up, not the whole building.",
      "Grid export and net-metering rules depend on your KSEB connection and the inverter's configuration. We explain the options for your site.",
    ],
    equipment: ["Solar panels", "Hybrid inverter", "Battery energy storage", "AC and DC distribution boxes", "Earthing and lightning protection"],
    enquiryLabel: "Hybrid solar system",
  },
  {
    slug: "battery-storage",
    name: "Battery energy storage (BESS)",
    short: "Battery storage that keeps solar energy for the evening, the night and power cuts, sized to the backup your site needs.",
    eyebrow: "Energy storage",
    published: true,
    featured: true,
    diagram: "battery",
    sitePhoto: "batteryBank",
    whatItIs: [
      "A battery energy storage system (BESS) stores the energy your panels produce so it can be used after sunset or during a power cut. It is the storage half of every off-grid and hybrid system.",
      "Solar duty is different from ordinary inverter backup: the battery is charged every day from a variable source, so it needs to tolerate regular deep cycling.",
    ],
    howItWorks: [
      { title: "Charging from solar", body: "The charge controller charges the battery from the panels during daylight." },
      { title: "Storage", body: "Energy is held as DC in the battery bank, which is sized in ampere-hours at the system voltage." },
      { title: "Discharge on demand", body: "The inverter draws from the battery when solar is not enough or the grid is down." },
      { title: "Protection", body: "The inverter and controller protect the battery from overcharge and deep discharge." },
    ],
    applications: ["Off-grid and hybrid solar systems", "Backup for homes, shops, clinics and offices", "Critical loads such as servers, CCTV, refrigeration and billing", "Replacing worn-out batteries in existing solar setups"],
    advantages: ["Evening and night-time use of solar energy", "Continuity through power cuts", "Battery bank sized to your load and backup hours"],
    whoBenefits: ["Anyone adding backup to solar", "Owners of existing systems whose batteries no longer hold charge"],
    goodToKnow: ["Battery life depends on depth of discharge, temperature and maintenance. Keep batteries in a ventilated, shaded place.", "Ask us which battery type suits your use, and what maintenance it needs."],
    equipment: ["Solar inverter batteries, including Exide", "Battery racks and interconnects", "DC fuses and isolators"],
    enquiryLabel: "Battery energy storage (BESS)",
  },
  {
    slug: "solar-inverters",
    name: "Solar inverters",
    short: "The heart of every solar system: converting panel power into usable AC, protecting the system and reporting its performance.",
    eyebrow: "Power conversion",
    published: true,
    diagram: "inverter",
    whatItIs: [
      "A solar inverter converts the DC electricity from your panels, and from batteries in off-grid systems, into the AC electricity your building uses.",
      "Grid-tie inverters synchronise with the KSEB supply. Off-grid inverters and PCUs (power conditioning units) run loads from batteries and manage charging.",
    ],
    howItWorks: [
      { title: "Maximum power point tracking", body: "MPPT electronics continuously adjust to draw the most power the panels can give as sunlight changes." },
      { title: "DC to AC conversion", body: "Power electronics convert DC to clean AC at 230 V, 50 Hz for single-phase supply, or three-phase for larger loads." },
      { title: "Protection", body: "The inverter, together with AC and DC distribution boxes, protects against faults, surges and grid abnormalities." },
      { title: "Monitoring", body: "The inverter's display, and on many models an app, shows generation and faults." },
    ],
    applications: ["New on-grid and off-grid systems", "Upgrading or replacing an old or failed inverter", "Adding capacity to an existing plant"],
    advantages: ["Higher energy harvest with MPPT", "Clear performance information", "Safe, protected installation with proper distribution boxes"],
    whoBenefits: ["Every solar owner. The inverter choice shapes how the whole system performs"],
    equipment: ["Kirloskar Solar inverters", "Off-grid solar inverters and PCUs", "AC distribution boxes (ACDB)", "DC distribution boxes (DCDB)"],
    enquiryLabel: "Solar inverter",
  },
  {
    slug: "solar-panels",
    name: "Solar panels and mounting",
    short: "Solar modules and the structures that hold them, designed for Kerala's sun, rain and wind.",
    eyebrow: "Generation",
    published: true,
    featured: true,
    diagram: "panels",
    whatItIs: [
      "Solar panels (photovoltaic modules) turn sunlight into DC electricity. Output depends on panel rating, orientation, tilt, shading and temperature.",
      "The mounting structure matters as much as the panel. In Kerala, an elevated structure keeps panels clear of shading and lets air and rain pass, and the terrace below stays usable.",
    ],
    howItWorks: [
      { title: "Site survey", body: "We check roof type, available area, orientation and shading from trees and nearby buildings." },
      { title: "Layout and structure", body: "Panels are laid out to avoid shade, on a structure suited to the roof: elevated, flush or ground-mounted." },
      { title: "Wiring and protection", body: "Panels are wired in strings to the inverter through DC protection, with proper earthing." },
      { title: "Commissioning", body: "The system is tested and handed over with an explanation of how to read the inverter." },
    ],
    applications: ["Concrete terraces", "Sheet roofs", "Open ground at homes, farms and institutions"],
    advantages: ["Elevated structures keep the terrace usable", "Good airflow keeps panels cooler and more efficient", "Panel cleaning and inspection are easier"],
    whoBenefits: ["Any home or business with a reasonably shade-free roof or open space"],
    goodToKnow: ["Dust, leaves and bird droppings reduce output. Rinse panels with plain water periodically, preferably early morning or evening."],
    equipment: ["Solar panels from Waaree, Vikram Solar and other brands", "Galvanised steel mounting structures", "DC cables and connectors"],
    enquiryLabel: "Solar panels and mounting",
  },
  {
    slug: "solar-water-heaters",
    name: "Solar water heaters",
    short: "Hot water from sunlight for homes, hostels and hospitals, with no electricity needed for heating on sunny days.",
    eyebrow: "Solar thermal",
    published: true,
    diagram: "water-heater",
    whatItIs: [
      "A solar water heater uses collectors on the roof to heat water directly from the sun and stores it in an insulated tank.",
      "Common types are evacuated tube collectors (ETC) and flat plate collectors (FPC). The right one depends on water quality and usage.",
    ],
    howItWorks: [
      { title: "Collectors absorb heat", body: "Sunlight heats the water in the collector tubes or plates." },
      { title: "Natural circulation", body: "Hot water rises into the insulated tank above (thermosiphon), and cooler water flows down to be heated." },
      { title: "Insulated storage", body: "The tank keeps water hot for use in the evening and the next morning." },
      { title: "Electric backup (optional)", body: "An electric element can top up the temperature on rainy days." },
    ],
    applications: ["Homes", "Hostels, hotels and homestays", "Hospitals and clinics", "Canteens and kitchens"],
    advantages: ["Lower electricity use for water heating", "Simple, durable technology", "Capacity chosen to match daily hot-water use"],
    whoBenefits: ["Families and establishments that use hot water every day"],
    equipment: ["Racold solar water heaters", "ETC and FPC systems in a range of capacities"],
    enquiryLabel: "Solar water heater",
  },
  {
    slug: "lightning-protection",
    name: "Lightning arresters and earthing",
    short: "Protection for your building, your solar plant and the people around it, which matters in Kerala's thunderstorm seasons.",
    eyebrow: "Protection",
    published: true,
    diagram: "lightning",
    whatItIs: [
      "A lightning arrester (air terminal) on a mast intercepts a strike and carries the current safely to earth through a dedicated down conductor and earth pit.",
      "Kerala sees frequent thunderstorms, especially in the pre-monsoon and north-east monsoon months. A solar plant on the roof makes protection more important, not less.",
    ],
    howItWorks: [
      { title: "Air terminal", body: "Mounted above the highest point it protects, the arrester provides a preferred path for the strike." },
      { title: "Down conductor", body: "A dedicated conductor runs from the arrester to the ground, away from the solar wiring." },
      { title: "Earth pit", body: "A low-resistance earth pit dissipates the current into the ground." },
      { title: "Surge protection", body: "Surge protective devices in the AC and DC distribution boxes guard the inverter and appliances." },
    ],
    applications: ["Rooftop solar plants", "Homes and commercial buildings", "Tall structures and open sites"],
    advantages: ["Reduced risk of damage to the building and solar equipment", "Safer premises during thunderstorms"],
    whoBenefits: ["Every solar installation, and buildings in exposed locations"],
    equipment: ["Lightning arresters", "Earthing kits and earth pits", "Surge protective devices"],
    enquiryLabel: "Lightning arrester",
  },
  {
    slug: "solar-garden-lamps",
    name: "Solar garden lamps",
    short: "Self-contained solar lights for gardens, pathways, gates and compounds. No wiring and no electricity bill.",
    eyebrow: "Outdoor lighting",
    published: true,
    diagram: "garden-lamp",
    whatItIs: ["Each lamp has its own small solar panel, battery and LED. It charges by day and switches on automatically at dusk."],
    howItWorks: [
      { title: "Daytime charging", body: "The built-in panel charges the lamp's battery." },
      { title: "Automatic switching", body: "A light sensor switches the LED on at dusk and off at dawn." },
      { title: "LED lighting", body: "Efficient LEDs give light through the night from stored energy." },
      { title: "No wiring", body: "Lamps can be placed anywhere that gets sun, without trenching or cables." },
    ],
    applications: ["Home gardens and driveways", "Compound walls and gates", "Resorts, institutions and places of worship"],
    advantages: ["No running cost", "Easy installation", "Light stays on during power cuts"],
    whoBenefits: ["Homes and institutions wanting outdoor lighting without new wiring"],
    enquiryLabel: "Solar garden lamps",
  },
  {
    slug: "energy-management",
    name: "Solar energy management",
    short: "Monitoring and controls that show what your system generates and help you use more of your own solar power.",
    eyebrow: "Monitoring",
    published: false, // Waiting for Greenline to confirm which monitoring services it offers.
    diagram: "inverter",
    whatItIs: ["Monitoring through inverter displays and apps."],
    howItWorks: [],
    applications: [],
    advantages: [],
    whoBenefits: [],
    enquiryLabel: "Solar monitoring",
  },
];

export const publishedTechnologies = technologies.filter((t) => t.published);

export function getTechnology(slug: string) {
  return publishedTechnologies.find((t) => t.slug === slug);
}

export const interestOptions = [
  ...publishedTechnologies.map((t) => t.enquiryLabel),
  "Not sure yet, need advice",
];
