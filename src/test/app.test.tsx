import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { readJournals, removeJournal } from "@/data/localJournals";

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal("scrollTo", vi.fn());
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function visit(path: string) {
  window.history.replaceState({}, "", path);
  return render(<App />);
}

describe("Wanderlogue routes", () => {
  it("renders a destination from a direct link", async () => {
    visit("/destinations/7");
    expect(await screen.findByRole("heading", { name: "Petra" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /The Ancient City of Petra/ })).toHaveAttribute("href", "/journal/7");
  });

  it("sends a visitor without a profile to the profile page", async () => {
    visit("/dashboard/journals");
    expect(await screen.findByRole("link", { name: "Create a profile" })).toHaveAttribute("href", "/register");
    expect(window.location.pathname).toBe("/login");
  });

  it("keeps journal drafts in the browser across reloads", async () => {
    const app = visit("/register");
    fireEvent.change(await screen.findByLabelText("Display name"), { target: { value: "Traveler" } });
    fireEvent.change(screen.getByLabelText("Username"), { target: { value: "traveler" } });
    fireEvent.click(screen.getByRole("button", { name: "Create profile" }));
    fireEvent.click(await screen.findByRole("link", { name: "New Journal Entry" }));
    fireEvent.change(await screen.findByLabelText("Journal title"), { target: { value: "My trip" } });
    fireEvent.change(screen.getByLabelText("Destination"), { target: { value: "Kyoto" } });
    fireEvent.click(screen.getByRole("button", { name: "Create Journal" }));
    const story = await screen.findByPlaceholderText(/Write your story/);
    fireEvent.change(story, { target: { value: "A walk by the river" } });
    fireEvent.click(screen.getByRole("button", { name: "Save Draft" }));
    const path = window.location.pathname;
    app.unmount();
    visit(path);
    expect(await screen.findByDisplayValue("A walk by the river")).toBeInTheDocument();
    const drafts = readJournals();
    expect(drafts).toHaveLength(1);
    removeJournal(drafts[0].id);
    expect(readJournals()).toEqual([]);
  });

  it("saves and removes bookmarks from a destination card", async () => {
    visit("/destinations/7");
    const button = await screen.findByRole("button", { name: "Save journal" });
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(window.location.pathname).toBe("/destinations/7");
  });

  it("offers a way home for unknown routes", () => {
    visit("/no-such-page");
    expect(screen.getByRole("link", { name: "Back to Wanderlogue" })).toHaveAttribute("href", "/");
  });
});
