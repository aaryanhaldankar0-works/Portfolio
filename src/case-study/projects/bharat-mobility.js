/**
 * BHARAT MOBILITY POD — Visual-First Exhibition
 */

import fieldNotebook from './bharat-mobility/field-notebook.js';
import sketchbookData from './bharat-mobility/sketchbook.js';
import engineeringTableData from './bharat-mobility/engineering-table.js';
import workflowData from './bharat-mobility/workflow.js';
import prototypeData from './bharat-mobility/prototype.js';

const bharatMobility = {
  id: 'bharat-mobility',
  next: 'ebs-tech',
  overview: {
    summary: {
      Brief: 'Explore a shared electric shuttle for narrow streets in Tier 2 and Tier 3 Indian cities.',
      'Work shown': 'Field observations, hand sketches, vehicle packaging studies, and concept renders.',
      Stage: 'Concept. Vehicle dimensions and autonomy features are design proposals.',
    },
    process: [
      { title: 'Street constraint', caption: 'Narrow corridors shaped the footprint and the choice of a fixed route.' },
      { title: 'Explore the silhouette', image: 'assets/Project_1/Sketches/extracted/sketch-side-profile.png', alt: 'Hand sketch of a pod side profile', caption: 'Side profile sketches explored how to fit the cabin into a compact footprint.' },
      { title: 'Choose the package', image: 'assets/Project_1/Renders/Render_3.png', alt: 'Render of the skateboard chassis', caption: 'The skateboard layout was chosen to support a low floor and a modular body.' },
      { title: 'Resolve the concept', image: 'assets/Project_1/Renders/render_2.png', alt: 'Exterior studio render of the Bharat Mobility Pod', caption: 'The final render brings the compact footprint and upright cabin together.' },
    ],
  },

  hero: {
    index: '01',
    category: 'Fixed-Route Shared Mobility',
    title: 'BHARAT MOBILITY POD',
    subtitle:
      'A shared electric shuttle concept for fixed routes on narrow streets in Tier 2 and Tier 3 Indian cities.',
    media: {
      kind: 'render',
      label: 'BHARAT MOBILITY POD · HERO RENDER',
      ratio: 'auto',
      fit: 'contain',
      src: 'assets/Project_1/Renders/render_2.png',
      alt: 'Bharat Mobility Pod exterior studio render showing complete vehicle envelope, wheels, and roofline',
    },
    showSpecs: true,
    specs: [
      { label: 'Envelope', value: '3,600 × 1,380 × 1,700 mm' },
      { label: 'Wheelbase / Floor', value: '1,840 mm · < 320 mm' },
      { label: 'Variants', value: '4-Seat & 6-Seat Pods' },
      { label: 'Corridor', value: 'Bidholi → Ghanta Ghar' },
    ],
    actions: [
      { label: 'Explore the 3D model', href: '#project-model' },
    ],
  },

  sections: [
    /* ======================================================================
       01 — DISCOVERY: The streets defined the problem.
       ====================================================================== */
    {
      id: 'cs-discovery',
      index: '01',
      label: 'Discovery',
      title: 'The streets defined the problem.',
      intro:
        '2.4 m lanes block 2.5 m buses, dropping Dehradun bus share to 1.1% and forcing overcrowded Trackers.',
      blocks: [
        {
          type: 'infographic',
          props: { variant: 'corridor' },
        },
        {
          type: 'collage',
          props: {
            bleed: false,
            images: [
              {
                src: 'assets/Project_1/Photos/Terrain/WhatsApp Image 2026-03-02 at 12.30.35 AM.jpeg',
                alt: 'Vertical portrait photograph of narrow 2.4m market lane in Dehradun where city buses cannot enter',
                caption: '2.4 m lane blocks 2.5 m bus.',
                columns: 4,
              },
              {
                src: 'assets/Project_1/Photos/Terrain/WhatsApp Image 2026-03-02 at 12.30.35 AM (2).jpeg',
                alt: 'Vertical portrait photograph of peri-urban village connector along Bidholi to Prem Nagar corridor',
                caption: 'Bidholi → Prem Nagar feeder.',
                columns: 4,
              },
              {
                src: 'assets/Project_1/Photos/Terrain/WhatsApp Image 2026-03-02 at 12.30.36 AM.jpeg',
                alt: 'Vertical portrait photograph of Prem Nagar to Ghanta Ghar commercial road with heavy curb encroachment',
                caption: 'Prem Nagar → Ghanta Ghar arterial.',
                columns: 4,
              },
            ],
          },
        },
        {
          type: 'collage',
          props: {
            bleed: false,
            images: [
              {
                src: 'assets/Project_1/Photos/user/Screenshot 2026-10-14 132635.png',
                alt: 'Interior of shared Tracker showing low roof and cramped inward-facing benches',
                caption: 'Low roof, perimeter benches.',
                columns: 4,
              },
              {
                src: 'assets/Project_1/Photos/user/Screenshot 2026-10-14 132655.png',
                alt: 'Passengers crowded inside shared Tracker with bags on laps',
                caption: '10–12 riders in 8 seats.',
                columns: 4,
              },
              {
                src: 'assets/Project_1/Photos/user/Screenshot 2026-10-14 132705.png',
                alt: 'Overloaded shared transit cabin showing knee collisions in central aisle',
                caption: 'Knee collisions, >500 mm step.',
                columns: 4,
              },
            ],
          },
        },
        {
          type: 'journeyMotion',
          props: {},
        },
        {
          type: 'divider',
          props: {},
        },
      ],
    },

    /* ======================================================================
       02 — EXPLORATION: From personal to shared mobility.
       ====================================================================== */
    {
      id: 'cs-exploration',
      index: '02',
      label: 'Exploration',
      title: 'From personal to shared mobility.',
      intro:
        'Moped-docking concepts lost 65% volume to ramps before pivoting to a dedicated shared cabin.',
      blocks: [
        {
          type: 'infographic',
          props: { variant: 'evolution' },
        },
        {
          type: 'sketchGallery',
          props: {
            heading: 'FORM EXPLORATION',
            subtitle:
              'Developing compact proportions and a familiar shared-mobility identity.',
            groups: [
              {
                id: 'perspective-study',
                annotation: 'Perspective study',
                tier: 'primary',
                span: 7,
                src: 'assets/Project_1/Sketches/extracted/sketch-hero-perspective.png',
                alt: 'Bold black three-quarter vehicle perspective sketch',
              },
              {
                id: 'side-profile',
                annotation: 'Side profile',
                tier: 'secondary',
                span: 5,
                src: 'assets/Project_1/Sketches/extracted/sketch-side-profile.png',
                alt: 'Side profile proportion study of compact shared pod',
              },
              {
                id: 'early-proportions',
                annotation: 'Early proportions',
                tier: 'cluster',
                span: 5,
                sketches: [
                  {
                    id: 'early-dock-ramp',
                    src: 'assets/Project_1/Sketches/extracted/sketch-early-dock-ramp.png',
                    alt: 'Early docked ramp concept sketch',
                    weight: 1.05,
                  },
                  {
                    id: 'early-cluster',
                    src: 'assets/Project_1/Sketches/extracted/sketch-early-cluster.png',
                    alt: 'Early multi-pod cluster concept sketch',
                    weight: 0.95,
                  },
                  {
                    id: 'early-pod-side',
                    src: 'assets/Project_1/Sketches/extracted/sketch-early-pod-side.png',
                    alt: 'Early single-pod profile concept sketch',
                    weight: 1.1,
                  },
                ],
              },
              {
                id: 'form-refinement',
                annotation: 'Form refinement',
                tier: 'supporting',
                span: 4,
                src: 'assets/Project_1/Sketches/extracted/sketch-cabin-section.png',
                alt: 'Longitudinal cabin and wheelbase proportion sketch',
              },
              {
                id: 'front-identity',
                annotation: 'Front identity',
                tier: 'ortho',
                span: 3,
                sketches: [
                  {
                    id: 'ortho-compact',
                    src: 'assets/Project_1/Sketches/extracted/sketch-ortho-compact.png',
                    alt: 'Compact rear/front orthographic proportion study',
                    weight: 0.72,
                  },
                  {
                    id: 'ortho-front',
                    src: 'assets/Project_1/Sketches/extracted/sketch-front-identity.png',
                    alt: 'Front orthographic identity study',
                    weight: 1.28,
                  },
                ],
              },
            ],
          },
        },
        {
          type: 'divider',
          props: {},
        },
      ],
    },

    /* ======================================================================
       03 — FORM & TRUST: Familiar by design.
       ====================================================================== */
    {
      id: 'cs-form-trust',
      index: '03',
      label: 'Form & Trust',
      title: 'Familiar by design.',
      intro:
        'Familiar shared-transit proportions in a 3,600 × 1,380 mm footprint signal public access in tight alleys.',
      blocks: [
        {
          type: 'infographic',
          props: { variant: 'proportions' },
        },
        {
          type: 'twoUp',
          props: {
            leftSpan: 5,
            rightSpan: 7,
            left: {
              label: 'Tata Magic Baseline',
              media: {
                kind: 'image',
                ratio: 'auto',
                fit: 'contain',
                src: 'assets/Project_1/Photos/Ideations/tata-magic-colour-white.png',
                alt: 'Tata Magic shared passenger vehicle',
                caption:
                  'Upright pillars, open glass.',
              },
            },
            right: {
              label: 'Form Translation',
              media: {
                kind: 'image',
                ratio: 'auto',
                fit: 'contain',
                src: 'assets/Project_1/Photos/Ideations/an autonomous vehicle with no driver modern cmf and tata ace magic passenger stance look moving through rough terrain tier 2 and tier 3_6 seater with 2x2 seating position and 3 rows__3 no of less tra (1).png',
                alt: 'Early exterior form ideation study',
                caption:
                  'Familiar silhouette; unvalidated trust intent.',
              },
            },
          },
        },
        {
          type: 'twoUp',
          props: {
            leftSpan: 4,
            rightSpan: 8,
            left: {
              label: 'Front CAD (1,380 mm)',
              media: {
                kind: 'image',
                ratio: 'auto',
                fit: 'contain',
                src: 'assets/Project_1/Renders/Screenshot 2026-05-08 035007.png',
                alt: 'Front orthographic CAD view showing 1.380 m narrow track width annotation',
                caption:
                  'Clears 2.4 m bottlenecks.',
              },
            },
            right: {
              label: 'Side CAD (1,840 mm WB)',
              media: {
                kind: 'image',
                ratio: 'auto',
                fit: 'contain',
                src: 'assets/Project_1/Renders/Screenshot 2026-05-08 034935.png',
                alt: 'Side orthographic CAD view with open bi-fold door',
                caption:
                  '1,700 mm roof, 2,000 mm door.',
              },
            },
          },
        },
        {
          type: 'fullWidthImage',
          props: {
            bleed: false,
            caption:
              'Resolved exterior: upright glazing, sacrificial bumpers, corner wheels.',
            media: {
              kind: 'render',
              label: 'FINAL EXTERIOR',
              ratio: 'auto',
              fit: 'contain',
              src: 'assets/Project_1/Renders/Render_1.png',
              alt: 'Exterior three-quarter studio render of Bharat Mobility Pod',
            },
          },
        },
        {
          type: 'divider',
          props: {},
        },
      ],
    },

    /* ======================================================================
       04 — ENGINEERING: Designed around the system.
       ====================================================================== */
    {
      id: 'cs-engineering-autonomy',
      index: '04',
      label: 'Engineering',
      title: 'Designed around the system.',
      intro:
        'A decoupled EV skateboard removes driver rental pressure, drops floor height below 320 mm, and seats six.',
      blocks: [
        {
          type: 'infographic',
          props: { variant: 'autonomy-economics' },
        },
        {
          type: 'architectureComparison',
          props: {
            title: 'CHASSIS EVALUATION',
            options: [
              {
                name: 'Monocoque Shell',
                badge: 'Rejected',
                isSelected: false,
                tagline: 'Stamped Body',
                media: {
                  kind: 'render',
                  label: 'MONOCOQUE',
                  ratio: 'auto',
                  fit: 'contain',
                  src: 'assets/Project_1/Renders/Render_6.png',
                  alt: 'Monocoque shell packaging study render',
                },
                attributes: [
                  { label: 'Floor', value: 'Low', positive: true },
                  { label: 'Variants', value: 'Single Body', negative: true },
                  { label: 'Tooling', value: 'High CapEx', negative: true },
                ],
                verdict: 'Locked to one body length.',
              },
              {
                name: 'Ladder Frame',
                badge: 'Rejected',
                isSelected: false,
                tagline: 'Steel Rails',
                media: {
                  kind: 'render',
                  label: 'LADDER FRAME',
                  ratio: 'auto',
                  fit: 'contain',
                  src: 'assets/Project_1/Renders/render_4.png',
                  alt: 'Ladder frame packaging study',
                },
                attributes: [
                  { label: 'Durability', value: 'High', positive: true },
                  { label: 'Floor', value: '> 500 mm', negative: true },
                  { label: 'Stability', value: 'High CG', negative: true },
                ],
                verdict: 'Steep climb blocks elderly riders.',
              },
              {
                name: 'EV Skateboard + Cage',
                badge: 'Selected',
                isSelected: true,
                tagline: 'Battery + Cage',
                media: {
                  kind: 'render',
                  label: 'EV SKATEBOARD',
                  ratio: 'auto',
                  fit: 'contain',
                  src: 'assets/Project_1/Renders/Render_3.png',
                  alt: 'Bharat Mobility Pod skateboard chassis render',
                },
                attributes: [
                  { label: 'Floor', value: '< 320 mm', positive: true },
                  { label: 'Stability', value: 'Low CG', positive: true },
                  { label: 'Variants', value: '4 & 6-Seat', positive: true },
                ],
                verdict: 'Low floor, low CG, modular.',
              },
            ],
          },
        },
        {
          type: 'twoUp',
          props: {
            leftSpan: 7,
            rightSpan: 5,
            left: {
              label: 'EV Skateboard & Cage',
              media: {
                kind: 'render',
                ratio: 'auto',
                fit: 'contain',
                src: 'assets/Project_1/Renders/Render_3.png',
                alt: 'Bharat Mobility Pod EV skateboard platform and structural spaceframe cage render',
                caption:
                  'Battery and e-axles below <320 mm floor.',
              },
            },
            right: {
              label: '6-Seat CAD Layout',
              media: {
                kind: 'render',
                ratio: 'auto',
                fit: 'contain',
                src: 'assets/Project_1/Renders/Screenshot 2026-05-08 061233.png',
                alt: 'Top-down orthographic CAD view of 6-seat forward-facing interior layout',
                caption:
                  '2×3 forward seats, central aisle.',
              },
            },
          },
        },
        {
          type: 'fullWidthImage',
          props: {
            bleed: false,
            caption:
              'Cabin: <320 mm flat floor, under-seat bays, grab loops.',
            media: {
              kind: 'render',
              label: 'CABIN ERGONOMICS',
              ratio: 'auto',
              fit: 'contain',
              src: 'assets/Project_1/Renders/Interior view of a compact autonomous last-mile mobility pod inspired by Tata Ace Magic proportions, designed for Tier 2 and Tier 3 Indian roads, futuristic yet realistic production-ready CMF, spacious 6.png',
              alt: 'Interior cabin render showing forward-facing seats and flat floor',
            },
          },
        },
        {
          type: 'divider',
          props: {},
        },
      ],
    },

    /* ======================================================================
       05 — SERVICE SYSTEM: A vehicle that knows when to move.
       ====================================================================== */
    {
      id: 'cs-system-design',
      index: '05',
      label: 'Service System',
      title: 'A vehicle that knows when to move.',
      intro:
        'App and kiosk share one inventory; seat-back scans verify occupancy before fixed-route departure.',
      blocks: [
        {
          type: 'serviceBlueprint',
          props: {},
        },
        {
          type: 'fullWidthImage',
          props: {
            bleed: false,
            caption:
              'Fixed-route tracking: halts only at safe bays.',
            media: {
              kind: 'video',
              label: 'CORRIDOR SIMULATION',
              ratio: 'auto',
              fit: 'contain',
              src: 'assets/Project_1/Photos/AI layer video/Vehicle_moving_on_orange_path_20260927154746.mp4',
              alt: 'Simulation showing Bharat Mobility Pod operating along designated orange fixed-route corridor',
            },
          },
        },
        {
          type: 'divider',
          props: {},
        },
      ],
    },

    /* ======================================================================
       06 — DEPLOYMENT: One platform. Multiple environments.
       ====================================================================== */
    {
      id: 'cs-deployment-scale',
      index: '06',
      label: 'Deployment',
      title: 'One platform. Multiple environments.',
      intro:
        'Separate 4-seat and 6-seat variants share one skateboard, scaling from campuses to union-run corridors.',
      blocks: [
        {
          type: 'deploymentComparison',
          props: {},
        },
        {
          type: 'fullWidthImage',
          props: {
            bleed: false,
            caption:
              'Final resolution: complete envelope at native proportions.',
            media: {
              kind: 'render',
              label: 'FINAL RESOLUTION',
              ratio: 'auto',
              fit: 'contain',
              src: 'assets/Project_1/Renders/render_2.png',
              alt: 'Bharat Mobility Pod final studio render',
            },
          },
        },
      ],
    },
  ],

  /**
   * The Rabbit Hole / Workshop entrance — preserved immediately before the
   * existing Garage double doors.
   */
  workshop: {
    line: 'The finished pod is only the last page.',
    aside: 'Behind this door: the notebooks, the wrong turns, and every decision that shaped it.',
    label: 'Step into the workshop',
    href: '#bharat-mobility/workshop',

    zones: [
      { id: 'field-notebook', name: 'Field Notebook', object: 'notebook', note: 'Streets, commuters, questions asked at tracker ranks.', content: fieldNotebook },
      { id: 'sketchbook', name: 'Sketchbook', object: 'sketchbook', note: 'Gestures, proportions, the ideas that didn’t survive.', content: sketchbookData },
      { id: 'engineering-table', name: 'Engineering Table', object: 'table', note: 'Chassis, packaging, the numbers behind the form.', content: engineeringTableData },
      { id: 'workflow', name: 'Workflow', object: 'workflow', note: 'How sketch, AI, CAD and judgement fit together.', content: workflowData },
      { id: 'prototype', name: 'Prototype', object: 'prototype', note: 'Under the cover — the pod as a system.', content: prototypeData },
    ],
  },
};

export default bharatMobility;
