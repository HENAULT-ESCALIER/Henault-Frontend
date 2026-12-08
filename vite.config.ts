// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { config as loadDotEnv } from "dotenv";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

loadDotEnv();

export default defineConfig({
  // Vercel is the preproduction target. For the OVHcloud production server,
  // build with NITRO_PRESET=node-server (see README).
  nitro: { preset: process.env.NITRO_PRESET || "vercel" },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
