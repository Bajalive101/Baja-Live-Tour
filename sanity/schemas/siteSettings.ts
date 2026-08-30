export default {
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    { name: "siteName", type: "string" },
    { name: "phone", type: "string" },
    { name: "email", type: "string" },
    { name: "socialHandle", type: "string" },
    { name: "seo", type: "object", fields: [{ name: "metaTitle", type: "string" }, { name: "metaDescription", type: "text" }] }
  ]
};
