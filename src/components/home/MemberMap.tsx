import { useMemo, useState } from "react";
import { AFRICA_SHAPES, AFRICA_VIEWBOX } from "../../data/africaMap";
import { members } from "../../data/members";

const REGION_ORDER = [
  "Eastern Africa",
  "Southern Africa",
  "Western Africa",
  "Central Africa",
  "Northern Africa",
];
const PREVIEW = 8;

const plain = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// Set `searchable` to add a search box across every organisation (used on the Membership page).
const MemberMap = ({ searchable = false }: { searchable?: boolean }) => {
  const [country, setCountry] = useState("Kenya");
  const [showAll, setShowAll] = useState(false);
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    members.forEach((m) => {
      c[m.country] = (c[m.country] ?? 0) + 1;
    });
    return c;
  }, []);

  const regions = useMemo(
    () =>
      REGION_ORDER.map((region) => ({
        region,
        countries: Array.from(
          new Set(members.filter((m) => m.subregion === region).map((m) => m.country)),
        ).sort(),
      })),
    [],
  );

  const term = plain(query.trim());
  const orgs = members.filter((m) =>
    term
      ? plain(`${m.name} ${m.country} ${m.location} ${m.category}`).includes(term)
      : m.country === country,
  );
  const noun = orgs.length === 1 ? "organisation" : "organisations";
  const visible = showAll ? orgs : orgs.slice(0, PREVIEW);

  const select = (name: string) => {
    setCountry(name);
    setQuery("");
    setShowAll(false);
  };

  return (
    <section className="ia-section ia-section--leaf">
      <div className="ia-wrap">
        <div className="ia-head">
          <h2>Find a member organisation</h2>
          <p className="ia-lead">
            Choose a country to see the farmer organisations in our directory.
          </p>
          {searchable && (
            <label className="ia-search">
              Or search by name, place or type
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowAll(false);
                }}
              />
            </label>
          )}
        </div>

        <div className="ia-map">
          {/* Mouse and touch shortcut. The country buttons do the same job for keyboards and screen readers. */}
          <svg viewBox={AFRICA_VIEWBOX} className="ia-map__svg" aria-hidden="true">
            {AFRICA_SHAPES.map((s) => {
              const isMember = s.name in counts;
              return (
                <path
                  key={s.name}
                  d={s.d}
                  className={
                    isMember ? (!term && s.name === country ? "is-member is-active" : "is-member") : undefined
                  }
                  onClick={isMember ? () => select(s.name) : undefined}
                >
                  {isMember && <title>{`${s.name}: ${counts[s.name]}`}</title>}
                </path>
              );
            })}
          </svg>

          <div>
            <div className="ia-map__regions">
              {regions.map(({ region, countries }) => (
                <div key={region} className="ia-map__region" role="group" aria-label={region}>
                  <span className="ia-map__region-name">{region}</span>
                  <div className="ia-map__countries">
                    {countries.map((c) => (
                      <button
                        key={c}
                        type="button"
                        aria-pressed={!term && c === country}
                        onClick={() => select(c)}
                      >
                        {c} <span>{counts[c]}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="ia-map__result" aria-live="polite">
              <h3>
                {term ? `${orgs.length} ${noun} found` : `${country}: ${orgs.length} ${noun}`}
              </h3>
              {orgs.length === 0 && (
                <p>Try a shorter word, or choose a country instead.</p>
              )}
              <ul className="notranslate">
                {visible.map((m) => (
                  <li key={m.id}>
                    <strong>{m.name}</strong>
                    <span>{term ? `${m.location}, ${m.country}` : m.location}</span>
                  </li>
                ))}
              </ul>
              {orgs.length > PREVIEW && (
                <button type="button" className="ia-link" onClick={() => setShowAll(!showAll)}>
                  {showAll ? "Show fewer" : `Show all ${orgs.length}`}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MemberMap;
