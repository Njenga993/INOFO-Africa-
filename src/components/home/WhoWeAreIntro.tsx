import { Link } from "react-router-dom";
import produce from "../../assets/home/produce.webp";

const values = [
  { title: "Farmer-centred", text: "Organic farmers are at the heart of everything we do." },
  { title: "Collaboration", text: "We work together for greater impact." },
  { title: "Equity", text: "We are committed to ecological balance and fairness." },
  { title: "Transparency", text: "We are open and honest in all our dealings." },
];

const WhoWeAreIntro = () => (
  <section className="ia-section">
    <div className="ia-wrap ia-who">
      <img
        className="ia-who__photo"
        src={produce}
        width={900}
        height={948}
        loading="lazy"
        alt="Three women farmers holding maize, beans and leafy greens from their harvest"
      />
      <div>
        <h2>More than 500,000 farmers in over 20 countries, led by farmers since 2008</h2>
        <p className="ia-lead">
          We are smallholder, farmer-owned organisations connecting farmer wisdom
          and indigenous knowledge across Africa’s diverse landscapes.
        </p>
        <dl className="ia-purpose">
          <div>
            <dt>Our mission</dt>
            <dd>
              Empowering farming communities in Africa in organic agriculture for a
              just transition towards sustainable food systems.
            </dd>
          </div>
          <div>
            <dt>Our vision</dt>
            <dd>
              Improved livelihoods and healthy, resilient environments for future
              generations.
            </dd>
          </div>
        </dl>
        <Link to="/about" className="ia-link">
          Meet our leaders and see how we are governed
        </Link>
      </div>
    </div>
    <div className="ia-wrap">
      <dl className="ia-values">
        {values.map((v) => (
          <div key={v.title}>
            <dt>{v.title}</dt>
            <dd>{v.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default WhoWeAreIntro;
