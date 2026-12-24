
import { defineType, defineField } from "sanity";

export const itinerary = defineType({
  name: "itinerary",
  title: "Itinerary",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Itinerary Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "package",
      title: "Travel Package",
      type: "reference",
      to: [{ type: "travelPackage" }],
    }),

    defineField({
      name: "day",
      title: "Day Number",
      type: "number",
    }),

    defineField({
      name: "activities",
      title: "Activities",
      type: "array",
      of: [{ type: "string" }],
    }),
  ],
});
