import { describe, expect, it } from "vitest";
import { tours } from "../../lib/content/tours";

describe("source-derived tours", () => {
  it("keeps the six canonical tour slugs", () => {
    expect(tours.map((tour) => tour.slug)).toEqual([
      "winter-tour",
      "surf-expedition",
      "kite-expedition",
      "sportfishing",
      "dive-expedition",
      "whale-watching"
    ]);
  });
});
