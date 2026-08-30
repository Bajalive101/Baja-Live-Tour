import { tours } from "../apps/web/lib/content/tours";

console.log("Seed preview. Configure DATABASE_URL and Drizzle migrations before writing to a real database.");
console.table(tours.map((tour) => ({ slug: tour.slug, name: tour.name, route: tour.route })));
