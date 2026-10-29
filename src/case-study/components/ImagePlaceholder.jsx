import { useRotatedImage } from './useRotatedImage.js';

/**
 * ImagePlaceholder — renders project imagery without cropping or distortion.
 * Follows the core rule:
 *   display: block;
 *   width: 100%;
 *   height: auto;
 *   object-fit: contain;
 *   object-position: center;
 *
 * Never forces fixed aspect ratios or overflow:hidden that crop vehicle extremities,
 * annotations, or dimensions.
 */
const KIND = {
  image: 'Image',
  sketch: 'Sketch',
  render: 'Render',
};

function toAspect(ratio) {
  if (!ratio || ratio === 'auto' || ratio === 'natural') return undefined;
  return String(ratio).replace(/\s*[/:]\s*/, ' / ');
}

export default function ImagePlaceholder({
  label = 'IMAGE',
  ratio = 'auto',
  variant = 'image',
  src,
  alt,
  caption,
  className = '',
  controls = false,
  fit = 'contain',
  bg,
  rotate = 0,
}) {
  const isAutoRatio = !ratio || ratio === 'auto' || ratio === 'natural';
  const aspect = isAutoRatio ? undefined : toAspect(ratio);
  const isVideo = Boolean(src && (src.endsWith('.mp4') || src.endsWith('.webm') || variant === 'video'));
  const { src: safeSrc, pendingRotation } = useRotatedImage(src, isVideo ? 0 : rotate);

  return (
    <figure className={`cs-figure${className ? ` ${className}` : ''}`}>
      {src ? (
        <div
          className={`cs-media${isAutoRatio ? ' cs-media--auto' : ''}`}
          style={{
            ...(aspect ? { aspectRatio: aspect } : {}),
            ...(bg ? { background: bg } : {}),
          }}
        >
          {isVideo ? (
            <video
              src={safeSrc}
              autoPlay
              muted
              loop
              playsInline
              controls={controls ? true : undefined}
              disablePictureInPicture
              controlsList="nofullscreen nodownload noremoteplayback noplaybackrate"
              tabIndex={-1}
              style={{
                display: 'block',
                width: '100%',
                height: 'auto',
                objectFit: fit,
                objectPosition: 'center',
                pointerEvents: controls ? 'auto' : 'none',
              }}
            />
          ) : (
            <img
              src={safeSrc}
              alt={alt || label}
              loading="lazy"
              className="project-image"
              style={{
                display: 'block',
                width: '100%',
                height: 'auto',
                objectFit: fit,
                objectPosition: 'center',
                ...(bg ? { background: bg } : {}),
                ...(pendingRotation ? { transform: `rotate(${pendingRotation}deg)` } : {}),
              }}
            />
          )}
        </div>
      ) : (
        <div
          className={`cs-ph cs-ph--${variant}`}
          style={{
            aspectRatio: aspect || '16 / 9',
            ...(bg ? { background: bg } : {}),
          }}
          role="img"
          aria-label={`${label} — asset pending`}
        >
          <span className="cs-ph__grid" aria-hidden="true" />
          <span className="cs-ph__corner cs-ph__corner--tl" aria-hidden="true" />
          <span className="cs-ph__corner cs-ph__corner--tr" aria-hidden="true" />
          <span className="cs-ph__corner cs-ph__corner--bl" aria-hidden="true" />
          <span className="cs-ph__corner cs-ph__corner--br" aria-hidden="true" />

          <span className="cs-ph__kind">{KIND[variant] || KIND.image}</span>

          <div className="cs-ph__center">
            <span className="cs-ph__label">{label}</span>
            <span className="cs-ph__status">
              <span className="cs-ph__dot" aria-hidden="true" />
              Asset pending
            </span>
          </div>
        </div>
      )}
      {caption && <figcaption className="cs-figure__caption">{caption}</figcaption>}
    </figure>
  );
}
