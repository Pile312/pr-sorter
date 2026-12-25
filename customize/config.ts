import type { AppConfig } from "../src/app/types";

export const config = {
  localStoragePrefix: "swaft-top-50-bangers-2026-v2",
  title: "Swaft Top 50 Bangers 2026",
  description: "Party rank sorter for Swaft's top 50 anime openings of 2026.",
  tags: ["Swaft Top 50 Bangers 2026"],
  googleSheets: {
    clientId: "432106992955-iki8od1lqnggqd5gc7oudsmgano2t363.apps.googleusercontent.com",
    appId: "432106992955",
    rankColumnHeader: "Rank",
    scoreColumnHeader: "Score",
  },
} satisfies AppConfig;
