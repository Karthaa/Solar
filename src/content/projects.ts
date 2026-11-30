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
  /** "jpeg": the srcset uses <width>.jpg files (photos supplied already web-sized). Default WebP. */
  format?: "webp" | "jpeg";
  alt: string;
  /** CSS object-position for cropped card views, chosen to keep the installation in frame */
  focus: string;
  caption: string;
};

export type Project = {
  slug: string;
  title: string;
  /** Customer or site name, only when the business has given it. */
  client?: string;
  /** Kind of site, e.g. "Clinic". Only when confirmed. */
  sector?: string;
  /** Short place name shown on cards. Undefined until confirmed. */
  locality?: string;
  address?: string;
  district?: string;
  pin?: string;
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
  geo?: { lat: number; lng: number };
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
  {
    slug: "kunnath-clinic-rooftop-solar",
    title: "Rooftop solar for Kunnath Clinic",
    client: "Kunnath Clinic (Dr. Cyril)",
    sector: "Clinic",
    photoDate: "2025-01-18",
    summary: "Two long rows of solar panels on the clinic's sloping roof, photographed by the Greenline team while the installation was under way.",
    description: [
      "Greenline Solar Plus installed this rooftop solar system for Dr. Cyril's Kunnath Clinic. The panels sit in two long rows on aluminium rails fixed over the existing sloping roof, so the roof itself stays in place underneath.",
      "A clear service path runs between the two rows. It gives the team safe access for fixing the last panels, and later makes cleaning and inspection easier.",
    ],
    observed: [
      "Two long rows of solar modules on aluminium mounting rails",
      "Rails fixed over the existing sloping roof, with a service path between the rows",
      "Technicians on the roof while the installation was in progress",
      "Date-stamped site photograph from the Greenline team, 18 January 2025",
    ],
    technologies: ["solar-panels"],
    photos: [
      {
        dir: "kunnath-clinic",
        width: 1152,
        height: 520,
        widths: [1152],
        fallback: 1152,
        format: "jpeg",
        alt: "Rooftop solar installation by Greenline Solar Plus at Kunnath Clinic: two long rows of solar panels on aluminium rails over a sloping roof, with technicians at work and coconut palms behind. Site photo dated 18 January 2025.",
        focus: "45% 60%",
        caption: "Installation in progress at Kunnath Clinic. Site photo from the Greenline team, 18 January 2025.",
      },
    ],
    featured: true,
  },
  {
    slug: "thiruvallakavu-rooftop-solar",
    title: "Large rooftop solar array at Thiruvallakavu",
    locality: "Thiruvallakavu",
    photoDate: "2024-06-17",
    summary: "A large array of solar panels covering a flat concrete roof at Thiruvallakavu, laid out in neat, evenly spaced rows.",
    description: [
      "A large rooftop installation by Greenline: rows of solar panels covering most of a flat concrete roof at Thiruvallakavu.",
      "The panels are laid out in long, evenly spaced rows on a low mounting frame, so they make good use of the roof area while leaving room at the edges for access and maintenance.",
    ],
    observed: [
      "Many rows of solar modules covering a flat concrete roof",
      "Panels on a low, evenly aligned mounting frame",
      "Open area left along the roof edge for access",
      "Date-stamped site photograph from the Greenline team, 17 June 2024",
    ],
    technologies: ["solar-panels"],
    photos: [
      {
        dir: "thiruvallakavu-rooftop",
        width: 1152,
        height: 520,
        widths: [1152],
        fallback: 1152,
        format: "jpeg",
        alt: "Large rooftop solar array by Greenline Solar Plus at Thiruvallakavu: rows of solar panels across a flat concrete roof under an evening sky, with white spires of a nearby building in the background. Site photo dated 17 June 2024.",
        focus: "40% 70%",
        caption: "Rooftop array at Thiruvallakavu. Site photo from the Greenline team, 17 June 2024.",
      },
    ],
    featured: true,
  },
];

/**
 * Real photographs supplied by the business that are not tied to a single project page,
 * used as genuine reference images on technology pages.
 */
export const sitePhotos = {
  batteryBank: {
    dir: "battery-bank",
    width: 1152,
    height: 520,
    widths: [1152],
    fallback: 1152,
    format: "jpeg",
    alt: "A bank of Beacon batteries, still in their green packaging, lined up on a concrete floor ready for a battery backup installation. Photo supplied by Greenline Solar Plus, dated 4 May 2022.",
    focus: "50% 55%",
    caption: "Batteries ready for a battery backup installation. Photo supplied by Greenline Solar Plus, 4 May 2022.",
  },
} satisfies Record<string, ProjectPhoto>;

/** URL of the largest file for a photo (used for "View full size" and structured data). */
export function largestPhotoUrl(photo: ProjectPhoto) {
  return `/images/projects/${photo.dir}/${photo.widths.at(-1)}.${photo.format === "jpeg" ? "jpg" : "webp"}`;
}

/** "Locality, District" when known, otherwise the client name. */
export function placeLabel(p: Project) {
  const place = [p.address ?? p.locality, p.district].filter(Boolean).join(", ");
  return place || p.client || "Kerala";
}

/** Short label for cards: locality, else client. */
export function shortPlace(p: Project) {
  return p.locality ?? p.client ?? "Kerala";
}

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
