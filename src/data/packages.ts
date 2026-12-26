export interface EventPackage {
  id: string;
  name: string;
  summary: string;
  idealFor: string;
  deliverables: string[];
  featured?: boolean;
}

export const eventPackages: EventPackage[] = [
  {
    id: "event-essential",
    name: "Event Essential",
    summary: "A considered record of the moments and people that matter.",
    idealFor: "Engagements, birthdays, showers, and intimate gatherings",
    deliverables: [
      "Coverage planned around your event schedule",
      "Candid moments and key guest portraits",
      "Professionally edited digital gallery",
      "Delivery timing agreed before the event",
    ],
  },
  {
    id: "signature-wedding",
    name: "Signature Wedding",
    summary: "A story-led approach to the energy and emotion of your day.",
    idealFor: "Weddings, receptions, and cultural celebrations",
    deliverables: [
      "Coverage shaped to your wedding-day timeline",
      "Ceremony, portraits, details, and candid frames",
      "Cinematic color-graded image collection",
      "Planning conversation before the celebration",
    ],
    featured: true,
  },
  {
    id: "complete-editing-album",
    name: "Complete Editing & Album",
    summary: "A polished finish and a lasting way to revisit the story.",
    idealFor: "Photo editing, retouching, and album design",
    deliverables: [
      "High-end retouching and detail refinement",
      "Consistent color grading across the collection",
      "Story-led album design",
      "Print-ready final files",
    ],
  },
];
