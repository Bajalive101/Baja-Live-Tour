export const brand = {
  name: "Baja Live Tour",
  digitalHome: "bajalive.net",
  url: "https://bajalive.net",
  phone: "303-994-5994",
  socialHandle: "@bajalive",
  motto: "Guided Overland Adventures",
  oneLine:
    "A guided overland camping expedition through Baja California Sur for 4x4 vehicles, camper vans, and adventure travelers.",
  mission:
    "To make Baja's wild beauty accessible to adventure travelers who want a fully supported, unforgettable overland experience without the stress of planning it alone.",
  voice: ["Adventurous", "Warm", "Confident", "Playful", "Aspirational but attainable"],
  avoid: ["Corporate jargon", "Pushy sales language", "Overly technical copy", "Intimidating or elitist language"],
  callsToAction: ["Book My Adventure", "Reserve your van", "Join the journey"]
} as const;

export const audienceSegments = [
  {
    id: "energetic-explorers",
    label: "Energetic Explorers",
    description: "Surfers and creators in their 20s-30s focused on bold, action-driven storytelling."
  },
  {
    id: "winter-escapists",
    label: "Winter Escapists",
    description: "Snowbirds and retirees seeking warmth, reassurance, and comfort in their own vans."
  },
  {
    id: "connection-seekers",
    label: "Connection Seekers",
    description: "Couples and families looking for trustworthy, memorable bonding moments."
  },
  {
    id: "social-adventurers",
    label: "Social Adventurers",
    description: "Students and groups craving fun, social, value-focused escapes."
  }
] as const;
