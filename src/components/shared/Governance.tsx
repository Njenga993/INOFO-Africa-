const levels = [
  { title: "African General Assembly", where: "Community level", text: "Farmer organisations form national chapters, each with an elected coordinating team led by a National Convenor." },
  { title: "African Council of Convenors", where: "One National Convenor from each active country", text: "Provides governance oversight between General Assembly sessions." },
  { title: "Executive Committee", where: "Five representatives, one from each of Africa’s subregions", text: "Elected by the General Assembly. Connects the regional bodies to INOFO Global and supports the Secretariat to carry out Assembly and Council decisions." },
  { title: "Secretariat", where: "Led by the Executive Director", text: "Runs administration and finance, coordination across the five subregions, and communications and information technology." },
];

const Governance = () => (
  <section className="ia-section ia-section--deep">
    <div className="ia-wrap">
      <div className="ia-head">
        <h2>How decisions move from farmers to the continent</h2>
        <p className="ia-lead">
          The Council of Convenors is elected every three years. Regional
          Assemblies make sure local priorities shape our programmes, and a
          Technical Advisory Circle supports policy and training.
        </p>
      </div>
      <ol className="ia-steps">
        {levels.map((l) => (
          <li key={l.title}>
            <h3>{l.title}</h3>
            <p className="ia-steps__where">{l.where}</p>
            <p>{l.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Governance;
