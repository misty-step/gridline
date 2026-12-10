import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Compass,
  Layers,
  ListFilter,
  Monitor,
  Moon,
  Radio,
  RotateCcw,
  Search,
  Sun,
  X,
} from "lucide-react";
import type { FacilityIndexItem } from "@shared/types";
import { BASEMAP_OPTIONS, CORRIDOR_PRESETS } from "../lib/constants";
import { matchesSearchQuery } from "../lib/filters";
import { formatGwOrMw, formatNumber } from "../lib/format";
import type { SpatialStory } from "../lib/stories";
import type {
  BasemapMode,
  CorridorPreset,
  FilterState,
  ThemeMode,
  ZoomTier,
} from "../lib/types";

interface TopBarProps {
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  filters: FilterState;
  facilities: FacilityIndexItem[];
  onSearchChange: (q: string) => void;
  onSelectFacility: (facility: FacilityIndexItem) => void;
  railOpen: boolean;
  onToggleRail: () => void;
  visibleCount: number;
  loading: boolean;
  basemap: BasemapMode;
  previousBasemap: BasemapMode | null;
  onBasemapChange: (basemap: BasemapMode) => void;
  onRestoreBasemap: () => void;
  zoomTierLabel: string;
  zoom: number;
  zoomTier?: ZoomTier;
  coordLabel: string;
  activeCorridorId: string | null;
  onSelectCorridor: (preset: CorridorPreset) => void;
  onResetOverview: () => void;
  stories: SpatialStory[];
  activeStoryId: string | null;
  onSelectStory: (storyId: string) => void;
  theme: ThemeMode;
  onCycleTheme: () => void;
  onOpenPulse: () => void;
  pulseCount: number | null;
  pulseStatus: "live" | "stale" | "degraded" | null;
}

function renderThemeIcon(theme: ThemeMode) {
  if (theme === "light") return <Sun size={15} aria-hidden="true" />;
  if (theme === "dark") return <Moon size={15} aria-hidden="true" />;
  return <Monitor size={15} aria-hidden="true" />;
}

function getThemeLabel(theme: ThemeMode): string {
  if (theme === "light") return "Light";
  if (theme === "dark") return "Dark";
  return "Auto";
}

function getBasemapLabel(basemap: BasemapMode): string {
  return BASEMAP_OPTIONS.find((b) => b.id === basemap)?.label ?? "Map";
}

