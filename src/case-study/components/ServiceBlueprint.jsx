import { useEffect, useState } from 'react';
import Reveal from './Reveal.jsx';

const SEQUENCE_STAGES = [
  {
    id: 'booking',
    index: '01',
    short: 'BOOKING',
    title: 'Shared App & Kiosk Inventory',
    metric: 'UNIFIED INVENTORY',
    summary:
      'Smartphone app and roadside voice kiosk write to the same live booking inventory.',
    inputs: 'App / Voice Kiosk',
    systemAction: 'Shared Inventory Pool',
    vehicleState: 'Staged at Corridor Hub',
  },
  {
    id: 'assurance',
    index: '02',
    short: 'SEAT ASSURANCE',
    title: 'Time-Window Seat Assurance',
    metric: 'WINDOW SEAT LOCK',
    summary:
      'Booking assures a confirmed seat within a selected time window, not an on-demand taxi.',
    inputs: 'Time-Window Selection',
    systemAction: 'Window Seat Assured',
    vehicleState: 'Assigned to Window',
  },
  {
    id: 'allocation',
    index: '03',
    short: 'ALLOCATION',
    title: 'AI Demand & Fleet Sizing',
    metric: '4-SEAT OR 6-SEAT',
    summary:
      'AI forecasts window demand and allocates separate 4-seat or 6-seat pod variants.',
    inputs: 'AI Demand Forecast',
    systemAction: '4-Seat / 6-Seat Match',
    vehicleState: 'Enters Boarding Bay',
  },
  {
    id: 'verification',
    index: '04',
    short: 'VERIFICATION',
    title: 'Seat-Back Occupancy Match',
    metric: 'OCCUPANCY VERIFIED',
    summary:
      'Seat-back QR/NFC verification connects booking records with seated occupancy before locking doors.',
    inputs: 'Seat-Back QR / NFC',
    systemAction: 'Booking-Occupancy Match',
    vehicleState: 'Bi-Fold Doors Lock',
  },
  {
    id: 'departure',
    index: '05',
    short: 'DEPARTURE',
    title: 'Fixed-Route & Safe Stops',
    metric: 'CORRIDOR DEPARTURE',
    summary:
      'Fixed-route transit halts at permitted bays; normal stop requests and emergency controls stay separate.',
    inputs: 'Manifest Verified',
    systemAction: 'Permitted Stops / Separate SOS',
    vehicleState: 'Fixed-Route Departure',
  },
];

/**
 * ServiceBlueprint — Compact animated sequence connecting:
 *  Booking → Seat Assurance → Vehicle Allocation → Seat Verification → Departure
 */
export default function ServiceBlueprint({
  eyebrow = '05 · FIXED-ROUTE SERVICE LOOP',
  title = 'Booking to Departure Sequence',
  stages = SEQUENCE_STAGES,
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % stages.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [reducedMotion, paused, stages.length]);

  const active = stages[activeIdx] || stages[0];

  return (
    <Reveal className="cs-sbp">
      <div
        className="cs-sbp__frame"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <header className="cs-sbp__header">
          <div className="cs-sbp__header-titles">
            <span className="cs-sbp__eyebrow">{eyebrow}</span>
            <h3 className="cs-sbp__title">{title}</h3>
          </div>
          <div className="cs-sbp__status">
            <span className="cs-sbp__pulse" aria-hidden="true" />
            <span>0{active.index}/0{stages.length} · {active.metric}</span>
          </div>
        </header>

        <div className="cs-sbp__pipeline" role="tablist" aria-label="Service system steps">
          <svg className="cs-sbp__svg" viewBox="0 0 900 74" preserveAspectRatio="none" aria-hidden="true">
            <line
              x1="70"
              y1="37"
              x2="830"
              y2="37"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <line
              x1="70"
              y1="37"
              x2={70 + (activeIdx / Math.max(1, stages.length - 1)) * 760}
              y2="37"
              stroke="#e5a93c"
              strokeWidth="2.5"
              className="cs-sbp__progress-line"
            />
          </svg>

          <div className="cs-sbp__nodes">
            {stages.map((stage, i) => {
              const isActive = i === activeIdx;
              const isPassed = i < activeIdx;
              return (
                <button
                  key={stage.id || i}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`cs-sbp__node${isActive ? ' is-active' : ''}${isPassed ? ' is-passed' : ''}`}
                  onClick={() => {
                    setActiveIdx(i);
                    setPaused(true);
                  }}
                >
                  <span className="cs-sbp__node-dot">
                    <span>{stage.index}</span>
                  </span>
                  <span className="cs-sbp__node-label">{stage.short}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="cs-sbp__body" role="tabpanel">
          <div className="cs-sbp__main">
            <span className="cs-sbp__stage-kicker">
              0{active.index} · {active.short}
            </span>
            <h4 className="cs-sbp__stage-title">{active.title}</h4>
            <p className="cs-sbp__stage-desc">{active.summary}</p>
          </div>

          <dl className="cs-sbp__lanes">
            <div className="cs-sbp__lane">
              <dt>TRIGGER</dt>
              <dd>{active.inputs}</dd>
            </div>
            <div className="cs-sbp__lane">
              <dt>SYSTEM</dt>
              <dd>{active.systemAction}</dd>
            </div>
            <div className="cs-sbp__lane">
              <dt>VEHICLE</dt>
              <dd>{active.vehicleState}</dd>
            </div>
          </dl>
        </div>
      </div>
    </Reveal>
  );
}
