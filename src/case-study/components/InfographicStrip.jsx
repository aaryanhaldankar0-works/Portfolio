import Reveal from './Reveal.jsx';

/**
 * InfographicStrip — Visual, low-text infographic boards for the 6-chapter
 * Bharat Mobility Pod exhibition.
 */
export default function InfographicStrip({ variant = 'corridor' }) {
  if (variant === 'corridor') {
    return (
      <Reveal className="cs-info">
        <div className="cs-info__board">
          <div className="cs-info__top">
            <span className="cs-info__kicker">01 · CORRIDOR</span>
            <span className="cs-info__tag">20.6 KM SURVEY</span>
          </div>

          <div className="cs-info__route">
            <div className="cs-info__route-node">
              <span className="cs-info__route-dot" />
              <strong>BIDHOLI</strong>
              <small>Origin</small>
            </div>

            <div className="cs-info__route-leg">
              <span className="cs-info__route-dist">12 KM FEEDER</span>
              <div className="cs-info__route-line" />
              <span className="cs-info__route-note">Steep grades</span>
            </div>

            <div className="cs-info__route-node cs-info__route-node--warn">
              <span className="cs-info__route-dot" />
              <strong>PREM NAGAR</strong>
              <small>10–15m Wait</small>
            </div>

            <div className="cs-info__route-leg">
              <span className="cs-info__route-dist">8.6 KM ARTERIAL</span>
              <div className="cs-info__route-line cs-info__route-line--dense" />
              <span className="cs-info__route-note">Encroached</span>
            </div>

            <div className="cs-info__route-node cs-info__route-node--alert">
              <span className="cs-info__route-dot" />
              <strong>GHANTA GHAR</strong>
              <small>2.4 m Lane</small>
            </div>
          </div>

          <div className="cs-info__metrics cs-info__metrics--4">
            <div className="cs-info__metric">
              <span className="cs-info__metric-label">BUS SHARE</span>
              <div className="cs-info__metric-val">
                11.1% <span className="cs-info__arrow">→</span> <em>1.1%</em>
              </div>
              <div className="cs-info__bar">
                <span style={{ width: '11%' }} className="cs-info__bar-fill cs-info__bar-fill--alert" />
              </div>
              <span className="cs-info__metric-sub">Buses blocked</span>
            </div>

            <div className="cs-info__metric">
              <span className="cs-info__metric-label">LANE WIDTH</span>
              <div className="cs-info__metric-val">
                <em>2.4 m</em> <small>vs 2.5 m</small>
              </div>
              <div className="cs-info__bar">
                <span style={{ width: '96%' }} className="cs-info__bar-fill cs-info__bar-fill--warn" />
              </div>
              <span className="cs-info__metric-sub">Trackers only</span>
            </div>

            <div className="cs-info__metric">
              <span className="cs-info__metric-label">WAIT TIME</span>
              <div className="cs-info__metric-val">
                <em>10–15</em> <small>min</small>
              </div>
              <div className="cs-info__bar">
                <span style={{ width: '75%' }} className="cs-info__bar-fill cs-info__bar-fill--warn" />
              </div>
              <span className="cs-info__metric-sub">Held to pack</span>
            </div>

            <div className="cs-info__metric">
              <span className="cs-info__metric-label">CABIN LOAD</span>
              <div className="cs-info__metric-val">
                <em>10–12</em> <small>/ 8</small>
              </div>
              <div className="cs-info__bar">
                <span style={{ width: '100%' }} className="cs-info__bar-fill cs-info__bar-fill--alert" />
              </div>
              <span className="cs-info__metric-sub">&gt;500 mm step</span>
            </div>
          </div>
        </div>
      </Reveal>
    );
  }

  if (variant === 'evolution') {
    const stages = [
      {
        num: '01',
        name: 'Personal Pod',
        config: '1-Seat',
        status: 'REJECTED',
        statusType: 'rejected',
        flaw: 'Adds congestion.',
      },
      {
        num: '02',
        name: '3-Pod Tube',
        config: 'Coupled',
        status: 'REJECTED',
        statusType: 'rejected',
        flaw: 'Latches bind on crowns.',
      },
      {
        num: '03',
        name: 'Mother Pod',
        config: '5–7m Dock',
        status: 'ABANDONED',
        statusType: 'rejected',
        flaw: '65% lost to ramps.',
      },
      {
        num: '04',
        name: 'Shared Pod',
        config: '4 & 6-Seat',
        status: 'SELECTED',
        statusType: 'selected',
        flaw: '100% cabin · <320 mm floor.',
      },
    ];

    return (
      <Reveal className="cs-info">
        <div className="cs-info__board">
          <div className="cs-info__top">
            <span className="cs-info__kicker">02 · FUNNEL</span>
            <span className="cs-info__tag">4 CONCEPTS</span>
          </div>

          <div className="cs-info__funnel">
            {stages.map((s) => (
              <div
                key={s.num}
                className={`cs-info__stage cs-info__stage--${s.statusType}`}
              >
                <div className="cs-info__stage-head">
                  <span className="cs-info__stage-num">{s.num}</span>
                  <span className={`cs-info__pill cs-info__pill--${s.statusType}`}>
                    {s.status}
                  </span>
                </div>
                <h4 className="cs-info__stage-title">{s.name}</h4>
                <span className="cs-info__stage-config">{s.config}</span>
                <p className="cs-info__stage-flaw">{s.flaw}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    );
  }

  if (variant === 'proportions') {
    return (
      <Reveal className="cs-info">
        <div className="cs-info__board">
          <div className="cs-info__top">
            <span className="cs-info__kicker">03 · PROPORTIONS</span>
            <span className="cs-info__tag cs-info__tag--amber">
              INTENDED TRUST
            </span>
          </div>

          <div className="cs-info__translate">
            <div className="cs-info__translate-col">
              <span className="cs-info__col-label">01 · SCI-FI POD</span>
              <strong>Alienating</strong>
              <ul className="cs-info__list cs-info__list--neg">
                <li>Opaque glass</li>
                <li>Low stance</li>
              </ul>
            </div>

            <div className="cs-info__translate-col">
              <span className="cs-info__col-label">02 · BASELINE</span>
              <strong>Tata Magic</strong>
              <ul className="cs-info__list cs-info__list--Mid">
                <li>Upright pillars</li>
                <li>Open glass</li>
              </ul>
            </div>

            <div className="cs-info__translate-col cs-info__translate-col--active">
              <span className="cs-info__col-label">03 · BHARAT POD</span>
              <strong>Civic EV</strong>
              <ul className="cs-info__list cs-info__list--pos">
                <li>Upright cabin</li>
                <li>Warm CMF</li>
              </ul>
            </div>
          </div>

          <div className="cs-info__specs-strip">
            <div className="cs-info__spec-cell">
              <span>LENGTH</span>
              <strong>3,600 mm</strong>
            </div>
            <div className="cs-info__spec-cell">
              <span>WIDTH</span>
              <strong>1,380 mm</strong>
            </div>
            <div className="cs-info__spec-cell">
              <span>WHEELBASE</span>
              <strong>1,840 mm</strong>
            </div>
            <div className="cs-info__spec-cell">
              <span>ROOF / DOOR</span>
              <strong>1,700 / 2,000 mm</strong>
            </div>
            <div className="cs-info__spec-cell">
              <span>FLOOR</span>
              <strong>&lt; 320 mm</strong>
            </div>
          </div>
        </div>
      </Reveal>
    );
  }

  if (variant === 'autonomy-economics') {
    return (
      <Reveal className="cs-info">
        <div className="cs-info__board">
          <div className="cs-info__top">
            <span className="cs-info__kicker">04 · ECONOMICS</span>
            <span className="cs-info__tag cs-info__tag--amber">
              UNVALIDATED AUTONOMY
            </span>
          </div>

          <div className="cs-info__compare-dual">
            <div className="cs-info__compare-box cs-info__compare-box--legacy">
              <span className="cs-info__box-tag">LEGACY TRACKER</span>
              <div className="cs-info__chain">
                <span><strong>~₹700/Day</strong> Rental</span>
                <span className="cs-info__chain-sep">→</span>
                <span className="cs-info__chain-bad"><strong>10–15m Overpack Wait</strong></span>
              </div>
              <p className="cs-info__box-foot">
                22% engine/cab; &gt;500 mm step.
              </p>
            </div>

            <div className="cs-info__compare-box cs-info__compare-box--new">
              <span className="cs-info__box-tag">FIXED-ROUTE POD</span>
              <div className="cs-info__chain">
                <span><strong>₹0 Driver</strong> Rental</span>
                <span className="cs-info__chain-sep">→</span>
                <span className="cs-info__chain-good"><strong>Scheduled Departures</strong></span>
              </div>
              <p className="cs-info__box-foot">
                +22% cabin; &lt;320 mm floor.
              </p>
            </div>
          </div>

          <div className="cs-info__notice">
            <strong>PROPOSED:</strong> Autonomy requires perception validation, corridor demarcation, and certification.
          </div>
        </div>
      </Reveal>
    );
  }

  return null;
}
