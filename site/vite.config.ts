import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

/** GitHub project pages: https://balajik-cmyk.github.io/dev-inspector/ */
const base =
  process.env.GITHUB_PAGES === "true" ? "/dev-inspector/" : "/";

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    port: 5174,
  },
});
