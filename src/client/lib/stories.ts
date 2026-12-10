import type { AnalyticalLens, BasemapMode, FilterState, MapBoundsTuple } from "./types";
import { US_CONTIGUOUS_BOUNDS } from "./constants";

export interface SpatialStory {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  statLabel: string;
  lens: AnalyticalLens;
  basemap: BasemapMode;
  camera: {
    center?: [number, number];
    bounds?: MapBoundsTuple;
    zoom?: number;
    pitch?: number;
  };
  filtersPatch?: Partial<FilterState>;
  focusFacilityId?: string;
  ctaLabel: string;
  ctaKind: "dossier" | "site" | "live" | "explore";
}

export const SPATIAL_STORIES: SpatialStory[] = [
  {
    id: "data-center-alley",
    eyebrow: "Chapter 1 · Hyperscale core",
    title: "Data Center Alley",
    summary:
      "Over 300 mapped campuses cluster across Loudoun and Prince William Counties, anchoring the largest interconnection density in North America.",
    statLabel: "500+ MW operational corridor",
    lens: "capacity",
    basemap: "vector",
    camera: {
      center: [-77.5, 38.94],
      zoom: 10.0,
      pitch: 0,
    },
    focusFacilityId: "equinix-ashburn",
    ctaLabel: "Open Equinix Ashburn",
    ctaKind: "dossier",
  },
  {
    id: "hyperion-frontier",
    eyebrow: "Chapter 2 · Gigawatt buildouts",
    title: "Hyperion in rural Louisiana",
    summary:
      "Next-generation AI complexes propose 2–5 GW at a single site. Undercurrent separates verified permits from reported targets so multi-gigawatt press figures never inflate live grid totals.",
    statLabel: "+5.0 GW reported scale",
    lens: "capacity",
    basemap: "satellite",
    camera: {
      center: [-91.63233, 32.47715],
      zoom: 13.8,
      pitch: 34,
    },
    focusFacilityId: "meta-richland-parish-hyperion",
    ctaLabel: "Open Hyperion dossier",
    ctaKind: "dossier",
  },
  {
    id: "water-blindspot",
    eyebrow: "Chapter 3 · Hydrologic gap",
    title: "The water blindspot",
    summary:
      "Nearly 99% of US campuses withhold peak water withdrawals from public registries. Dashed red rings mark facilities operating in stressed basins with no disclosed MGD figure.",
    statLabel: "2,253 campuses undisclosed",
    lens: "water",
    basemap: "vector",
    camera: {
      bounds: US_CONTIGUOUS_BOUNDS,
      zoom: 4.4,
      pitch: 0,
    },
    filtersPatch: {
      undisclosedWaterOnly: true,
    },
    ctaLabel: "Browse undisclosed sites",
    ctaKind: "explore",
  },
  {
    id: "grid-pressure",
    eyebrow: "Chapter 4 · Real-time grid",
    title: "Nine grids under pressure",
    summary:
      "Switch to the Grid lens to cross-reference campus interconnection queues against hourly EIA balancing-authority load, net generation, and clean fuel shares.",
    statLabel: "9 live US ISO/RTOs",
    lens: "grid",
    basemap: "vector",
    camera: {
      bounds: US_CONTIGUOUS_BOUNDS,
      zoom: 4.3,
      pitch: 0,
    },
    ctaLabel: "Open live 9-ISO view",
    ctaKind: "live",
  },
  {
    id: "contested-permits",
    eyebrow: "Chapter 5 · Local scrutiny",
    title: "Contested permits & moratoriums",
    summary:
      "Zoning appeals, transmission cost-allocation fights, and municipal moratoria have slowed billions in proposed load across Virginia, New Mexico, and the Midwest.",
    statLabel: "Active dockets & delays",
    lens: "capacity",
    basemap: "vector",
    camera: {
      bounds: US_CONTIGUOUS_BOUNDS,
      zoom: 4.5,
      pitch: 0,
    },
    filtersPatch: {
      contestedOnly: true,
    },
    focusFacilityId: "prince-william-digital-gateway",
    ctaLabel: "Open Digital Gateway",
    ctaKind: "dossier",
  },
];
