import { Link } from "react-router-dom";
import chillies from "../../assets/home/drying-chillies.webp";
import garden from "../../assets/home/training-garden.webp";

const work = [
  { title: "Advocacy and policy", text: "Speaking up for land rights, food sovereignty and fair organic policy at national and continental level." },
  { title: "Training", text: "Farmer-led workshops, webinars and guidance on agroecology and organic certification." },
  { title: "Knowledge exchange", text: "Sharing manuals, case studies and indigenous farming practices between farmers." },
  { title: "Farmer forums", text: "Bringing organisations together across borders to learn from each other." },
  { title: "Market access", text: "Helping producer groups reach regional and international markets at fair value." },
  { title: "Mentorship", text: "Linking experienced farmers with emerging groups, women and young people." },
];

const WhatWeDo = () => (
  <section className="ia-section ia-section--flush">
    <div className="ia-wrap">
      <div className="ia-head">
        <h2>What we do with farmers</h2>
      </div>
      <div className="ia-work__photos">
        <img src={garden} width={1200} height={801} loading="lazy" alt="A trainer showing a group of farmers a raised planting bed in a shaded garden" />
        <img src={chillies} width={1100} height={683} loading="lazy" alt="A farmer spreading red chillies on sacking to dry in the sun" />
      </div>
      <ul className="ia-work__list">
        {work.map((w) => (
          <li key={w.title}>
            <h3>{w.title}</h3>
            <p>{w.text}</p>
          </li>
        ))}
      </ul>
      <Link to="/services" className="ia-link">
        See our work in detail
      </Link>
    </div>
  </section>
);

export default WhatWeDo;
