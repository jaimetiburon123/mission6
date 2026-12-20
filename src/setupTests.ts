// Runs before every test file
import "@testing-library/jest-dom/vitest"; // adds toBeInTheDocument, toBeDisabled…
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// Every test must be independent: clean the screen and take out the pretend pieces
afterEach(() => {
  cleanup();
  vi.resetAllMocks();
  vi.unstubAllGlobals();
});
