export default {
  name: "tour",
  title: "Tour",
  type: "document",
  fields: [
    { name: "name", title: "Tour Name", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "slug", title: "Slug", type: "slug", options: { source: "name" }, validation: (Rule: any) => Rule.required() },
    { name: "tourType", title: "Tour Type", type: "string", options: { list: ["winter", "surf", "kite", "fishing", "dive", "whale"] } },
    { name: "tagline", title: "Tagline", type: "string" },
    { name: "heroImage", title: "Hero Image", type: "image", options: { hotspot: true } },
    { name: "duration", title: "Duration (days)", type: "number" },
    { name: "maxGroupSize", title: "Max Group Size", type: "number" },
    { name: "priceFrom", title: "Price From", type: "number" },
    { name: "description", title: "Description", type: "array", of: [{ type: "block" }] },
    { name: "includes", title: "What's Included", type: "array", of: [{ type: "object", fields: [{ name: "title", type: "string" }, { name: "description", type: "text" }] }] },
    { name: "whoIsFor", title: "Who This Is For", type: "text" },
    { name: "faq", title: "FAQ", type: "array", of: [{ type: "object", fields: [{ name: "question", type: "string" }, { name: "answer", type: "text" }] }] },
    { name: "gallery", title: "Photo Gallery", type: "array", of: [{ type: "image", options: { hotspot: true } }] },
    { name: "isActive", title: "Is Active", type: "boolean", initialValue: true }
  ]
};
