import Reveal from './Reveal.jsx';
import { useRotatedImage } from './useRotatedImage.js';

/**
 * PhotoCollage — 12-column editorial gallery respecting original image orientations.
 *
 * Rules:
 *  - Never crops: object-fit: contain, height: auto, natural aspect ratios.
 *  - Portrait imagery: 3–5 columns.
 *  - Landscape imagery: 7–12 columns.
 *  - Square imagery: 4–6 columns.
 *  - Captions sit below the image without obscuring visual content.
 *
 * Props:
 *  caption     kicker / caption label
 *  images      [{ src, alt, caption?, span?, columns?, rotate? }]
 *  bleed       boolean
 */
function CollageFigure({ img, index }) {
  const { src: safeSrc, pendingRotation } = useRotatedImage(img.src, img.rotate || 0);

  // Compute column span on 12-column grid
  let colSpan = 'span 4'; // Default to 4 columns (fits 3 items per row)
  if (typeof img.columns === 'number') {
    colSpan = `span ${img.columns}`;
  } else if (img.span === 'wide' || img.span === 'hero') {
    colSpan = 'span 12';
  } else if (img.span === 'landscape') {
    colSpan = 'span 8';
  } else if (img.span === 'half' || img.span === 'square') {
    colSpan = 'span 6';
  } else if (img.span === 'portrait') {
    colSpan = 'span 4';
  } else if (img.span === 'third') {
    colSpan = 'span 4';
  } else if (img.span === 'quarter') {
    colSpan = 'span 3';
  }

  return (
    <figure
      className="cs-gallery-item"
      style={{
        gridColumn: colSpan,
      }}
    >
      <div className="cs-gallery-item__media">
        <img
          src={safeSrc}
          alt={img.alt || `Visual asset ${index + 1}`}
          loading="lazy"
          className="project-image"
          style={{
            display: 'block',
            width: '100%',
            height: 'auto',
            objectFit: 'contain',
            objectPosition: 'center',
            ...(pendingRotation ? { transform: `rotate(${pendingRotation}deg)` } : {}),
          }}
        />
      </div>
      {img.caption && (
        <figcaption className="cs-gallery-item__caption">
          <span>{img.caption}</span>
        </figcaption>
      )}
    </figure>
  );
}

export default function PhotoCollage({
  caption,
  images = [],
  bleed = false,
}) {
  if (!images.length) return null;

  return (
    <Reveal className={`cs-gallery-board${bleed ? ' cs-bleed cs-bleed--padded' : ''}`}>
      <div className="cs-gallery-board__grid">
        {images.map((img, i) => (
          <CollageFigure key={i} img={img} index={i} />
        ))}
      </div>

      {caption && (
        <div className="cs-gallery-board__footer">
          <span className="cs-eyebrow">{caption}</span>
        </div>
      )}
    </Reveal>
  );
}
