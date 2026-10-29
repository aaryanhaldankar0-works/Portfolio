import Reveal from './Reveal.jsx';
import Media from './Media.jsx';

/**
 * SketchGallery — Reusable, data-driven transportation-design form exploration gallery.
 *
 * Supports two modes:
 *  1. Structured Form Exploration mode (`groups` prop):
 *     Renders an asymmetric 12-column editorial composition with a section heading,
 *     supporting line, and hierarchical sketch groups (single sketches or multi-sketch
 *     study clusters) with concise annotations.
 *     Automatically filters out any entries without a valid `src` so empty placeholders
 *     never appear on the published page, while allowing future sketches to be added
 *     by simply appending to `groups` or a group's `sketches` array.
 *
 *  2. Legacy flat mode (`items` prop without `groups`):
 *     Renders a flat list of media items.
 */
export default function SketchGallery({
  heading = 'FORM EXPLORATION',
  subtitle = 'Developing compact proportions and a familiar shared-mobility identity.',
  groups,
  items = [],
  layout = 'mosaic',
  bleed = false,
}) {
  if (Array.isArray(groups) && groups.length > 0) {
    // Filter out any group that has no valid image source (never render empty placeholders)
    const validGroups = groups
      .map((group) => {
        if (Array.isArray(group.sketches)) {
          const validSketches = group.sketches.filter((s) => Boolean(s && s.src));
          if (validSketches.length === 0) return null;
          return { ...group, sketches: validSketches };
        }
        if (group.src) {
          return group;
        }
        return null;
      })
      .filter(Boolean);

    if (validGroups.length === 0) return null;

    return (
      <div
        className={`cs-form-gallery${bleed ? ' cs-bleed cs-bleed--padded' : ''}`}
        aria-label={heading || 'Form Exploration'}
      >
        {(heading || subtitle) && (
          <Reveal className="cs-form-gallery__header">
            {heading && <h4 className="cs-form-gallery__heading">{heading}</h4>}
            {subtitle && <p className="cs-form-gallery__subtitle">{subtitle}</p>}
          </Reveal>
        )}

        <div className="cs-form-gallery__grid">
          {validGroups.map((group, idx) => {
            const span = group.span || 6;
            const tier = group.tier || 'supporting';
            const isCluster = Array.isArray(group.sketches) && group.sketches.length > 0;

            return (
              <Reveal
                key={group.id || `${group.annotation}-${idx}`}
                className={`cs-form-gallery__group cs-form-gallery__group--${tier}`}
                delay={(idx % 4) * 70}
                style={{ gridColumn: `span ${span}` }}
              >
                {group.annotation && (
                  <span className="cs-form-gallery__annotation">{group.annotation}</span>
                )}

                {isCluster ? (
                  <div
                    className={`cs-form-gallery__cluster cs-form-gallery__cluster--${tier}`}
                    style={{
                      gridTemplateColumns: group.sketches
                        .map((s) => `${s.weight || 1}fr`)
                        .join(' '),
                    }}
                  >
                    {group.sketches.map((sketch, sIdx) => (
                      <figure
                        key={sketch.id || `${sketch.src}-${sIdx}`}
                        className="cs-form-gallery__figure"
                      >
                        <img
                          src={sketch.src}
                          alt={sketch.alt || group.annotation || 'Form exploration sketch'}
                          loading="lazy"
                          className="project-image cs-form-gallery__img"
                        />
                      </figure>
                    ))}
                  </div>
                ) : (
                  <figure className="cs-form-gallery__figure">
                    <img
                      src={group.src}
                      alt={group.alt || group.annotation || 'Form exploration sketch'}
                      loading="lazy"
                      className="project-image cs-form-gallery__img"
                    />
                  </figure>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    );
  }

  // Fallback for flat `items` array
  const validItems = items.filter((media) => Boolean(media && media.src));
  if (validItems.length === 0) return null;

  return (
    <div className={`cs-gallery cs-gallery--${layout}${bleed ? ' cs-bleed cs-bleed--padded' : ''}`}>
      {validItems.map((media, i) => (
        <Reveal key={i} className="cs-gallery__item" delay={(i % 4) * 90}>
          <Media media={{ kind: 'sketch', ...media }} />
        </Reveal>
      ))}
    </div>
  );
}
