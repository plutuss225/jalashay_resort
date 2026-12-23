export interface NavDropdownItem {
  label: string;
  description: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  dropdown?: NavDropdownItem[];
}

export const navigationItems: NavItem[] = [
  {
    label: "Stay",
    href: "#hotels",
    dropdown: [
      {
        label: "Jal Kunj",
        description: "Couple Cottage · Base 2 adults · From ₹6,499",
        href: "/jal_kunj",
      },
      {
        label: "Jal Vatika",
        description: "Duplex Cottage · Base 4 adults · From ₹8,500",
        href: "/jal_vatika",
      },
      {
        label: "Jal Niwas",
        description: "Family Cottage · Up to 4 adults · From ₹8,500",
        href: "/jal_niwas",
      },
      {
        label: "Jal Vihar",
        description: "Suite Cottage · Base 2 adults · From ₹9,000",
        href: "/jal_vihar",
      },
    ],
  },
  {
    label: "Dine",
    href: "#dining",
    dropdown: [
      {
        label: "Buffet Dining",
        description: "Seasonal veg & non-veg meals overlooking Panshet",
        href: "#dining",
      },
      {
        label: "Meal Plans",
        description: "Lunch + high tea + dinner: ₹1,500 veg / ₹1,650 non-veg",
        href: "#dining",
      },
      {
        label: "Day Package",
        description: "₹1,800 veg / ₹2,000 non-veg (+ GST) with pool & games",
        href: "#offers",
      },
    ],
  },
  {
    label: "Schedule",
    href: "#experiences",
    dropdown: [
      {
        label: "Daily Schedule",
        description: "Sunrise trek, pool, Mahadev aarti, bonfire & cinema",
        href: "#experiences",
      },
      {
        label: "Lakeside Pool",
        description: "Open daily 8:00 AM – 8:00 PM with three lawns",
        href: "#pools",
      },
      {
        label: "Amenities & Policies",
        description: "Pet policy, check-in/out, connectivity & booking terms",
        href: "#spa",
      },
    ],
  },
  {
    label: "Offers",
    href: "#offers",
  },
  {
    label: "Gallery",
    href: "/gallery",
  },
];

export const footerLinks = {
  sanctuaries: [
    { label: "Jal Kunj (Couple Cottage)", href: "/jal_kunj" },
    { label: "Jal Vatika (Duplex Cottage)", href: "/jal_vatika" },
    { label: "Jal Niwas (Family Cottage)", href: "/jal_niwas" },
    { label: "Jal Vihar (Suite Cottage)", href: "/jal_vihar" },
  ],
  discover: [
    { label: "Lakeside Pool", href: "#pools" },
    { label: "Dining & Meal Plans", href: "#dining" },
    { label: "Amenities & Policies", href: "#spa" },
    { label: "Daily Schedule", href: "#experiences" },
    { label: "Day Package & Policies", href: "#offers" },
    { label: "Photo Gallery", href: "#gallery" },
  ],
};

export const contactInfo = {
  brandName: "JALASHAY",
  tagline: "PANSHET · LAKE-TOUCH RESORT",
  address: "Near Panshet, Pune, Maharashtra 412107",
  travelTime: "~1 hr from Pune · ~3 hrs from Mumbai",
  mapsUrl: "https://maps.google.com/?q=Jalashay+Resort+Panshet+Pune+412107",
  phone: "+91 73788 18818",
  phoneHref: "tel:+917378818818",
  whatsappUrl: "https://wa.me/917378818818?text=Hello%20Jalashay%20Resort%2C%20I%20would%20like%20to%20inquire%20about%20a%20stay.",
  email: "thejalashayresort@gmail.com",
  instagramUrl: "https://www.instagram.com/jalashayresort?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw==",
  facebookUrl: "https://www.facebook.com/profile.php?id=61597298341709",
  hours: "Check-in 2:00 PM · Check-out 11:00 AM",
};
