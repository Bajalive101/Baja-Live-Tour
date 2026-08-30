export default {
  name: "post",
  title: "Blog Post",
  type: "document",
  fields: [
    { name: "title", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "slug", type: "slug", options: { source: "title" } },
    { name: "excerpt", type: "text" },
    { name: "featuredImage", type: "image" },
    { name: "author", type: "reference", to: [{ type: "author" }] },
    { name: "categories", type: "array", of: [{ type: "string" }] },
    { name: "publishedAt", type: "datetime" },
    { name: "body", type: "array", of: [{ type: "block" }] }
  ]
};
