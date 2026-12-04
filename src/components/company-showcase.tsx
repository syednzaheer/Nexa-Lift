const examples = [
  { name: "Aster & Loom", rating: "4.8" },
  { name: "Tandem Atlas", rating: "4.6" },
  { name: "Fieldnote Works", rating: "5.0" },
  { name: "Commonline Studio", rating: "4.7" },
  { name: "Juniper House", rating: "4.9" },
  { name: "Northstar Atelier", rating: "4.5" },
];

function ExampleNames() {
  return examples.map(({ name, rating }, index) => <div className={`company-mark company-mark--${index % 4}`} role="listitem" aria-label={`${name}, illustrative sample rating ${rating} out of 5`} key={name}>
    <strong>{name}</strong>
    <span className="company-rating"><span aria-hidden="true">★★★★★</span><b>Demo {rating} / 5</b></span>
  </div>);
}

export function CompanyShowcase() {
  return <section className="company-showcase" aria-labelledby="company-showcase-title">
    <div className="wrap company-showcase-head">
      <div><div className="eyebrow eyebrow--coral">Illustrative Preview</div><h2 id="company-showcase-title">A Future Partner Showcase</h2></div>
      <p>Sample names and ratings demonstrate the layout only. They are not NexaLift clients or endorsements.</p>
    </div>
    <div className="company-window" role="group" aria-label="Illustrative company names and sample ratings">
      <div className="company-track">
        <div className="company-group" role="list" aria-label="Sample companies"><ExampleNames /></div>
        <div className="company-group company-group--clone" role="list" aria-hidden="true"><ExampleNames /></div>
      </div>
    </div>
  </section>;
}
