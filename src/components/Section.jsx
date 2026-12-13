export function Section({ id, eyebrow, title, children }) {
  return (
    <section className="story-section" id={id}>
      <div className="section-copy">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}
