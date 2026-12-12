import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Use the repo name as base when building on GitHub Actions for Pages.
  // For local dev/builds, keep "/".
  base: process.env.GITHUB_ACTIONS ? "/intrudaction-site/" : "/",
  plugins: [react(), tailwindcss()],
});
