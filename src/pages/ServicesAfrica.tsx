import { useMemo } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import PageIntro from "../components/shared/PageIntro";
import heroImg from "../assets/pages/services.webp";
import training from "../assets/pages/training-session.webp";

const services = [
  {
    title: "Advocacy and policy",
    description: "We champion organic agriculture at national and continental forums, and stand up for farmer rights and sustainable farming laws.",
    features: ["Land rights for smallholder farmers", "Organic certification standards", "Climate justice policy", "Food sovereignty legislation"],
  },
  {
    title: "Training",
    description: "Farmer-led workshops, webinars and mentorship on sustainable farming techniques and organic certification.",
    features: ["Agroecology workshops", "Organic certification guidance", "Youth leadership in agriculture", "Programmes for women farmers"],
  },
  {
    title: "Knowledge exchange",
    description: "Open technical resources that help African farmers share indigenous practices and modern techniques.",
    features: ["Technical manuals on organic farming", "Case studies from successful farms", "Indigenous farming practices", "Climate adaptation resources"],
  },
  {
    title: "Farmer forums",
    description: "Connecting farmer organisations across borders to work together and share what works.",
    features: ["Continental organic farming forums", "Regional summits", "Cross-border farmer exchanges", "International partnerships"],
  },
  {
    title: "Market access",
    description: "Helping agroecology producer groups reach regional and international markets at fair value.",
    features: ["Regional market access", "Export opportunities", "Fair-trade certification support", "Digital marketing for farmers"],
  },
  {
    title: "Mentorship",
    description: "Linking seasoned farmers with emerging groups through structured mentorship and peer learning.",
    features: ["Technical mentoring by experienced farmers", "Leadership development", "Mentorship for women and young people", "Peer-to-peer learning networks"],
  },
];

const ServicesAfrica = () => {
  const servicesPageBreadcrumbs = useMemo(() => [
    { name: "Home", url: "https://www.inofoafrica.org/" },
    { name: "Services", url: "https://www.inofoafrica.org/services" },
  ], []);

  const servicesPageFaqs = useMemo(() => [
    {
      question: "What specific services does INOFO Africa offer for organic farmer organizations?",
      answer: "INOFO Africa offers six comprehensive services: Advocacy & Policy Engagement, Training & Capacity Building, Knowledge Exchange & Resource Sharing, Networking & Continental Forums, Marketing & Market Access Support, and Mentorship & Peer Exchange Programs.",
    },
    {
      question: "How can African farmer organizations access INOFO Africa's training programs?",
      answer: "Farmer organizations can access our training programs through membership in INOFO Africa. We offer regional training workshops, online webinars, and mentorship programs focused on agroecology, organic certification, climate resilience, and youth leadership development.",
    },
    {
      question: "What market access support does INOFO Africa provide to smallholder organic farmers?",
      answer: "We provide comprehensive market access support including connecting farmers to regional markets, facilitating export opportunities, supporting fair-trade certification, developing digital marketing strategies, and creating direct links between producers and buyers.",
    },
    {
      question: "How does INOFO Africa facilitate knowledge exchange among farmers across Africa?",
      answer: "We facilitate knowledge exchange through our open-source resource library containing technical manuals, case studies, and indigenous farming practices, plus farmer exchange programs, online forums, and regional meetings.",
    },
    {
      question: "What advocacy work does INOFO Africa do for organic farming policies in Africa?",
      answer: "INOFO Africa advocates at national and continental levels by engaging with government agencies, participating in policy dialogues, submitting position papers on land rights and food sovereignty, and representing farmer interests in international forums.",
    },
  ], []);

  const servicesPageCustomSchema = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "INOFO Africa Services - Comprehensive Support for Organic Farming",
    "description": "Complete range of services for African organic farmers including training, advocacy, market access, knowledge exchange, networking, and mentorship programs.",
    "url": "https://www.inofoafrica.org/services",
    "provider": {
      "@type": "Organization",
      "@id": "https://www.inofoafrica.org#organization",
      "name": "INOFO Africa",
      "url": "https://www.inofoafrica.org",
      "logo": "https://www.inofoafrica.org/assets/logo.png",
    },
    "areaServed": { "@type": "Continent", "name": "Africa" },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "INOFO Africa Services Catalog",
      "numberOfItems": services.length,
      "itemListElement": services.map((service, index) => ({
        "@type": "Offer",
        "position": index + 1,
        "itemOffered": {
          "@type": "Service",
          "name": service.title,
          "description": service.description,
        },
      })),
    },
  }), []);

  return (
    <>
      <SEO
        title="Our Services | INOFO Africa - Comprehensive Support for Organic Farmers"
        description="Explore INOFO Africa's complete range of services: advocacy, training, market access, knowledge exchange, networking, and mentorship programs for organic farmers across Africa."
        canonical="https://www.inofoafrica.org/services"
        keywords={[
          "INOFO Africa services",
          "organic farming services Africa",
          "farmer training programs Africa",
          "agricultural policy advocacy Africa",
          "knowledge exchange for farmers",
          "agroecology training Africa",
          "organic certification support Africa",
          "farmer network Africa",
          "market access for smallholder farmers",
          "sustainable agriculture services",
        ]}
        image="https://www.inofoafrica.org/assets/inofo-services-share.jpg"
        type="website"
        breadcrumbs={servicesPageBreadcrumbs}
        faqData={servicesPageFaqs}
        customSchema={servicesPageCustomSchema}
      />

      <main className="ia">
        <PageIntro
          title="Six ways we work with farmers"
          text="From policy forums to the field, each service tackles a specific challenge facing organic farmers across Africa."
          photo={heroImg}
          alt="Farmers listening to an explanation beside a freshly dug plot"
        />

        <section className="ia-section">
          <ul className="ia-wrap ia-services">
            {services.map((s) => (
              <li key={s.title}>
                <h2>{s.title}</h2>
                <p className="ia-lead">{s.description}</p>
                <ul>
                  {s.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section className="ia-section ia-section--leaf">
          <div className="ia-wrap ia-split">
            <div>
              <h2>Training shaped by your region</h2>
              <p>
                We partner with local agricultural hubs to run training in person and
                online, focused on sustainable practices and climate resilience.
              </p>
              <p>
                Sessions are practical and hands-on, led by experienced farmers, with a
                curriculum adapted to each region.
              </p>
              <a href="mailto:info@inofoafrica.org?subject=Training%20enquiry" className="ia-btn ia-btn--dark">
                Email us about training
              </a>
            </div>
            <img src={training} width={1100} height={734} loading="lazy" alt="Participants working around a table during a training session" />
          </div>
        </section>

        <section className="ia-section ia-closing">
          <div className="ia-wrap">
            <h2>Work with us as a member, partner or donor</h2>
            <div className="ia-actions">
              <Link to="/membership" className="ia-btn ia-btn--dark">
                Apply for membership
              </Link>
              <Link to="/contact" className="ia-btn ia-btn--line">
                Partner with us
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default ServicesAfrica;
