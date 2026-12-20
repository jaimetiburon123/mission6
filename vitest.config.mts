import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// Next.js doesn't use Vite, so the tests have their own configuration
export default defineConfig({
  plugins: [react()],
  // "@/..." means the src folder, the same as in the app
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: {
    environment: "jsdom", // a pretend browser, for the components
    setupFiles: "./src/setupTests.ts",
  },
});
