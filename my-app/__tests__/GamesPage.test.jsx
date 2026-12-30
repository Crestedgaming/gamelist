// @vitest-environment jsdom
import {afterEach, describe, expect, test, vi} from "vitest";
import {cleanup, render, screen} from "@testing-library/react";
import {MemoryRouter} from "react-router";
import GamesPage from "../src/pages/GamesPage";

describe("GamesPage", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  test("fetches games and shows them", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [{ id: "1", title: "Zelda", platform: "Switch", status: "want" }],
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<MemoryRouter><GamesPage /></MemoryRouter>);

    expect(await screen.findByText("Zelda")).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  test("shows an error message when the API fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));

    render(<MemoryRouter><GamesPage /></MemoryRouter>);

    expect(await screen.findByText("Failed to fetch games")).toBeTruthy();
    expect(screen.queryByText("No games found.")).toBeNull();
  });
});  