import { Link } from "react-router-dom";
import hero1920 from "../../assets/home/hero-1920.webp";
import hero960 from "../../assets/home/hero-960.webp";

const HeroVoice = () => (
  <section className="ia-hero">
    <img
      className="ia-hero__photo"
      src={hero1920}
      srcSet={`${hero960} 960w, ${hero1920} 1920w`}
      sizes="100vw"
      width={1920}
      height={1153}
      fetchPriority="high"
      alt="Organic farmers in Mali standing in a field with their hands raised"
    />
    <div className="ia-wrap">
      <div className="ia-hero__label">
        <h1>The voice of Africa’s organic farmers</h1>
        <div className="ia-hero__side">
          <p>
            INOFO Africa unites smallholder farmer organisations to defend their
            rights, protect their seed and grow safe food without harmful
            chemicals.
          </p>
          <div className="ia-actions">
            <Link to="/membership" className="ia-btn ia-btn--dark">
              Apply for membership
            </Link>
            <Link to="/contact" className="ia-btn ia-btn--line">
              Partner with us
            </Link>
          </div>
        </div>
      </div>
      <p className="ia-hero__caption">
        Photo: organic producers at a peer evaluation run by member organisation
        AMSD, Mali.
      </p>
    </div>
  </section>
);

export default HeroVoice;
