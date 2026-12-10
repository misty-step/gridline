import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { SpatialStory } from "../lib/stories";

interface StoryPlayerProps {
  stories: SpatialStory[];
  activeStory: SpatialStory;
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
  onAction: (story: SpatialStory) => void;
  onClose: () => void;
}

export function StoryPlayer({
  stories,
  activeStory,
  activeIndex,
  onSelectIndex,
  onAction,
  onClose,
}: StoryPlayerProps) {
  const prevIndex = (activeIndex - 1 + stories.length) % stories.length;
  const nextIndex = (activeIndex + 1) % stories.length;

  return (
    <section
      className="story-card glass-surface"
      aria-label={`Guided story: ${activeStory.title}`}
    >
      <div className="story-card-head">
        <div className="story-card-meta">
          <span className="story-eyebrow mono">{activeStory.eyebrow}</span>
          <span className="story-step-badge mono">
            {activeIndex + 1} / {stories.length}
          </span>
        </div>
        <button
          type="button"
          className="glass-icon-btn glass-icon-btn--sm"
          onClick={onClose}
          aria-label="Close guided story"
          title="Close story (Esc)"
        >
          <X size={14} aria-hidden="true" />
        </button>
      </div>

      <h2 className="story-card-title">{activeStory.title}</h2>
      <p className="story-card-summary">{activeStory.summary}</p>

      <div className="story-card-foot">
        <span className="story-stat-chip mono">{activeStory.statLabel}</span>

        <div className="story-card-actions">
          <button
            type="button"
            className="story-cta-btn"
            onClick={() => onAction(activeStory)}
          >
            <span>{activeStory.ctaLabel}</span>
            <ArrowRight size={13} aria-hidden="true" />
          </button>

          <div className="story-nav-group" role="group" aria-label="Story navigation">
            <button
              type="button"
              className="glass-icon-btn glass-icon-btn--sm"
              onClick={() => onSelectIndex(prevIndex)}
              aria-label="Previous story"
              title="Previous story"
            >
              <ChevronLeft size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="glass-icon-btn glass-icon-btn--sm"
              onClick={() => onSelectIndex(nextIndex)}
              aria-label="Next story"
              title="Next story"
            >
              <ChevronRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="story-progress-dots" role="tablist" aria-label="Jump to story chapter">
        {stories.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            aria-label={`Story ${idx + 1}: ${s.title}`}
            className={`story-dot${idx === activeIndex ? " story-dot--active" : ""}`}
            onClick={() => onSelectIndex(idx)}
          />
        ))}
      </div>
    </section>
  );
}
