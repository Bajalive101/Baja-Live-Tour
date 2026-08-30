export default {
  name: "author",
  title: "Author",
  type: "document",
  fields: [
    { name: "name", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "image", type: "image", options: { hotspot: true } },
    { name: "bio", type: "array", of: [{ type: "block" }] }
  ]
};
