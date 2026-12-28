import { expect, test } from "vitest";
import { API_URL } from "../src/api";
import { getGamesUrl } from "../src/utils/getGamesUrl";

test("returns the url without a query for 'all'", () => {
  expect(getGamesUrl("all")).toBe(`${API_URL}/games`);
});