import Reveal from './Reveal.jsx';

/**
 * DeploymentComparison — Visual side-by-side comparison of the Four-Seat and
 * Six-Seat pod variants and their proposed operating environments.
 */
export default function DeploymentComparison() {
  return (
    <Reveal className="cs-deploy-comp">
      <div className="cs-deploy-comp__board">
        <header className="cs-deploy-comp__header">
          <div className="cs-deploy-comp__title-wrap">
            <span className="cs-eyebrow">06 · SEPARATE VARIANTS</span>
            <h3 className="cs-deploy-comp__title">Four-Seat vs. Six-Seat Pods</h3>
          </div>
          <span className="cs-info__pill cs-info__pill--selected">
            SHARED SKATEBOARD
          </span>
        </header>

        <div className="cs-deploy-comp__grid">
          {/* Four-Seat Pod */}
          <div className="cs-deploy-comp__col cs-deploy-comp__col--compact">
            <div className="cs-deploy-comp__badge-bar">
              <span className="cs-badge cs-badge--mono">COMPACT</span>
              <span className="cs-deploy-comp__capacity">4 SEATS · 2×2</span>
            </div>

            <div className="cs-deploy-comp__diagram" aria-label="Four-seat seating schematic">
              <svg viewBox="0 0 220 120" className="cs-deploy-comp__svg" aria-hidden="true">
                <rect x="15" y="10" width="190" height="100" rx="16" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
                <rect x="25" y="2" width="28" height="6" rx="2" fill="#e5a93c" />
                <rect x="167" y="2" width="28" height="6" rx="2" fill="#e5a93c" />
                <rect x="25" y="112" width="28" height="6" rx="2" fill="#e5a93c" />
                <rect x="167" y="112" width="28" height="6" rx="2" fill="#e5a93c" />
                <rect x="60" y="26" width="30" height="30" rx="4" fill="rgba(229,169,60,0.2)" stroke="#e5a93c" strokeWidth="1.2" />
                <rect x="60" y="64" width="30" height="30" rx="4" fill="rgba(229,169,60,0.2)" stroke="#e5a93c" strokeWidth="1.2" />
                <rect x="125" y="26" width="30" height="30" rx="4" fill="rgba(229,169,60,0.2)" stroke="#e5a93c" strokeWidth="1.2" />
                <rect x="125" y="64" width="30" height="30" rx="4" fill="rgba(229,169,60,0.2)" stroke="#e5a93c" strokeWidth="1.2" />
                <line x1="45" y1="60" x2="175" y2="60" stroke="rgba(255,255,255,0.15)" strokeDasharray="3 3" />
                <polygon points="192,60 182,54 182,66" fill="#e5a93c" />
              </svg>
            </div>

            <div className="cs-deploy-comp__specs">
              <div className="cs-deploy-comp__spec-row">
                <span>Footprint</span>
                <strong>2,950 × 1,380 mm</strong>
              </div>
              <div className="cs-deploy-comp__spec-row">
                <span>Turn Radius</span>
                <strong>&lt; 3.6 m</strong>
              </div>
              <div className="cs-deploy-comp__spec-row">
                <span>Floor</span>
                <strong>&lt; 320 mm</strong>
              </div>
            </div>

            <div className="cs-deploy-comp__envs">
              <span className="cs-deploy-comp__env-label">ENVIRONMENTS</span>
              <ul className="cs-deploy-comp__env-list">
                <li>
                  <strong>Gated Communities</strong>
                  <small>First-mile loops</small>
                </li>
                <li>
                  <strong>Night Windows</strong>
                  <small>Off-peak feeders</small>
                </li>
                <li>
                  <strong>Sub-3m Alleys</strong>
                  <small>Bazaar passages</small>
                </li>
              </ul>
            </div>
          </div>

          {/* Six-Seat Pod */}
          <div className="cs-deploy-comp__col cs-deploy-comp__col--corridor">
            <div className="cs-deploy-comp__badge-bar">
              <span className="cs-badge cs-badge--accent">CORRIDOR</span>
              <span className="cs-deploy-comp__capacity cs-deploy-comp__capacity--accent">6 SEATS · 2×3</span>
            </div>

            <div className="cs-deploy-comp__diagram" aria-label="Six-seat seating schematic">
              <svg viewBox="0 0 260 120" className="cs-deploy-comp__svg" aria-hidden="true">
                <rect x="15" y="10" width="230" height="100" rx="16" fill="rgba(115,186,134,0.04)" stroke="rgba(115,186,134,0.4)" strokeWidth="1.5" />
                <rect x="25" y="2" width="30" height="6" rx="2" fill="#73ba86" />
                <rect x="205" y="2" width="30" height="6" rx="2" fill="#73ba86" />
                <rect x="25" y="112" width="30" height="6" rx="2" fill="#73ba86" />
                <rect x="205" y="112" width="30" height="6" rx="2" fill="#73ba86" />
                <rect x="55" y="26" width="28" height="30" rx="4" fill="rgba(115,186,134,0.2)" stroke="#73ba86" strokeWidth="1.2" />
                <rect x="55" y="64" width="28" height="30" rx="4" fill="rgba(115,186,134,0.2)" stroke="#73ba86" strokeWidth="1.2" />
                <rect x="110" y="26" width="28" height="30" rx="4" fill="rgba(115,186,134,0.2)" stroke="#73ba86" strokeWidth="1.2" />
                <rect x="110" y="64" width="28" height="30" rx="4" fill="rgba(115,186,134,0.2)" stroke="#73ba86" strokeWidth="1.2" />
                <rect x="165" y="26" width="28" height="30" rx="4" fill="rgba(115,186,134,0.2)" stroke="#73ba86" strokeWidth="1.2" />
                <rect x="165" y="64" width="28" height="30" rx="4" fill="rgba(115,186,134,0.2)" stroke="#73ba86" strokeWidth="1.2" />
                <line x1="40" y1="60" x2="215" y2="60" stroke="rgba(255,255,255,0.15)" strokeDasharray="3 3" />
                <polygon points="230,60 220,54 220,66" fill="#73ba86" />
              </svg>
            </div>

            <div className="cs-deploy-comp__specs">
              <div className="cs-deploy-comp__spec-row">
                <span>Footprint</span>
                <strong>3,600 × 1,380 mm</strong>
              </div>
              <div className="cs-deploy-comp__spec-row">
                <span>Wheelbase</span>
                <strong>1,840 mm</strong>
              </div>
              <div className="cs-deploy-comp__spec-row">
                <span>Door</span>
                <strong>2,000 mm Bi-Fold</strong>
              </div>
            </div>

            <div className="cs-deploy-comp__envs">
              <span className="cs-deploy-comp__env-label">ENVIRONMENTS</span>
              <ul className="cs-deploy-comp__env-list">
                <li>
                  <strong>Tier 2 &amp; 3 Corridors</strong>
                  <small>Fixed-route feeders</small>
                </li>
                <li>
                  <strong>Universities</strong>
                  <small>Class-change peaks</small>
                </li>
                <li>
                  <strong>Industrial Parks</strong>
                  <small>Shift shuttles</small>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <footer className="cs-deploy-comp__footer">
          <div className="cs-deploy-comp__tier">
            <span className="cs-deploy-comp__tier-phase">PHASE 01</span>
            <strong>Private Campuses</strong>
            <small>15–20 km/h validation</small>
          </div>
          <div className="cs-deploy-comp__tier-arrow" aria-hidden="true">→</div>
          <div className="cs-deploy-comp__tier">
            <span className="cs-deploy-comp__tier-phase">PHASE 02</span>
            <strong>Institutional Routes</strong>
            <small>Supervised bays</small>
          </div>
          <div className="cs-deploy-comp__tier-arrow" aria-hidden="true">→</div>
          <div className="cs-deploy-comp__tier cs-deploy-comp__tier--highlight">
            <span className="cs-deploy-comp__tier-phase">PHASE 03</span>
            <strong>Municipal Corridors</strong>
            <small>Local unions or qualified operators</small>
          </div>
        </footer>
      </div>
    </Reveal>
  );
}
