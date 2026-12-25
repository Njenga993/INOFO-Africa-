import { Link } from "react-router-dom";
import conference from "../../assets/home/conference.webp";
import ocfcu from "../../assets/home/ocfcu-25.webp";
import bootcamp from "../../assets/home/seed-bootcamp.webp";

// `full` is the Resources page version: it adds older notices and drops the link to itself.
const NewsStories = ({ full = false }: { full?: boolean }) => (
  <section className="ia-section">
    <div className="ia-wrap">
      <div className="ia-head">
        <h2>News from the network</h2>
      </div>
      <div className="ia-news">
        <article className="ia-news__lead">
          <img src={conference} width={1200} height={800} loading="lazy" alt="Delegates working around a table at a conference" />
          <h3>INOFO Africa at the 5th African Organic Conference</h3>
          <p className="ia-meta">Kigali, Rwanda, 12 to 15 December 2023</p>
          <p>
            Over 500 participants from 40 countries met to discuss the future of
            organic agriculture in Africa. Our delegation spoke on seed
            sovereignty and climate-resilient farming.
          </p>
        </article>
        <article className="ia-news__item">
          <img src={ocfcu} width={480} height={720} loading="lazy" alt="Poster marking the 25th anniversary of OCFCU" />
          <div>
            <h3>Oromia Coffee Farmers’ Cooperative Union marks 25 years</h3>
            <p className="ia-meta">Oromia, Ethiopia</p>
            <p>
              Founded in 1999 with 34 cooperatives, the union now brings together
              around 400 and supports over 500,000 coffee farmers.
            </p>
          </div>
        </article>
        <article className="ia-news__item">
          <img src={bootcamp} width={560} height={792} loading="lazy" alt="Poster for the 4th Seed Boot Camp" />
          <div>
            <h3>Seed Bootcamp scholarships for Rwanda and Ethiopia</h3>
            <p className="ia-meta">Seed Savers Network, Kenya, 13 to 26 April 2026</p>
            <p>
              With Seed Savers Network, we offered sponsored places on a two-week
              training in seed saving, agroecology and community empowerment.
            </p>
          </div>
        </article>
        {full && (
          <article className="ia-news__notice">
            <h3>National Convenors’ Meeting</h3>
            <p className="ia-meta">Online, 29 June 2026</p>
            <p>
              Convenors were invited to discuss continental coordination,
              regional updates and priorities for farmer-led governance.
            </p>
          </article>
        )}
      </div>
      {!full && (
        <Link to="/resources" className="ia-link">
          See all news and resources
        </Link>
      )}
    </div>
  </section>
);

export default NewsStories;
