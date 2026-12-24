
import { defineType, defineField } from "sanity";

export const travelPackage = defineType({
  name: "travelPackage",
  title: "Travel Package",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Package Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
    }),

    defineField({
      name: "destination",
      title: "Destination",
      type: "reference",
      to: [{ type: "destination" }],
    }),

    defineField({
      name: "price",
      title: "Price",
      type: "number",
    }),

    defineField({
      name: "duration",
      title: "Duration",
      type: "string",
    }),

    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),

    defineField({
      name: "image",
      title: "Package Image",
      type: "image",
      options: { hotspot: true },
    }),

    defineField({
      name: "itinerary",
      title: "Daily Itinerary",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "day", type: "number", title: "Day" },
            { name: "title", type: "string", title: "Activity Title" },
            { name: "description", type: "text", title: "Description" },
          ],
        },
      ],
    }),
  ],
});

