export type PortfolioCategory =
  | "Weddings"
  | "Receptions"
  | "Events"
  | "Photo Editing";

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  description: string;
  image: string;
  alt: string;
  aspect: "portrait" | "landscape" | "square";
}

const unsplashPhoto = (photoId: string, width = 1500) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=86`;

export const portfolio: PortfolioItem[] = [
  {
    id: "wedding-golden-hour",
    title: "A walk in golden light",
    category: "Weddings",
    description: "Wedding story · Portraits and quiet moments",
    image: unsplashPhoto("photo-1519741497674-611481863552"),
    alt: "A couple framed by the warm light of their wedding day",
    aspect: "portrait",
  },
  {
    id: "wedding-in-between",
    title: "The in-between moment",
    category: "Weddings",
    description: "Wedding story · Candid celebration",
    image: unsplashPhoto("photo-1537633552985-df8429e8048b"),
    alt: "A couple sharing a candid moment during a celebration",
    aspect: "landscape",
  },
  {
    id: "reception-evening",
    title: "An evening of celebration",
    category: "Receptions",
    description: "Reception · Atmosphere and detail",
    image: unsplashPhoto("photo-1519225421980-715cb0215aed"),
    alt: "A warmly lit reception space prepared for a celebration",
    aspect: "portrait",
  },
  {
    id: "event-gathering",
    title: "Together for the occasion",
    category: "Events",
    description: "Event coverage · People and atmosphere",
    image: unsplashPhoto("photo-1511795409834-ef04bbd61622"),
    alt: "Guests gathered together at a special event",
    aspect: "landscape",
  },
  {
    id: "birthday-details",
    title: "A day made brighter",
    category: "Events",
    description: "Celebration · Color and small details",
    image: unsplashPhoto("photo-1464366400600-7168b8af9bc3"),
    alt: "A festive table set for a birthday celebration",
    aspect: "square",
  },
  {
    id: "editing-portrait",
    title: "A considered finish",
    category: "Photo Editing",
    description: "Photo editing · Portrait retouching",
    image: unsplashPhoto("photo-1534528741775-53994a69daeb"),
    alt: "A close portrait with soft natural light",
    aspect: "portrait",
  },
  {
    id: "editing-color",
    title: "Color, held in balance",
    category: "Photo Editing",
    description: "Photo editing · Color grading",
    image: unsplashPhoto("photo-1522673607200-164d1b6ce486"),
    alt: "A couple beneath soft outdoor light",
    aspect: "landscape",
  },
];

export const editingComparison = {
  image: unsplashPhoto("photo-1519741497674-611481863552", 1800),
  alt: "Wedding portrait used to demonstrate a color grading preview",
  originalFilter: "saturate(0.72) contrast(0.92) brightness(1.04)",
  editedFilter: "saturate(1.16) contrast(1.08) brightness(1.02)",
  note:
    "Illustrative color-grade preview using a stock placeholder. Replace with a matched original and edited image before launch.",
} as const;
