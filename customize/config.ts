import type { AppConfig } from "../src/app/types";

export const config = {
  localStoragePrefix: "2026-top-ops",
  title: "2026 Top OPs Sorter",
  description: "Party rank sorter for the 2026 top anime openings.",
  tags: ["2026 Top OPs"],
  googleSheets: {
    clientId: "432106992955-iki8od1lqnggqd5gc7oudsmgano2t363.apps.googleusercontent.com",
    appId: "432106992955",
    rankColumnHeader: "Rank",
    scoreColumnHeader: "Score (optional)",
  },
} satisfies AppConfig;
