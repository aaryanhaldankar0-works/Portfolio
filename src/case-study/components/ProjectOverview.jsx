export default function ProjectOverview({ overview }) {
  if (!overview) return null;

  return (
    <dl className="cs-overview cs-overview__summary">
      {Object.entries(overview.summary).map(([label, description]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{description}</dd>
        </div>
      ))}
    </dl>
  );
}
