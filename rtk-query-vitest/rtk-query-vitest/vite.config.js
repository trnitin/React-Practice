/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vitest reads this same Vite config — no separate Babel/transform setup needed.
// That's the main win over Jest for a Vite project.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  test: {
    environment: "jsdom", // fake browser DOM (needs the `jsdom` package)
    globals: true, // describe/test/expect/vi available without importing
    setupFiles: ["./src/test/setupTests.js"],
  },
});
