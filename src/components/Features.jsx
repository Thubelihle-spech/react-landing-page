function Features() {
  const features = [
    { id: 1, title: "React Components", description: "Reusable UI building blocks" },
    { id: 2, title: "JavaScript Logic", description: "Dynamic rendering using map()" },
    { id: 3, title: "Clean Structure", description: "Organized and maintainable codebase" },
  ];

  return (
    <section className="section">
      <h2 className="section-title">Key Features</h2>

      <div className="grid">
        {features.map((feature) => (
          <div className="card" key={feature.id}>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;

