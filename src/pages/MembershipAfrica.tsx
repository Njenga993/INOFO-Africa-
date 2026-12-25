import { useMemo } from "react";
import SEO from "../components/SEO";
import PageIntro from "../components/shared/PageIntro";
import JoinSteps from "../components/home/JoinSteps";
import MemberMap from "../components/home/MemberMap";
import heroImg from "../assets/pages/membership.webp";

const types = [
  {
    title: "Organisational partner",
    who: "For legally registered, farmer-led organisations, cooperatives and associations practising organic agriculture.",
    price: "USD 10, paid once",
    benefits: ["Full voting rights in INOFO Africa governance", "Access to continental policy advocacy platforms", "Capacity-building training programmes", "Peer learning and farmer exchanges", "Market access and organic certification support", "Access to the technical resource library"],
  },
  {
    title: "Affiliate partner",
    who: "For researchers, businesses, NGOs and supporters contributing to organic farming in Africa.",
    price: "Free",
    benefits: ["Invitations to partner events and forums", "Quarterly newsletter and research reports", "Networking with farmer organisations", "Brand visibility on INOFO platforms", "Research collaboration opportunities", "Recognition as an organic agriculture supporter"],
  },
];

const MembershipAfrica = () => {
  const membershipPageBreadcrumbs = useMemo(
    () => [
      { name: "Home", url: "https://www.inofoafrica.org/" },
      { name: "Membership", url: "https://www.inofoafrica.org/membership" },
    ],
    []
  );

  const membershipPageFaqs = useMemo(
    () => [
      {
        question: "Who is eligible to join INOFO Africa as a member?",
        answer:
          "INOFO Africa membership is open to legally registered farmers' organisations, groups, or associations (OFOs) across Africa that practice or are transitioning to organic agriculture and agroecology. Individual farmers join through their local farmer organisations.",
      },
      {
        question: "What is the step-by-step process to become an INOFO Africa member?",
        answer:
          "1) Verify eligibility as a registered farmer organisation practicing organic agriculture. 2) Submit an Expression of Interest (EOI) form in English, French, or Portuguese. 3) Pay the one-time membership fee of USD 10 to your National Chapter. 4) Receive official membership certificate and network access.",
      },
      {
        question: "What are the main differences between Organisational Partners and Affiliate Partners?",
        answer:
          "Organisational Partners are farmer-led organisations who receive full voting rights, policy advocacy access, and capacity-building opportunities. Affiliate Partners are researchers, businesses, NGOs, and supporters who gain access to events and networking but do not have voting rights.",
      },
      {
        question: "How much does INOFO Africa membership cost and what does it include?",
        answer:
          "A one-time membership fee of USD 10 provides lifetime access to INOFO Africa's continental network, including a membership certificate, policy advocacy access, training programs, and networking events.",
      },
      {
        question: "Can international organisations or businesses outside Africa join?",
        answer:
          "Yes — international organisations, research institutions, and businesses supporting organic agriculture in Africa can join as Affiliate Partners.",
      },
      {
        question: "How long does the membership approval process take?",
        answer:
          "Applications are typically processed within 2-3 weeks after complete submission of the Expression of Interest form.",
      },
    ],
    []
  );

  const membershipPageCustomSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Membership & Affiliates | Join INOFO Africa's Continental Organic Farmer Network",
      description:
        "Become a member or affiliate of INOFO Africa - the leading continental network for organic farmer organizations across Africa.",
      url: "https://www.inofoafrica.org/membership",
      mainEntityOfPage: { "@type": "WebPage", "@id": "https://www.inofoafrica.org/membership" },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: heroImg,
        width: "1200",
        height: "630",
        caption: "INOFO Africa Membership - Join Our Continental Organic Farmer Network",
      },
      datePublished: "2024-01-01",
      dateModified: new Date().toISOString().split("T")[0],
      publisher: {
        "@type": "Organization",
        "@id": "https://www.inofoafrica.org#organization",
        name: "INOFO Africa",
        url: "https://www.inofoafrica.org",
        logo: "https://www.inofoafrica.org/assets/logo.png",
        sameAs: [
          "https://facebook.com/inofoafrica",
          "https://twitter.com/inofoafrica",
          "https://linkedin.com/company/inofoafrica",
          "https://instagram.com/inofoafrica",
          "https://youtube.com/@inofoafrica",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "membership inquiries",
            email: "membership@inofoafrica.org",
            availableLanguage: ["English", "French", "Portuguese", "Swahili"],
            areaServed: "Africa",
          },
        ],
      },
      offers: [
        {
          "@type": "Offer",
          name: "INOFO Africa Organizational Partners Membership",
          description: "Full membership for farmer-led organizations with voting rights and continental networking.",
          price: "10",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "INOFO Africa Affiliate Partner Membership",
          description: "Supporting membership for researchers, businesses, and organizations.",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
      ],
      areaServed: { "@type": "Continent", name: "Africa" },
    }),
    []
  );

  return (
    <>
      <SEO
        title="Membership & Affiliates | Join INOFO Africa's Continental Organic Farmer Network"
        description="Join INOFO Africa as a member or affiliate. Choose between Organizational Partners for farmer organizations or Affiliate Partners for supporters. Access continental networking, training, and market opportunities across Africa."
        canonical="https://www.inofoafrica.org/membership"
        keywords={[
          "INOFO Africa membership",
          "organic farmer organization membership",
          "African farmer network join",
          "agroecology membership Africa",
          "farmer cooperative registration",
          "sustainable agriculture membership",
        ]}
        image="https://www.inofoafrica.org/assets/inofo-membership-share.jpg"
        type="website"
        breadcrumbs={membershipPageBreadcrumbs}
        faqData={membershipPageFaqs}
        customSchema={membershipPageCustomSchema}
      />

      <main className="ia">
        <PageIntro
          title="Join Africa’s organic farmer network"
          text="Membership gives your organisation a vote, a voice in policy, and training and market support."
          photo={heroImg}
          alt="Farmers and visitors in discussion in the yard of a farmhouse"
        >
          <a href="#apply" className="ia-btn ia-btn--dark">
            See how to apply
          </a>
        </PageIntro>

        <section className="ia-section">
          <div className="ia-wrap">
            <div className="ia-head">
              <h2>Two ways to join</h2>
            </div>
            <div className="ia-types">
              {types.map((t) => (
                <article key={t.title}>
                  <h3>{t.title}</h3>
                  <p className="ia-types__price">{t.price}</p>
                  <p>{t.who}</p>
                  <ul>
                    {t.benefits.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  {t.price === "Free" && (
                    <a href="mailto:membership@inofoafrica.org?subject=Affiliate%20partner" className="ia-link">
                      Email us to join as an affiliate
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <JoinSteps showCompareLink={false} />

        <section className="ia-section">
          <div className="ia-wrap ia-convenors">
            <div className="ia-head">
              <h2>Questions about joining</h2>
              <p className="ia-lead">
                Need help applying, or registering several organisations at once? Write
                to{" "}
                <a href="mailto:membership@inofoafrica.org">membership@inofoafrica.org</a>.
              </p>
            </div>
            <div>
              {membershipPageFaqs.map((f) => (
                <details key={f.question}>
                  <summary>
                    <strong>{f.question}</strong>
                  </summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <div id="directory">
          <MemberMap searchable />
        </div>
      </main>
    </>
  );
};

export default MembershipAfrica;
