/**
 * Completed Greenline Solar Plus installations.
 * Only real projects with photographs supplied by the business go here.
 * Leave a field undefined when it has not been confirmed. The UI then shows "To be confirmed"
 * or hides the row. Never fill in capacity, panel counts, models or customer details by guesswork.
 */
export type ProjectPhoto = {
  /** Folder under /public/images/projects */
  dir: string;
  width: number;
  height: number;
  /** Available WebP widths (px) */
  widths: number[];
  /** JPEG fallback width */
  fallback: number;
  alt: string;
  /** CSS object-position for cropped card views, chosen to keep the installation in frame */
  focus: string;
  caption: string;
};

export type Project = {
  slug: string;
  title: string;
  locality: string;
  address: string;
  district: string;
  pin: string;
  /** Date shown on the geo-tagged site photograph (ISO). */
  photoDate: string;
  completedOn?: string;
  systemType?: string;
  capacityKw?: number;
  summary: string;
  description: string[];
  /** Things visible in the photograph, stated factually. */
  observed: string[];
  technologies: string[];
  photos: ProjectPhoto[];
  geo: { lat: number; lng: number };
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "pananchery-rooftop-solar",
    title: "Elevated rooftop solar array",
    locality: "Pananchery",
    address: "Thalikode, Pananchery",
    district: "Thrissur",
    pin: "680652",
    photoDate: "2025-09-23",
    summary: "Solar panels on an elevated steel structure above a flat concrete terrace, among the coconut palms of Pananchery.",
    description: [
      "This rooftop installation at Thalikode, Pananchery raises the solar array on a steel structure well above the terrace. The panels sit clear of the parapet walls and stay out of the way of daily use of the roof.",
      "The elevated design leaves the terrace below usable and shaded, allows air to circulate behind the panels, and makes inspection and cleaning easier through Kerala's monsoon.",
    ],
    observed: [
      "Multiple solar modules arranged in two rows on a common frame",
      "Raised steel columns standing on the concrete terrace",
      "Terrace beneath the array remains open and in use",
      "Geo-tagged site photograph dated 23 September 2025",
    ],
    technologies: ["solar-panels"],
    photos: [
      {
        dir: "pananchery-rooftop",
        width: 1536,
        height: 1152,
        widths: [480, 768, 1080, 1536],
        fallback: 1080,
        alt: "Rooftop solar array by Greenline Solar Plus on an elevated steel structure above a concrete terrace in Thalikode, Pananchery, with coconut palms and hills behind. Geo-tagged 23 September 2025.",
        focus: "50% 45%",
        caption: "Elevated array on a flat terrace. Geo-tagged site photo, Thalikode, Pananchery, 23 September 2025.",
      },
    ],
    geo: { lat: 10.55709, lng: 76.308558 },
    featured: true,
  },
  {
    slug: "nenmanikkara-inverter-installation",
    title: "Kirloskar solar inverter and distribution wiring",
    locality: "Nenmanikkara",
    address: "Nenmanikkara",
    district: "Thrissur",
    pin: "680301",
    photoDate: "2025-08-19",
    summary: "A wall-mounted Kirloskar Solar inverter with dedicated AC and DC distribution boxes and neatly routed conduit.",
    description: [
      "At this Nenmanikkara site, Greenline installed a Kirloskar Solar inverter with separate AC and DC distribution boxes, each clearly labelled.",
      "All cabling runs through rigid conduit fixed with saddle clamps, giving a tidy, protected installation that is easy to inspect and service.",
    ],
    observed: [
      "Kirloskar Solar inverter, wall-mounted",
      "Labelled AC distribution box and DC distribution box",
      "Cables routed in rigid white conduit with saddle clamps",
      "Geo-tagged site photograph dated 19 August 2025",
    ],
    technologies: ["solar-inverters"],
    photos: [
      {
        dir: "nenmanikkara-inverter",
        width: 1152,
        height: 1536,
        widths: [480, 768, 1080, 1152],
        fallback: 1080,
        alt: "Kirloskar Solar inverter installed by Greenline Solar Plus in Nenmanikkara, mounted on a wall between a labelled AC distribution box and a DC distribution box, with cables in white conduit. Geo-tagged 19 August 2025.",
        focus: "50% 22%",
        caption: "Inverter with AC and DC distribution boxes. Geo-tagged site photo, Nenmanikkara, 19 August 2025.",
      },
    ],
    geo: { lat: 10.427318, lng: 76.264293 },
    featured: true,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function projectsForTechnology(techSlug: string) {
  return projects.filter((p) => p.technologies.includes(techSlug));
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00+05:30`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}
