
import { createClient } from "next-sanity";

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: "2025-01-01",
  useCdn: true,
});

// Fetch all destinations and their cheapest package price
export const destinationQuery = `
  *[_type == "destination"] {
    _id,
    name,
    country,
    description,
    "image": image.asset->url,
    "price": *[_type == "travelPackage" && references(^._id)]
      | order(price asc)[0].price
  }
`;

// Fetch all published travel packages
export const packageQuery = `
  *[_type == "travelPackage"] {
    _id,
    title,
    price,
    duration,
    description,
    "image": image.asset->url,
    "destination": destination->name
  }
`;
