export interface Testimonial {
  id: string;
  eventType: string;
  quote: string;
  attribution: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "wedding",
    eventType: "Wedding photography",
    quote:
      "Add an approved client review about the moments, people, and feeling of a wedding day.",
    attribution: "Wedding client",
  },
  {
    id: "celebration",
    eventType: "Event coverage",
    quote:
      "Add a real note about how the event was captured and the final photographs were received.",
    attribution: "Event client",
  },
  {
    id: "editing",
    eventType: "Photo editing",
    quote:
      "Add approved feedback about the retouching, color grade, or finished album.",
    attribution: "Editing client",
  },
];
