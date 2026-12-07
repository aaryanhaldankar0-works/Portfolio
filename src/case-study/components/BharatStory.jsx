import '../styles/bharat-story.css';

const root = 'assets/Project_1/';
const imageSizes = {
  "Renders/render_2.png": [
    2160,
    1984
  ],
  "Photos/Terrain/WhatsApp Image 2026-03-02 at 12.30.35 AM.jpeg": [
    720,
    1280
  ],
  "Photos/user/Screenshot 2026-10-14 132635.png": [
    585,
    648
  ],
  "Sketches/extracted/sketch-early-dock-ramp.png": [
    631,
    472
  ],
  "Sketches/extracted/sketch-hero-perspective.png": [
    780,
    574
  ],
  "Sketches/extracted/sketch-side-profile.png": [
    892,
    529
  ],
  "Renders/Render_3.png": [
    2144,
    1984
  ],
  "Sketches/extracted/sketch-cabin-section.png": [
    1123,
    578
  ],
  "Renders/Render_1.png": [
    1502,
    1380
  ]
};

function Picture({ src, alt, caption, className = '' }) {
  return <figure className={className}>
    <img src={root + src} alt={alt} width={imageSizes[src]?.[0]} height={imageSizes[src]?.[1]} loading="lazy" />
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}

export default function BharatStory() {
  return <div className="bharat-story">
    <header className="bharat-cover">
      <p>Shared mobility · Vehicle design concept</p>
      <h1>Bharat<br /><em>Mobility Pod.</em></h1>
      <div className="bharat-cover__lede">
        <p>A smaller vehicle.<br />A more considered shared journey.</p>
        <a href="#project-model">Explore the model ↗</a>
      </div>
      <Picture src="Renders/render_2.png" alt="Bharat Mobility Pod exterior concept render" caption="Exterior concept visualization" />
    </header>

    <section className="bharat-spread bharat-context">
      <div className="bharat-copy">
        <p className="bharat-label">The starting point</p>
        <h2>The journey begins<br />with the street.</h2>
        <p>Between Bidholi and central Dehradun, shared transport negotiates narrow streets, crowded stopping points and changing road conditions. The vehicle has to belong to that everyday landscape.</p>
        <p>This became the brief: explore a compact electric shuttle for fixed routes, with passenger access and cabin space shaping the vehicle from the beginning.</p>
      </div>
      <Picture src="Photos/Terrain/WhatsApp Image 2026-03-02 at 12.30.35 AM.jpeg" alt="Street context documented during the mobility study" caption="Street observations · Dehradun" />
      <Picture className="bharat-context__inset" src="Photos/user/Screenshot 2026-10-14 132635.png" alt="Existing shared transport cabin" caption="The existing cabin brought space and boarding into focus." />
    </section>

    <section className="bharat-spread bharat-sketches">
      <div className="bharat-copy">
        <p className="bharat-label">A change in direction</p>
        <h2>Make room<br />for people.</h2>
        <p>Early ideas explored carrying personal mobility inside a larger vehicle. The ramps and docking space competed with the passenger cabin. The direction shifted toward a dedicated shared pod.</p>
      </div>
      <Picture className="bharat-sketches__early" src="Sketches/extracted/sketch-early-dock-ramp.png" alt="Early docking and ramp sketch" caption="Early docking exploration" />
      <Picture className="bharat-sketches__hero" src="Sketches/extracted/sketch-hero-perspective.png" alt="Hand drawn perspective exploration of the shared pod" caption="Shared cabin direction · perspective study" />
      <Picture src="Sketches/extracted/sketch-side-profile.png" alt="Side profile sketch of the compact pod" caption="Proportion study" />
      <div className="bharat-copy bharat-sketches__note">
        <h3>Compact outside.<br />Upright inside.</h3>
        <p>The silhouette develops around an upright cabin and a compact footprint. A familiar utility-vehicle stance gives the new concept a connection to the transport already used on these routes.</p>
      </div>
    </section>

    <section className="bharat-spread bharat-package">
      <div className="bharat-copy">
        <p className="bharat-label">Form follows the package</p>
        <h2>Build the vehicle<br />around the journey.</h2>
        <p>A skateboard platform and structural cage organize the concept beneath the cabin. The low-floor intention, forward-facing seating and body architecture are explored together.</p>
      </div>
      <Picture src="Renders/Render_3.png" alt="Concept skateboard platform and chassis visualization" caption="Proposed platform architecture" />
      <Picture src="Sketches/extracted/sketch-cabin-section.png" alt="Hand drawn cabin packaging study" caption="Cabin and proportion exploration" />
      <p className="bharat-package__note">Concept-stage packaging. Passenger clearances, structure and autonomy require further validation.</p>
    </section>

    <section className="bharat-resolution">
      <div className="bharat-copy">
        <p className="bharat-label">The resolved direction</p>
        <h2>A familiar presence.<br />A new shared journey.</h2>
        <p>The final concept brings the upright cabin, compact stance and proposed electric platform into one vehicle. Fixed routes provide the service context for the pod.</p>
      </div>
      <Picture src="Renders/Render_1.png" alt="Front view of the final Bharat Mobility Pod concept" caption="Final exterior concept · front view" />
    </section>
  </div>;
}
