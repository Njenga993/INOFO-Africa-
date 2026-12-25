import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/", // The site is served from the root of its own domain.
  plugins: [react()],
});
