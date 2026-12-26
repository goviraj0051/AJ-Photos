export type ServiceIconName =
  | "heart"
  | "film"
  | "sparkles"
  | "wand"
  | "sliders"
  | "album";

export interface Service {
  id: string;
  title: string;
  category: "Photography" | "Post-production";
  description: string;
  icon: ServiceIconName;
  tags: string[];
  featured?: boolean;
}

export const services: Service[] = [
  {
    id: "wedding-photography",
    title: "Wedding Photography",
    category: "Photography",
    description:
      "An attentive, story-led record of the rituals, people, details, and fleeting moments that make your day yours.",
    icon: "heart",
    tags: ["Ceremony", "Portraits", "Full-day stories"],
    featured: true,
  },
  {
    id: "candid-cinematic",
    title: "Candid & Cinematic Capture",
    category: "Photography",
    description:
      "Unscripted emotion and considered frames, captured with a cinematic eye from the first arrival to the last dance.",
    icon: "film",
    tags: ["Candid moments", "Cinematic frames"],
  },
  {
    id: "event-coverage",
    title: "All-Event Coverage",
    category: "Photography",
    description:
      "Thoughtful coverage for engagements, receptions, birthdays, puberty and coming-of-age celebrations, baby showers, and corporate events.",
    icon: "sparkles",
    tags: ["Cultural", "Family", "Corporate"],
  },
  {
    id: "photo-retouching",
    title: "High-End Photo Editing",
    category: "Post-production",
    description:
      "Careful retouching that refines portraits and details while keeping the people and feeling in each image natural.",
    icon: "wand",
    tags: ["Portrait retouching", "Detail cleanup"],
  },
  {
    id: "color-grading",
    title: "Color Grading",
    category: "Post-production",
    description:
      "A cohesive, considered color treatment that brings consistency and atmosphere to a set of images.",
    icon: "sliders",
    tags: ["Consistent palette", "Custom finish"],
  },
  {
    id: "album-design",
    title: "Album Design",
    category: "Post-production",
    description:
      "A thoughtfully paced album layout that gives the story room to unfold, from quiet details to the defining moments.",
    icon: "album",
    tags: ["Story-led layout", "Print-ready files"],
  },
];
