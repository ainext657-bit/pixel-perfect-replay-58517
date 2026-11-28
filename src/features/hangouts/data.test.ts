import { describe, it, expect } from "vitest";
import { filterPeople, people, rooms } from "./data";
describe("Discovery filters", () => {
  it("only returns online people for the online filter", () => {
    expect(filterPeople("", "Online now", "All interests").map((p) => p.id)).toEqual([
      "luna",
      "kai",
      "nova",
      "sage",
      "jay",
    ]);
  });
  it("returns people matching the selected interest", () => {
    expect(filterPeople("", "For you", "Anime").map((p) => p.id)).toEqual(["luna", "elio"]);
  });
  it("filters roleplay profiles", () => {
    expect(filterPeople("", "Roleplay", "All interests").map((p) => p.id)).toEqual([
      "luna",
      "nova",
      "elio",
    ]);
  });
  it("filters friendship interests", () => {
    expect(filterPeople("", "Friendship", "All interests").map((p) => p.id)).toEqual([
      "nova",
      "sage",
      "jay",
    ]);
  });
  it("searches names without case sensitivity", () => {
    expect(filterPeople("LUNA", "For you", "All interests").map((p) => p.id)).toEqual(["luna"]);
  });
  it("includes the four requested public room categories", () => {
    expect(rooms.map((r) => r.id)).toEqual(["lounge", "rooftop", "cafe", "late-night"]);
  });
  it("only exposes voluntarily supplied Discord contacts", () => {
    expect(people.filter((p) => p.discord).map((p) => p.id)).toEqual(["luna"]);
  });
});
