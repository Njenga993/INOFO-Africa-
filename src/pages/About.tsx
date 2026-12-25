import { useMemo } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import PageIntro from "../components/shared/PageIntro";
import Governance from "../components/shared/Governance";
import Leaders from "../components/shared/Leaders";
import heroImg from "../assets/pages/about.webp";
import meeting from "../assets/pages/community-meeting.webp";
import harvest from "../assets/pages/banana-harvest.webp";

const pillars = [
  { title: "Farmer empowerment", text: "Strengthening cooperatives, local food systems and rural economies through capacity building and farmer-led governance." },
  { title: "Care for land and biodiversity", text: "Safeguarding soil, water, biodiversity and traditional ecological knowledge through agroecology." },
  { title: "Policy and farmer voice", text: "Advocating for policies that support smallholders, young people and women-led movements, nationally and across the continent." },
  { title: "Solidarity and exchange", text: "Connecting grassroots farmers with regional and international allies to amplify their innovations and rights." },
];

const AboutUsAfrica = () => {
  const aboutPageBreadcrumbs = useMemo(
    () => [
      { name: "Home", url: "https://www.inofoafrica.org/" },
      { name: "About Us", url: "https://www.inofoafrica.org/about" },
    ],
    []
  );

  const aboutPageFaqs = useMemo(
    () => [
      {
        question: "What is the governance structure and leadership of INOFO Africa?",
        answer:
          "INOFO Africa operates with a four-tier governance structure: 1) African General Assembly at community level, 2) African Council of Convenors representing each country, 3) Executive Committee with 5 sub-regional representatives, and 4) Secretariat led by the Executive Director.",
      },
      {
        question: "When was INOFO Africa established and what is its mission?",
        answer:
          "INOFO Africa was formed in 2008 as the continental branch of the global INOFO network. Our mission is to unite indigenous organic farmers across Africa to promote agroecology, food sovereignty, and farmer-led governance across 20+ African countries.",
      },
      {
        question: "What are the core strategic pillars of INOFO Africa's work?",
        answer:
          "Our work is built on four strategic pillars: Community Resilience through farmer empowerment, Ecological Stewardship of biodiversity and traditional knowledge, Policy Advocacy for farmer rights, and Global Solidarity connecting African farmers with international networks.",
      },
      {
        question: "How many countries does INOFO Africa operate in across Africa?",
        answer:
          "INOFO Africa has active presence in over 20 African countries with national chapters and farmer organizations, spanning East, West, Southern, Central, and North Africa.",
      },
      {
        question: "What is INOFO Africa's approach to organic farming in Africa?",
        answer:
          "We promote an African-led organic farming approach that blends traditional ecological knowledge with modern agroecology, prioritizing seed sovereignty, soil conservation, and climate resilience.",
      },
      {
        question: "How can farmers or organizations connect with INOFO Africa?",
        answer:
          "Farmers and organizations can connect through our regional chapters, membership program, or by contacting our Secretariat directly.",
      },
    ],
    []
  );

  const aboutPageCustomSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About INOFO Africa | Our Mission, Leadership & Continental Governance",
      description:
        "Discover INOFO Africa's mission, governance structure, and leadership team. Learn how we unite indigenous organic farmers across 20+ African countries to promote agroecology, food sovereignty, and sustainable agriculture.",
      url: "https://www.inofoafrica.org/about",
      mainEntityOfPage: { "@type": "WebPage", "@id": "https://www.inofoafrica.org/about" },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: heroImg,
        width: "1200",
        height: "630",
        caption: "INOFO Africa - Uniting Organic Farmers Across the Continent",
      },
      datePublished: "2008-01-01",
      dateModified: new Date().toISOString().split("T")[0],
      publisher: {
        "@type": "Organization",
        "@id": "https://www.inofoafrica.org#organization",
        name: "INOFO Africa",
        alternateName: "Indigenous Organic Farmers Federation of Africa",
        url: "https://www.inofoafrica.org",
        logo: "https://www.inofoafrica.org/assets/logo.png",
        description:
          "The continental body representing indigenous organic farmers across Africa, advocating for agroecology, food sovereignty, and farmer-led governance.",
        foundingDate: "2008",
        foundingLocation: "Africa",
        knowsAbout: [
          "Agroecology Africa",
          "Seed Sovereignty",
          "Organic Farming Africa",
          "Food Sovereignty",
          "Farmer-Led Governance",
          "Climate Resilient Agriculture",
        ],
        sameAs: [
          "https://facebook.com/inofoafrica",
          "https://twitter.com/inofoafrica",
          "https://linkedin.com/company/inofoafrica",
          "https://instagram.com/inofoafrica",
          "https://youtube.com/@inofoafrica",
        ],
        areaServed: { "@type": "Continent", name: "Africa" },
      },
    }),
    []
  );

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "INOFO Africa",
    alternateName: "Indigenous Organic Farmers Federation of Africa",
    description:
      "Continental network of indigenous organic farmer organizations promoting agroecology and food sovereignty across Africa",
    url: "https://www.inofoafrica.org",
    logo: "https://www.inofoafrica.org/assets/logo.png",
    foundingDate: "2008",
    foundingLocation: "Africa",
  };

  return (
    <>
      <SEO
        title="About INOFO Africa | Our Mission, Leadership & Continental Governance"
        description="Discover INOFO Africa's mission, governance structure, and leadership team. Learn how we unite indigenous organic farmers across 20+ African countries to promote agroecology, food sovereignty, and sustainable agriculture."
        canonical="https://www.inofoafrica.org/about"
        keywords={[
          "About INOFO Africa",
          "INOFO Africa mission",
          "African organic farmers organization",
          "Agroecology Africa leadership",
          "African farmer federation governance",
          "Food sovereignty Africa organization",
          "Indigenous organic farming network",
        ]}
        image="https://www.inofoafrica.org/assets/inofo-about-share.jpg"
        type="website"
        breadcrumbs={aboutPageBreadcrumbs}
        faqData={aboutPageFaqs}
        customSchema={aboutPageCustomSchema}
      />

      <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>

      <main className="ia">
        <PageIntro
          title="Farmers leading farmers"
          text="INOFO Africa is a farmer-led federation of organic farmer organisations, rooted in agroecology and local knowledge."
          photo={heroImg}
          alt="Seven INOFO Africa members standing arm in arm outside an earthen building"
        />

        <section className="ia-section">
          <div className="ia-wrap ia-split">
            <div>
              <h2>Our journey since 2008</h2>
              <p>
                We were formed in 2008 under the global INOFO umbrella, and have grown
                into an autonomous continental coalition with members in over 20
                African countries.
              </p>
              <p>
                Through training, policy advocacy and regional programmes, we support
                smallholder farmers to reclaim their seed systems, strengthen local
                markets and withstand a changing climate.
              </p>
              <p>
                We bring together farmer organisations, NGOs and grassroots movements
                committed to agroecology, sustainable livelihoods and food sovereignty.
              </p>
            </div>
            <img src={meeting} width={1000} height={750} loading="lazy" alt="Community members sitting in a circle under a tree during a meeting" />
          </div>
        </section>

        <section className="ia-section ia-section--flush">
          <div className="ia-wrap ia-split ia-split--flip">
            <div>
              <h2>Why we farm organic</h2>
              <p>
                Organic farming in Africa is a people-powered response to food
                insecurity, tired soils and economic marginalisation. By blending
                traditional knowledge with agroecology, our farmers restore
                ecosystems, protect biodiversity and build livelihoods that can
                withstand climate shocks.
              </p>
              <p>
                We put local seed systems, farmer sovereignty and fair market access
                first, so that smallholders benefit rather than extractive value
                chains.
              </p>
            </div>
            <img className="ia-split__tall" src={harvest} width={1000} height={924} loading="lazy" alt="A farmer harvesting a large bunch of green bananas in her field" />
          </div>
          <div className="ia-wrap">
            <dl className="ia-values">
              {pillars.map((p) => (
                <div key={p.title}>
                  <dt>{p.title}</dt>
                  <dd>{p.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Governance />
        <Leaders />

        <section className="ia-section ia-closing">
          <div className="ia-wrap">
            <h2>Is your organisation part of the network?</h2>
            <div className="ia-actions">
              <Link to="/membership" className="ia-btn ia-btn--dark">
                Apply for membership
              </Link>
              <Link to="/membership#directory" className="ia-link">
                Search the member directory
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default AboutUsAfrica;
