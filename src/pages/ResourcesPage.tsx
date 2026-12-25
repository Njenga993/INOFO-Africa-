import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import PageIntro from "../components/shared/PageIntro";
import NewsStories from "../components/home/NewsStories";
import heroImg from "../assets/pages/resources.webp";
import conference from "../assets/gallery/organic-conference.webp";
import circle from "../assets/gallery/circle.webp";
import bananas from "../assets/gallery/banana-harvest.webp";
import plot from "../assets/gallery/plot-visit.webp";
import agroecology from "../assets/gallery/agroecology-group.webp";
import notes from "../assets/gallery/workshop-notes.webp";
import lakeside from "../assets/gallery/lakeside.webp";
import homestead from "../assets/gallery/homestead.webp";
import farmWalk from "../assets/gallery/farm-walk.webp";
import greenhouse from "../assets/gallery/greenhouse.webp";
import pavilion from "../assets/gallery/organic-africa-pavilion.webp";
import tree from "../assets/gallery/under-the-tree.webp";

// Captions describe only what each photo shows. Add names, places and dates where INOFO can confirm them.
const gallery = [
  { src: conference, caption: "Delegates at the 5th African Organic Conference, Kigali" },
  { src: bananas, caption: "A farmer harvesting green bananas" },
  { src: pavilion, caption: "The INOFO stand in the Organic Africa Pavilion" },
  { src: tree, caption: "A community meeting under a tree" },
  { src: notes, caption: "Presenting group notes at a workshop" },
  { src: homestead, caption: "Farmers and visitors in discussion at a farmhouse" },
  { src: farmWalk, caption: "Walking through a farm together" },
  { src: agroecology, caption: "Members of an agroecology group with their banner" },
  { src: greenhouse, caption: "Learning outside a greenhouse" },
  { src: plot, caption: "Visiting a freshly dug plot" },
  { src: circle, caption: "A circle of members around the INOFO Africa name" },
  { src: lakeside, caption: "Members and partners by a lake" },
];

const planned = [
  "Interactive training modules with quizzes",
  "Video tutorials in local languages",
  "A mobile app for offline access",
  "A farmer-to-farmer knowledge exchange platform",
  "Seasonal planting calendars by region",
];

const ResourcesPage = () => {
  const resourcesPageBreadcrumbs = [
    { name: "Home", url: "https://www.inofoafrica.org/" },
    { name: "Resources", url: "https://www.inofoafrica.org/resources" },
  ];

  const resourcesPageFaqs = [
    {
      question: "What kind of resources does INOFO Africa offer to organic farmers?",
      answer:
        "INOFO Africa provides educational publications on agroecology, practical guides for organic certification, case studies on sustainable farming practices, market access tools, and our progress gallery showcasing farmer-led initiatives across Africa.",
    },
    {
      question: "How often are new farming resources added?",
      answer:
        "New materials are announced through our newsletter and social media channels, and directly on this Resources page.",
    },
    {
      question: "Can local farming cooperatives contribute their success stories?",
      answer:
        "Yes — INOFO Africa encourages member organizations and cooperatives to submit success stories and case studies for review by our technical committee.",
    },
    {
      question: "Are INOFO Africa's resources available in multiple African languages?",
      answer:
        "We prioritize accessibility by offering key resources in English, French, Portuguese, Swahili, and major regional languages.",
    },
  ];

  const resourcesPageCustomSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Resources & Progress Gallery | INOFO Africa",
    description:
      "Explore INOFO Africa's farming resources and progress gallery, showcasing our work promoting agroecology across Africa.",
    url: "https://www.inofoafrica.org/resources",
    datePublished: "2024-01-01",
    dateModified: new Date().toISOString().split("T")[0],
    publisher: {
      "@type": "Organization",
      "@id": "https://www.inofoafrica.org#organization",
      name: "INOFO Africa",
      url: "https://www.inofoafrica.org",
      logo: "https://www.inofoafrica.org/assets/logo.png",
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": "https://www.inofoafrica.org/resources" },
    image: {
      "@type": "ImageObject",
      url: heroImg,
      width: "1200",
      height: "630",
      caption: "INOFO Africa Resources - Supporting Organic Farmers Across Africa",
    },
  };

  return (
    <>
      <SEO
        title="Resources & Progress Gallery | INOFO Africa - Organic Farming Materials"
        description="Access INOFO Africa's organic farming resources and progress gallery. Explore training materials, market tools, and success stories from across Africa's farming communities."
        keywords={[
          "INOFO Africa Resources",
          "Organic Farming Resources Africa",
          "Farmer Education Materials Africa",
          "Sustainable Agriculture Guides",
          "African Farming Tools",
          "Agroecology Resources",
        ]}
        canonical="https://www.inofoafrica.org/resources"
        image={heroImg}
        type="website"
        breadcrumbs={resourcesPageBreadcrumbs}
        faqData={resourcesPageFaqs}
        customSchema={resourcesPageCustomSchema}
      />

      <main className="ia">
        <PageIntro
          title="News and resources"
          text="Stories, opportunities and photos from organic farmer organisations across Africa."
          photo={heroImg}
          alt="Farmers listening to a guide in a white coat outside a greenhouse"
        />

        <NewsStories full />

        <section className="ia-section ia-section--leaf">
          <div className="ia-wrap">
            <div className="ia-head">
              <h2>From the field</h2>
            </div>
            <ul className="ia-gallery">
              {gallery.map((g) => (
                <li key={g.caption}>
                  <figure>
                    <img src={g.src} alt="" loading="lazy" />
                    <figcaption>{g.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="ia-section">
          <div className="ia-wrap ia-split ia-split--text">
            <div>
              <h2>Resources we are preparing</h2>
              <ul className="ia-list">
                {planned.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Useful links</h2>
              <ul className="ia-list">
                <li>
                  <a href="https://www.inofo.org" target="_blank" rel="noopener noreferrer">
                    INOFO International
                  </a>
                  , our global network
                </li>
                <li>
                  <Link to="/membership">Join INOFO Africa</Link> as an organisation
                </li>
                <li>
                  <Link to="/membership#directory">Search the member directory</Link>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default ResourcesPage;
