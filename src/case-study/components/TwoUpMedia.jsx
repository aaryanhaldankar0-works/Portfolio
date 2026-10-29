import Reveal from './Reveal.jsx';
import Media from './Media.jsx';

/**
 * TwoUpMedia — Two uncropped visual assets on the 12-column editorial grid.
 *
 * Supports flexible column distribution (e.g. 6-6, 4-8, 7-5) so portrait,
 * square, and landscape imagery retain their natural orientation and aspect ratio.
 */
export default function TwoUpMedia({
  left,
  right,
  eyebrow,
  caption,
  leftSpan = 6,
  rightSpan = 6,
  bleed = false,
}) {
  if (!left && !right) return null;

  const lSpan = left?.columns || leftSpan;
  const rSpan = right?.columns || rightSpan;

  return (
    <Reveal className={`cs-twoup${bleed ? ' cs-bleed cs-bleed--padded' : ''}`}>
      {eyebrow && (
        <div className="cs-twoup__header">
          <span className="cs-eyebrow">{eyebrow}</span>
        </div>
      )}
      <div className="cs-twoup__grid">
        {left && (
          <div
            className="cs-twoup__col"
            style={{
              gridColumn: `span ${lSpan}`,
            }}
          >
            {left.label && <span className="cs-twoup__label">{left.label}</span>}
            <Media media={left.media || left} />
            {left.caption && !left.media?.caption && (
              <p className="cs-twoup__subcaption">{left.caption}</p>
            )}
          </div>
        )}
        {right && (
          <div
            className="cs-twoup__col"
            style={{
              gridColumn: `span ${rSpan}`,
            }}
          >
            {right.label && <span className="cs-twoup__label">{right.label}</span>}
            <Media media={right.media || right} />
            {right.caption && !right.media?.caption && (
              <p className="cs-twoup__subcaption">{right.caption}</p>
            )}
          </div>
        )}
      </div>
      {caption && <p className="cs-twoup__caption">{caption}</p>}
    </Reveal>
  );
}
