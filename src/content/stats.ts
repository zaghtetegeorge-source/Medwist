export interface Stat {
  value: string;
  labelKey: "stat1Label" | "stat2Label" | "stat3Label" | "stat4Label";
}

export const homeStats: Stat[] = [
  { value: "5,000+", labelKey: "stat1Label" },
  { value: "60+", labelKey: "stat2Label" },
  { value: "12+", labelKey: "stat3Label" },
  { value: "95%", labelKey: "stat4Label" },
];
