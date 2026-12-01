/**
 * Verified business facts. Everything here came from the business owner.
 * Do not add claims (certifications, dealership status, numbers of installations) until the business confirms them.
 * Founding year 2011 confirmed by the business on 1 December 2026.
 */
export const company = {
  name: "Greenline Solar Plus",
  contactPerson: "Naveenkumar T.",
  foundedYear: 2011,
  address: {
    line1: "Highline Tower, Hospital Road",
    locality: "Pudukkad",
    district: "Thrissur",
    state: "Kerala",
    country: "India",
    // Approximate, for the map pin only. Pudukkad town centre.
    mapQuery: "Highline Tower, Hospital Road, Pudukkad, Thrissur, Kerala",
  },
  serviceArea: "Across Kerala",
  phones: [
    { display: "+91 95671 35014", e164: "+919567135014", whatsapp: true },
    { display: "+91 99954 52299", e164: "+919995452299", whatsapp: true },
    // Added 1 December 2026. WhatsApp on this number not confirmed yet, so it is shown as a call line.
    { display: "+91 97454 23113", e164: "+919745423113", whatsapp: false },
  ],
  businessModel: "Solar installation and equipment dealership",
  /** Secondary contact. WhatsApp is the preferred channel. */
  email: "tnaveenkumar02@gmail.com",
} as const;

export const primaryPhone = company.phones[0];

/** Whole years since the business started, worked out when the site is built. */
export const yearsInBusiness = new Date().getFullYear() - company.foundedYear;

/** Numbers that also take WhatsApp messages. */
export const whatsappPhones = company.phones.filter((p) => p.whatsapp);

export type Location = {
  id: string;
  name: string;
  role: string;
  address: string;
  district: string;
  lat: number;
  lng: number;
  /** Link to the Google Maps place (business listing) when one exists. */
  placeUrl?: string;
  hours?: string;
};

/** Pin positions were taken from the business's Google Maps listing and the link the owner shared. */
export const locations: Location[] = [
  {
    id: "pudukkad",
    name: "Pudukkad",
    role: "Head office",
    address: "Ground floor, Highline Tower, Hospital Road, Pudukkad, Thrissur, Kerala 680301",
    district: "Thrissur",
    lat: 10.4372628,
    lng: 76.2537052,
    placeUrl: "https://maps.google.com/?cid=5436463922968149673",
  },
  {
    id: "kannadi",
    name: "Kannadi",
    role: "Branch",
    address: "Kannadi, Palakkad, Kerala",
    district: "Palakkad",
    lat: 10.7392942,
    lng: 76.642015,
  },
];

export function directionsUrl(l: Location) {
  return `https://www.google.com/maps/dir/?api=1&destination=${l.lat},${l.lng}`;
}

export function mapEmbedUrl(l: Location) {
  return `https://maps.google.com/maps?q=${l.lat},${l.lng}&z=16&output=embed`;
}

export function telHref(e164: string) {
  return `tel:${e164}`;
}

export const fullAddress = `${company.address.line1}, ${company.address.locality}, ${company.address.district}, ${company.address.state} 680301`;

/**
 * Brands named by the business. Their dealership / authorised status is NOT yet confirmed,
 * so the site only says these are brands "we supply and install", never "authorised dealer".
 * Spellings follow each manufacturer's own branding; confirm the ones marked `confirmSpelling`.
 */
export const brands: { name: string; category: string; confirmSpelling?: boolean }[] = [
  { name: "Kirloskar Solar", category: "Inverters and solar systems" },
  { name: "Waaree", category: "Solar panels", confirmSpelling: true },
  { name: "Vikram Solar", category: "Solar panels", confirmSpelling: true },
  { name: "Exide", category: "Inverter batteries" },
  { name: "Racold", category: "Solar water heaters" },
  { name: "Supreme", category: "Solar products", confirmSpelling: true },
  { name: "Solwatt", category: "Solar products", confirmSpelling: true },
  { name: "Beacon", category: "Solar products", confirmSpelling: true },
  { name: "MV", category: "Solar products", confirmSpelling: true },
];

/** Districts of Kerala, used for the enquiry form and its validation. */
export const keralaDistricts = [
  "Thiruvananthapuram",
  "Kollam",
  "Pathanamthitta",
  "Alappuzha",
  "Kottayam",
  "Idukki",
  "Ernakulam",
  "Thrissur",
  "Palakkad",
  "Malappuram",
  "Kozhikode",
  "Wayanad",
  "Kannur",
  "Kasaragod",
] as const;

export const customerTypes = ["Home", "Shop or office", "Institution", "Industry", "Farm", "Other"] as const;
