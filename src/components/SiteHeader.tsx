import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import LanguagePicker from "./LanguagePicker";
import logo from "../assets/Black_Day.png";

const links = [
  { to: "/about", label: "Who we are" },
  { to: "/services", label: "Our work" },
  { to: "/resources", label: "Resources" },
  { to: "/contact", label: "Contact" },
];

const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setOpen(false);
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="ia ia-header">
      <div className="ia-wrap ia-header__row">
        <Link to="/" className="ia-header__logo">
          <img src={logo} width={1080} height={687} alt="INOFO Africa, home" />
        </Link>
        <LanguagePicker />
        <button
          type="button"
          className="ia-header__toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "ia-nav is-open" : "ia-nav"} aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to}>
              {l.label}
            </NavLink>
          ))}
          <NavLink to="/membership" className="ia-btn ia-btn--dark">
            Membership
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default SiteHeader;
