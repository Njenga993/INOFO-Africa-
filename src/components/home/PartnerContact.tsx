import { Link } from "react-router-dom";
import feet from "../../assets/home/standing-together.webp";

const PartnerContact = () => (
  <section className="ia-partner">
    <img src={feet} width={1200} height={801} loading="lazy" alt="A circle of people standing around a sheet of paper with INOFO Africa written on it" />
    <div className="ia-partner__text">
      <div>
        <h2>Stand with Africa’s farmers</h2>
        <p className="ia-lead">
          We welcome NGOs, donors, research institutions and ethical businesses that
          share our goals.
        </p>
        <a href="mailto:info@inofoafrica.org?subject=Partnership%20or%20donation" className="ia-btn ia-btn--dark">
          Email us about partnering or donating
        </a>
      </div>
      <div>
        <h3>Talk to the Secretariat</h3>
        <p>
          Questions about membership, events or our work? Write to{" "}
          <a href="mailto:info@inofoafrica.org">info@inofoafrica.org</a> or{" "}
          <Link to="/contact">send a message</Link>.
        </p>
      </div>
    </div>
  </section>
);

export default PartnerContact;
