import Reveal from './Reveal.jsx';

/**
 * DesignDecision — concludes each exhibition chapter by locking in the design decision.
 * Props:
 *  index     chapter number (e.g. "01")
 *  decision  the core design decision statement (or `title` alias)
 *  rationale technical or contextual rationale
 *  items     optional infographic spec pills: [{ label, value, reason }]
 *  impact    the concrete engineering or system outcome (or `outcome` alias)
 */
export default function DesignDecision({
  index,
  decision,
  title,
  rationale,
  items = [],
  impact,
  outcome,
}) {
  const heading = decision || title;
  const footerText = impact || outcome;

  return (
    <Reveal className="cs-decision-block">
      <div className="cs-decision-block__inner">
        <div className="cs-decision-block__header">
          <div className="cs-decision-block__tag">
            <span className="cs-badge cs-badge--accent">
              DESIGN DECISION {index ? `· ${index}` : ''}
            </span>
            <span className="cs-decision-block__lock">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              ESTABLISHED &amp; LOCKED
            </span>
          </div>
        </div>

        <div className="cs-decision-block__body">
          <h4 className="cs-decision-block__title">{heading}</h4>
          {rationale && <p className="cs-decision-block__rationale">{rationale}</p>}

          {items.length > 0 && (
            <div className="cs-decision-block__specs">
              {items.map((it, i) => (
                <div key={i} className="cs-decision-block__spec">
                  <span className="cs-decision-block__spec-label">{it.label}</span>
                  <strong className="cs-decision-block__spec-val">{it.value}</strong>
                  {it.reason && <span className="cs-decision-block__spec-reason">{it.reason}</span>}
                </div>
              ))}
            </div>
          )}
        </div>

        {footerText && (
          <div className="cs-decision-block__footer">
            <span className="cs-decision-block__label">NEXT STAGE TRIGGER</span>
            <span className="cs-decision-block__value">{footerText}</span>
          </div>
        )}
      </div>
    </Reveal>
  );
}
