// @vitest-environment jsdom
import { afterEach, describe, expect, test, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import AddGamePage from "../src/pages/AddGamePage";
import { API_URL } from "../src/api";

// Mocked function: lets us check the redirect without a real router
const navigateMock = vi.hoisted(() => vi.fn());
vi.mock("react-router", () => ({ useNavigate: () => navigateMock }));

describe("AddGamePage", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    navigateMock.mockClear();
  });

  test("saves a new game and goes back to the list", async () => {
    // Mocked API call: the test never touches the network
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);

    render(<AddGamePage />);

    fireEvent.change(screen.getByLabelText("Title:"), { target: { value: "Celeste" } });
    fireEvent.change(screen.getByLabelText("Platform:"), { target: { value: "Switch" } });
    fireEvent.change(screen.getByLabelText("Rating:"), { target: { value: "5" } });
    fireEvent.click(screen.getByRole("button", { name: "Add Game" }));

    await waitFor(() => expect(navigateMock).toHaveBeenCalledWith("/games"));

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe(`${API_URL}/games`);
    expect(options.method).toBe("POST");
    expect(JSON.parse(options.body)).toEqual({
      title: "Celeste",
      platform: "Switch",
      status: "want",
      rating: 5,
      coverUrl: null,
      notes: null,
    });
  });
});
