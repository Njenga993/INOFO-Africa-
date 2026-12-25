import { Link } from "react-router-dom";
import logo from "../assets/Black_Day.png";

const SiteFooter = () => (
  <footer className="ia ia-footer">
    <div className="ia-wrap ia-footer__grid">
      <div>
        <img src={logo} width={1080} height={687} alt="INOFO Africa" loading="lazy" />
        <p>
          Smallholder farmer organisations working with nature to protect soils,
          food and the environment.
        </p>
      </div>
      <nav aria-label="Footer">
        <Link to="/">Home</Link>
        <Link to="/about">Who we are</Link>
        <Link to="/services">Our work</Link>
        <Link to="/membership">Membership</Link>
        <Link to="/resources">Resources</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <address className="notranslate">
        <a href="mailto:info@inofoafrica.org" target="_blank" rel="noopener noreferrer">info@inofoafrica.org</a>
        <span>334-20116, Gilgil, Kenya</span>
      </address>
    </div>
    <div className="ia-wrap ia-footer__base">
      <span>&copy; {Math.max(2027, new Date().getFullYear())} INOFO Africa. All rights reserved.</span>
      <span>
        Translations are automatic, by{" "}
        <a href="https://gtranslate.com" target="_blank" rel="noopener noreferrer">GTranslate</a>
      </span>
      <span>
        Built by <a href="https://njenga993.github.io/kspace/" target="_blank" rel="noopener noreferrer">K-SPACE</a>
      </span>
    </div>
  </footer>
);

export default SiteFooter;
