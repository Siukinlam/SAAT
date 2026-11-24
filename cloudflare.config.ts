import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "73960f67f7fb6b1699927da80cfc11fd",
  worker: defineWorker({
    name: "saattype",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-11-24",
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
