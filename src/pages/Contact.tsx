import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import PageIntro from "../components/shared/PageIntro";
import heroImg from "../assets/pages/contact.webp";
import visit from "../assets/pages/farm-visit.webp";

const contacts = [
  { title: "General enquiries", text: "Questions about our work, events and impact.", email: "info@inofoafrica.org", reply: "2 to 3 business days" },
  { title: "Membership", text: "How to join, or progress on an application.", email: "membership@inofoafrica.org", reply: "3 to 5 business days" },
  { title: "Partnerships", text: "Working together on sustainable agriculture projects.", email: "partnerships@inofoafrica.org", reply: "1 to 2 business days" },
  { title: "Media", text: "Interviews, photos and press questions.", email: "media@inofoafrica.org", reply: "24 to 48 hours" },
];

const gifts = [
  { amount: "$25", text: "provides indigenous seeds for one farmer" },
  { amount: "$50", text: "helps fund an agroecology training workshop" },
  { amount: "$100", text: "supports the organic certification process" },
];

const socials = [
  { name: "Facebook", url: "https://facebook.com/inofoafrica" },
  { name: "X (Twitter)", url: "https://twitter.com/inofoafrica" },
  { name: "LinkedIn", url: "https://linkedin.com/company/inofoafrica" },
  { name: "Instagram", url: "https://instagram.com/inofoafrica" },
  { name: "YouTube", url: "https://youtube.com/@inofoafrica" },
];

