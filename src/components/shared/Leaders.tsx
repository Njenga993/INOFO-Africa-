import { convenors, council, taskforce, type Leader } from "../../data/leaders";

const REGIONS = ["East Africa", "Southern Africa", "West Africa", "Central Africa", "North Africa"];

const People = ({ people }: { people: Leader[] }) => (
  <ul className="ia-people">
    {people.map((p) => (
      <li key={p.name}>
        <img src={p.photo} width={320} height={400} loading="lazy" alt={p.name} />
        <div>
          <h4 className="notranslate">{p.name}</h4>
          <p className="ia-meta">
            {p.role}, {p.country}
          </p>
          <p>{p.bio}</p>
        </div>
      </li>
    ))}
  </ul>
);

const Leaders = () => (
  <>
    <section className="ia-section">
      <div className="ia-wrap">
        <div className="ia-head">
          <h2>Our leaders</h2>
          <p className="ia-lead">
            Farmers and farmer advocates who guide our strategy and represent
            members across the continent.
          </p>
        </div>
        <h3 className="ia-people__group">Leadership council</h3>
        <People people={council} />
        <h3 className="ia-people__group">Taskforce</h3>
        <People people={taskforce} />
      </div>
    </section>

    <section id="convenors" className="ia-section ia-section--leaf">
      <div className="ia-wrap ia-convenors">
        <div className="ia-head">
          <h2>National Convenors</h2>
          <p className="ia-lead">
            Your contact person in each country. Open a name to read more.
          </p>
        </div>
        <div>
          {REGIONS.map((region) => (
            <div key={region} className="ia-convenors__region">
              <h3>{region}</h3>
              {convenors
                .filter((c) => c.region === region)
                .map((c) => (
                  <details key={c.name}>
                    <summary>
                      <strong>{c.country}</strong>
                      <span className="notranslate">{c.name}</span>
                    </summary>
                    <p className="ia-meta">
                      {c.organisation}. Speaks {c.languages}.
                    </p>
                    <p>{c.bio}</p>
                  </details>
                ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Leaders;