export function TopBar({
  searchInputRef,
  filters,
  facilities,
  onSearchChange,
  onSelectFacility,
  railOpen,
  onToggleRail,
  visibleCount,
  loading,
  basemap,
  previousBasemap,
  onBasemapChange,
  onRestoreBasemap,
  zoomTierLabel,
  zoom,
  coordLabel,
  activeCorridorId,
  onSelectCorridor,
  onResetOverview,
  stories,
  activeStoryId,
  onSelectStory,
  theme,
  onCycleTheme,
  onOpenPulse,
  pulseCount,
  pulseStatus,
}: TopBarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeSuggestionIdx, setActiveSuggestionIdx] = useState(-1);
  const [storiesOpen, setStoriesOpen] = useState(false);
  const [mapMenuOpen, setMapMenuOpen] = useState(false);

  const searchWrapRef = useRef<HTMLDivElement>(null);
  const storiesWrapRef = useRef<HTMLDivElement>(null);
  const storiesBtnRef = useRef<HTMLButtonElement>(null);
  const mapWrapRef = useRef<HTMLDivElement>(null);
  const mapBtnRef = useRef<HTMLButtonElement>(null);

  const trimmedQuery = filters.q.trim();

  const matchingFacilities = useMemo(() => {
    if (!trimmedQuery) return [];
    const hits = facilities.filter((f) => matchesSearchQuery(f, trimmedQuery));
    hits.sort((a, b) => {
      const aName = a.name.toLowerCase().includes(trimmedQuery.toLowerCase()) ? 1 : 0;
      const bName = b.name.toLowerCase().includes(trimmedQuery.toLowerCase()) ? 1 : 0;
      if (bName !== aName) return bName - aName;
      const amw = a.totalPlannedMw ?? a.operationalMw ?? -1;
      const bmw = b.totalPlannedMw ?? b.operationalMw ?? -1;
      return bmw - amw;
    });
    return hits;
  }, [facilities, trimmedQuery]);

  const topFacilitySuggestions = useMemo(
    () => matchingFacilities.slice(0, 6),
    [matchingFacilities],
  );

  const matchingCorridors = useMemo(() => {
    if (!trimmedQuery) return [];
    const q = trimmedQuery.toLowerCase();
    return CORRIDOR_PRESETS.filter((c) => c.label.toLowerCase().includes(q)).slice(0, 3);
  }, [trimmedQuery]);

  const totalSuggestions = topFacilitySuggestions.length + matchingCorridors.length;

  useEffect(() => {
    setActiveSuggestionIdx(-1);
  }, [trimmedQuery]);

  useEffect(() => {
    if (!searchOpen && !storiesOpen && !mapMenuOpen) return;

    function handleOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (searchOpen && searchWrapRef.current && !searchWrapRef.current.contains(target)) {
        setSearchOpen(false);
      }
      if (storiesOpen && storiesWrapRef.current && !storiesWrapRef.current.contains(target)) {
        setStoriesOpen(false);
      }
      if (mapMenuOpen && mapWrapRef.current && !mapWrapRef.current.contains(target)) {
        setMapMenuOpen(false);
      }
    }

    function handleEsc(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (searchOpen) {
        e.preventDefault();
        e.stopPropagation();
        setSearchOpen(false);
      } else if (storiesOpen) {
        e.preventDefault();
        e.stopPropagation();
        setStoriesOpen(false);
        storiesBtnRef.current?.focus();
      } else if (mapMenuOpen) {
        e.preventDefault();
        e.stopPropagation();
        setMapMenuOpen(false);
        mapBtnRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc, { capture: true });
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc, { capture: true });
    };
  }, [searchOpen, storiesOpen, mapMenuOpen]);

  function commitSuggestion(idx: number) {
    if (idx < topFacilitySuggestions.length) {
      const target = topFacilitySuggestions[idx];
      if (target) {
        onSelectFacility(target);
        setSearchOpen(false);
      }
      return;
    }
    const corr = matchingCorridors[idx - topFacilitySuggestions.length];
    if (corr) {
      onSelectCorridor(corr);
      setSearchOpen(false);
    }
  }

  return (
    <header className="floating-top-chrome" role="banner">
      {/* Island 1: Top-Left Command Capsule */}
      <div className="command-capsule-wrap" ref={searchWrapRef}>
        <div className="command-capsule glass-capsule">
          <button
            type="button"
            className="brand-btn"
            onClick={onResetOverview}
            title="Reset to US overview"
            aria-label="Undercurrent — return to US overview"
          >
            <svg
              className="brand-glyph"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 9C5 4 8 4 12 9s7 5 10 0" stroke="var(--power)" />
              <path d="M2 15c3 5 6 5 10 0s7-5 10 0" stroke="var(--water)" />
            </svg>
            <span className="brand-name">Undercurrent</span>
          </button>

          <span className="capsule-divider" aria-hidden="true" />

          <div className="omnibox">
            <Search size={14} className="omnibox-icon" aria-hidden="true" />
            <input
              ref={searchInputRef}
              type="search"
              className="omnibox-input"
              value={filters.q}
              onFocus={() => setSearchOpen(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setSearchOpen(true);
              }}
              onKeyDown={(e) => {
                if (!searchOpen || totalSuggestions === 0) return;
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setActiveSuggestionIdx((prev) =>
                    prev + 1 >= totalSuggestions ? 0 : prev + 1,
                  );
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setActiveSuggestionIdx((prev) =>
                    prev <= 0 ? totalSuggestions - 1 : prev - 1,
                  );
                } else if (e.key === "Enter" && activeSuggestionIdx >= 0) {
                  e.preventDefault();
                  commitSuggestion(activeSuggestionIdx);
                }
              }}
              placeholder="Search campuses, cities, states, utilities…"
              aria-label="Search campuses, states, operators, tenants, utilities, or registry tags"
            />
            {filters.q ? (
              <button
                type="button"
                className="omnibox-clear"
                onClick={() => {
                  onSearchChange("");
                  searchInputRef.current?.focus();
                }}
                aria-label="Clear search"
                title="Clear search"
              >
                <X size={13} aria-hidden="true" />
              </button>
            ) : (
              <kbd className="omnibox-kbd mono" aria-hidden="true">
                /
              </kbd>
            )}
          </div>

          <button
            type="button"
            className={`explore-toggle-btn${railOpen ? " explore-toggle-btn--active" : ""}`}
            onClick={onToggleRail}
            aria-expanded={railOpen}
            aria-label="Toggle facility directory and filters"
            title={railOpen ? "Hide Explore directory" : "Explore campuses and filters"}
          >
            <ListFilter size={14} aria-hidden="true" />
            <span className="explore-toggle-label">Explore</span>
            {!loading && (
              <span className="explore-count-pill mono">
                {formatNumber(visibleCount)}
              </span>
            )}
          </button>
        </div>

        {/* Instant Command Search Suggestions Popover */}
        {searchOpen && trimmedQuery.length > 0 && (
          <div
            className="search-popover glass-surface"
            role="listbox"
            aria-label="Search suggestions"
          >
            {totalSuggestions === 0 ? (
              <div className="search-popover-empty">
                No campuses or corridors match &ldquo;{trimmedQuery}&rdquo;
              </div>
            ) : (
              <>
                {topFacilitySuggestions.map((fac, idx) => {
                  const mw = fac.totalPlannedMw ?? fac.operationalMw;
                  return (
                    <button
                      key={fac.id}
                      type="button"
                      role="option"
                      aria-selected={activeSuggestionIdx === idx}
                      className={`search-suggestion-row${
                        activeSuggestionIdx === idx
                          ? " search-suggestion-row--active"
                          : ""
                      }`}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        onSelectFacility(fac);
                        setSearchOpen(false);
                      }}
                    >
                      <span
                        className={`search-status-dot status-dot--${fac.lifecycleStatus}`}
                        aria-hidden="true"
                      />
                      <span className="search-suggestion-main">
                        <span className="search-suggestion-title">{fac.name}</span>
                        <span className="search-suggestion-sub">
                          {fac.city}, {fac.state} · {fac.isoRegion}
                        </span>
                      </span>
                      <span className="search-suggestion-mw mono">
                        {mw !== null ? formatGwOrMw(mw) : "Registry"}
                      </span>
                    </button>
                  );
                })}

                {matchingCorridors.map((corr, cIdx) => {
                  const idx = topFacilitySuggestions.length + cIdx;
                  return (
                    <button
                      key={corr.id}
                      type="button"
                      role="option"
                      aria-selected={activeSuggestionIdx === idx}
                      className={`search-suggestion-row${
                        activeSuggestionIdx === idx
                          ? " search-suggestion-row--active"
                          : ""
                      }`}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        onSelectCorridor(corr);
                        setSearchOpen(false);
                      }}
                    >
                      <Compass size={13} className="search-corridor-icon" aria-hidden="true" />
                      <span className="search-suggestion-main">
                        <span className="search-suggestion-title">{corr.label}</span>
                        <span className="search-suggestion-sub">Corridor jump</span>
                      </span>
                    </button>
                  );
                })}

                {matchingFacilities.length > 0 && !railOpen && (
                  <button
                    type="button"
                    className="search-popover-footer"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setSearchOpen(false);
                      onToggleRail();
                    }}
                  >
                    <span>
                      Show all {formatNumber(matchingFacilities.length)} matching campuses in Explore
                    </span>
                  </button>
                )}
              </>
            )}
          </div>
        )}
      </div>

      {/* Island 2: Top-Right Floating Action Cluster */}
      <div className="top-actions-cluster">
        <button
          type="button"
          className="glass-pill-btn top-action-live"
          onClick={onOpenPulse}
          aria-label="Open live grid dispatch and filings"
          title="Live EIA grid dispatch, Federal Register, SEC filings & PeeringDB"
        >
          <Radio size={14} aria-hidden="true" />
          <span className="top-action-label">Live</span>
          {pulseStatus && (
            <span
              className={`pulse-status-dot pulse-status-dot--${pulseStatus}`}
              aria-hidden="true"
            />
          )}
          {pulseCount !== null && pulseCount > 0 && (
            <span className="glass-count-badge mono">{pulseCount}</span>
          )}
        </button>

        {/* Guided Spatial Stories Popover */}
        <div className="floating-menu-wrap" ref={storiesWrapRef}>
          <button
            ref={storiesBtnRef}
            type="button"
            className={`glass-pill-btn${
              storiesOpen || activeStoryId ? " glass-pill-btn--active" : ""
            }`}
            onClick={() => {
              setMapMenuOpen(false);
              setStoriesOpen((prev) => !prev);
            }}
            aria-expanded={storiesOpen}
            aria-haspopup="menu"
            aria-label="Guided spatial stories"
            title="Guided field notes across US data center trends"
          >
            <BookOpen size={14} aria-hidden="true" />
            <span className="top-action-label">Stories</span>
          </button>

          {storiesOpen && (
            <div
              className="floating-popover stories-popover glass-surface"
              role="menu"
              aria-label="Guided US infrastructure stories"
            >
              <div className="popover-section-label">Field Notes · Guided Views</div>
              {stories.map((story, idx) => (
                <button
                  key={story.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={activeStoryId === story.id}
                  className={`story-menu-item${
                    activeStoryId === story.id ? " story-menu-item--active" : ""
                  }`}
                  onClick={() => {
                    onSelectStory(story.id);
                    setStoriesOpen(false);
                  }}
                >
                  <div className="story-menu-top">
                    <span className="story-menu-num mono">0{idx + 1}</span>
                    <span className="story-menu-title">{story.title}</span>
                  </div>
                  <div className="story-menu-stat mono">{story.statLabel}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Map Basemap + Corridor Jump Popover */}
        <div className="floating-menu-wrap" ref={mapWrapRef}>
          <button
            ref={mapBtnRef}
            type="button"
            className={`glass-pill-btn${mapMenuOpen ? " glass-pill-btn--active" : ""}`}
            onClick={() => {
              setStoriesOpen(false);
              setMapMenuOpen((prev) => !prev);
            }}
            aria-expanded={mapMenuOpen}
            aria-haspopup="dialog"
            aria-label={`Map layers and corridors (${getBasemapLabel(basemap)})`}
            title="Basemap style & quick corridor jumps"
          >
            <Layers size={14} aria-hidden="true" />
            <span className="top-action-label">{getBasemapLabel(basemap)}</span>
          </button>

          {mapMenuOpen && (
            <div
              className="floating-popover map-menu-popover glass-surface"
              role="dialog"
              aria-label="Basemap and corridor jumps"
            >
              <div className="popover-section-label">Basemap imagery</div>
              <div className="map-basemap-segmented" role="group" aria-label="Basemap Style">
                {BASEMAP_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`map-seg-btn${
                      basemap === opt.id ? " map-seg-btn--active" : ""
                    }`}
                    aria-pressed={basemap === opt.id}
                    onClick={() => onBasemapChange(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {previousBasemap && previousBasemap !== basemap && (
                <button
                  type="button"
                  className="map-restore-btn"
                  onClick={onRestoreBasemap}
                >
                  <RotateCcw size={12} aria-hidden="true" />
                  <span>Return to {getBasemapLabel(previousBasemap)}</span>
                </button>
              )}

              <div className="popover-divider" />
              <div className="popover-section-label">Jump to corridor</div>
              <div className="corridor-grid">
                {CORRIDOR_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    className={`corridor-chip${
                      activeCorridorId === preset.id ? " corridor-chip--active" : ""
                    }`}
                    onClick={() => {
                      onSelectCorridor(preset);
                      setMapMenuOpen(false);
                    }}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="map-menu-hud-foot mono">
                <span>
                  {zoomTierLabel} · z {zoom.toFixed(1)}
                </span>
                <span>{coordLabel}</span>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          className="glass-icon-btn"
          onClick={onCycleTheme}
          title={`Theme: ${getThemeLabel(theme)} (click to cycle Dark / Light / Auto)`}
          aria-label={`Theme: ${getThemeLabel(theme)}. Click to switch theme`}
        >
          {renderThemeIcon(theme)}
        </button>
      </div>
    </header>
  );
}