const ContactSection = () => {

  // --- SEO CONFIGURATION ---

  const contactPageBreadcrumbs = [
    { name: "Home", url: "https://www.inofoafrica.org/" },
    { name: "Contact", url: "https://www.inofoafrica.org/contact" },
  ];

  const contactPageFaqs = [
    {
      question: "How quickly does INOFO Africa respond to inquiries?",
      answer:
        "We strive to respond to all inquiries within 2-3 business days. For urgent partnership or media inquiries, please email us directly for a faster response.",
    },
    {
      question: "What types of partnerships does INOFO Africa seek with organizations?",
      answer:
        "INOFO Africa welcomes partnerships with NGOs, research institutions, government agencies, corporate social responsibility programs, and development organizations focused on agroecology, farmer empowerment, food sovereignty, and sustainable agriculture across Africa.",
    },
    {
      question: "How can farmers or farmer organizations join INOFO Africa's network?",
      answer:
        "Farmers and farmer organizations can join by emailing our membership team or contacting our regional coordinators. Membership is open to all farmer-led organizations practicing or transitioning to organic farming in Africa.",
    },
    {
      question: "Where are INOFO Africa's regional offices located across Africa?",
      answer:
        "INOFO Africa has regional presence in East Africa (Kenya), West Africa (Ghana), Southern Africa (Zimbabwe), and Central Africa (Cameroon). Our continental secretariat coordinates activities across all regions.",
    },
    {
      question: "How are donations to INOFO Africa used to support African farmers?",
      answer:
        "Donations directly support farmer-led initiatives including training programs, seed distribution, organic certification support, market access development, climate resilience projects, and advocacy for farmer rights across Africa.",
    },
  ];

  const organizationContactPoints = [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: "info@inofoafrica.org",
      areaServed: "Africa",
      availableLanguage: ["English", "French", "Portuguese", "Swahili"],
    },
    {
      "@type": "ContactPoint",
      contactType: "partnerships",
      email: "partnerships@inofoafrica.org",
      areaServed: "Africa",
      availableLanguage: ["English", "French"],
      description: "For partnership and collaboration inquiries",
    },
    {
      "@type": "ContactPoint",
      contactType: "membership",
      email: "membership@inofoafrica.org",
      areaServed: "Africa",
      availableLanguage: ["English", "French", "Portuguese"],
      description: "For farmer organization membership applications",
    },
    {
      "@type": "ContactPoint",
      contactType: "media inquiries",
      email: "media@inofoafrica.org",
      areaServed: "Africa",
      availableLanguage: ["English", "French"],
      description: "For press and media related questions",
    },
  ];

  const contactPageCustomSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact INOFO Africa - Get in Touch with African Organic Farmers Network",
    description:
      "Contact INOFO Africa for partnerships, membership inquiries, donations, or questions about organic farming across Africa.",
    url: "https://www.inofoafrica.org/contact",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://www.inofoafrica.org/contact",
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: heroImg,
      width: "1200",
      height: "630",
      caption: "Contact INOFO Africa - Connecting with African Organic Farmers",
    },
    datePublished: "2024-01-01",
    dateModified: new Date().toISOString().split("T")[0],
    publisher: {
      "@type": "Organization",
      "@id": "https://www.inofoafrica.org#organization",
      name: "INOFO Africa",
      url: "https://www.inofoafrica.org",
      logo: "https://www.inofoafrica.org/assets/logo.png",
      description:
        "The continental body representing indigenous organic farmers across Africa, advocating for agroecology, food sovereignty, and farmer-led governance.",
      contactPoint: organizationContactPoints,
      sameAs: [
        "https://facebook.com/inofoafrica",
        "https://twitter.com/inofoafrica",
        "https://linkedin.com/company/inofoafrica",
        "https://instagram.com/inofoafrica",
        "https://youtube.com/@inofoafrica",
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "P.O. Box 334",
        addressLocality: "Gilgil",
        postalCode: "20116",
        addressCountry: "KE",
      },
    },
    about: {
      "@type": "Thing",
      name: "Organic Farming Support in Africa",
      description: "Supporting organic farmer organizations and sustainable agriculture initiatives across Africa",
    },
    audience: {
      "@type": "Audience",
      audienceType: ["Farmers", "Agricultural Organizations", "Development Partners", "Researchers", "Policy Makers", "Donors", "Media"],
    },
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "INOFO Africa",
    description: "Continental network of organic farmer organizations in Africa",
    url: "https://www.inofoafrica.org",
    email: "info@inofoafrica.org",
    address: {
      "@type": "PostalAddress",
      streetAddress: "P.O. Box 334",
      addressLocality: "Gilgil",
      postalCode: "20116",
      addressCountry: "KE",
    },
    openingHours: "Mo-Fr 08:00-17:00",
    priceRange: "Free services for member farmers",
    areaServed: [
      { "@type": "Country", name: "Kenya" },
      { "@type": "Country", name: "Ghana" },
      { "@type": "Country", name: "Zimbabwe" },
      { "@type": "Country", name: "Cameroon" },
      { "@type": "Continent", name: "Africa" },
    ],
  };


  return (
    <>
      <SEO
        title="Contact INOFO Africa | Get in Touch with African Organic Farmers Network"
        description="Contact INOFO Africa for partnerships, membership, donations, or questions about organic farming across Africa. Support farmer-led agroecology, food sovereignty, and sustainable agriculture initiatives throughout the continent."
        keywords={[
          "contact INOFO Africa",
          "INOFO Africa email",
          "organic farming Africa contact",
          "agroecology Africa contact",
          "African farmer organizations contact",
          "partnerships INOFO Africa",
          "membership INOFO Africa",
          "donate to African farmers",
          "support organic farming Africa",
          "food sovereignty Africa contact",
        ]}
        canonical="https://www.inofoafrica.org/contact"
        image="https://www.inofoafrica.org/assets/inofo-contact-share.jpg"
        type="website"
        breadcrumbs={contactPageBreadcrumbs}
        faqData={contactPageFaqs}
        customSchema={contactPageCustomSchema}
      />

      <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>

      <main className="ia">
        <PageIntro
          title="Talk to us"
          text="Write to the right team and you will get a faster answer."
          photo={heroImg}
          alt="Three people in conversation at a conference"
        />

        <section className="ia-section">
          <ul className="ia-wrap ia-contacts">
            {contacts.map((c) => (
              <li key={c.title}>
                <h2>{c.title}</h2>
                <p>{c.text}</p>
                <a href={`mailto:${c.email}`}>{c.email}</a>
                <p className="ia-meta">Usual reply time: {c.reply}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="donate" className="ia-partner">
          <img src={visit} width={1000} height={750} loading="lazy" alt="Two women smiling outside a thatched house, one holding a basket" />
          <div className="ia-partner__text">
            <div>
              <h2>Support Africa’s organic farmers</h2>
              <dl className="ia-gifts">
                {gifts.map((g) => (
                  <div key={g.amount}>
                    <dt>{g.amount}</dt>
                    <dd>{g.text}</dd>
                  </div>
                ))}
              </dl>
              <a href="mailto:info@inofoafrica.org?subject=Donation" className="ia-btn ia-btn--dark">
                Email us to donate
              </a>
              <p className="ia-gifts__note">Online donations are not open yet.</p>
            </div>
          </div>
        </section>

        <section className="ia-section">
          <div className="ia-wrap ia-split ia-split--text">
            <div>
              <h2>Find us</h2>
              <p>
                Our Secretariat is in Kenya. Post reaches us at 334-20116, Gilgil,
                Kenya.
              </p>
              <p>
                For a contact person in your country, see our{" "}
                <Link to="/about#convenors">National Convenors</Link>.
              </p>
            </div>
            <div>
              <h2>Follow us</h2>
              <ul className="ia-list">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default ContactSection;
