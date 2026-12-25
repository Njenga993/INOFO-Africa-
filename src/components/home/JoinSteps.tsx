import { Link } from "react-router-dom";

const steps = [
  { title: "Check you are eligible", text: "Membership is for legally registered farmer organisations practising organic agriculture or agroecology. Individual farmers join through their local organisation." },
  { title: "Send an Expression of Interest", text: "Fill in the online form in English, French or Portuguese." },
  { title: "Pay the one-time fee", text: "USD 10, or the same in local currency, paid to your National Chapter." },
  { title: "Get your certificate", text: "The Secretariat confirms your payment and opens access to network benefits and forums." },
];

const forms = [
  { label: "Apply in English", lang: "en", url: "https://ee.kobotoolbox.org/x/iVb7CbtM" },
  { label: "Postuler en français", lang: "fr", url: "https://ee.kobotoolbox.org/x/9UG0Pyuh" },
  { label: "Candidatar-se em português", lang: "pt", url: "https://ee.kobotoolbox.org/x/ShrPiKPH" },
];

const JoinSteps = ({ showCompareLink = true }: { showCompareLink?: boolean }) => (
  <section id="apply" className="ia-section ia-section--deep">
    <div className="ia-wrap">
      <div className="ia-head">
        <h2>Join as a farmer organisation</h2>
      </div>
      <ol className="ia-steps">
        {steps.map((s) => (
          <li key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
      <div className="ia-actions">
        {forms.map((f) => (
          <a key={f.url} href={f.url} lang={f.lang} target="_blank" rel="noopener noreferrer" className="ia-btn ia-btn--lime notranslate">
            {f.label}
          </a>
        ))}
        {showCompareLink && (
          <Link to="/membership" className="ia-link ia-link--light">
            Compare membership types
          </Link>
        )}
      </div>
    </div>
  </section>
);

export default JoinSteps;
