/**
 * Counters shown on the home page.
 * "views" and "videos" are REAL (founder's published work).
 * Update "clients" as the real number grows — never inflate it.
 */
export const STATS = [
  { value: 2.7, decimals: 1, suffix: "M+", key: "views" },
  { value: 50, decimals: 0, suffix: "+", key: "videos" },
  { value: 10, decimals: 0, suffix: "+", key: "clients" }, // TODO: keep honest
  { value: 48, decimals: 0, suffix: "h", key: "response" },
] as const;
