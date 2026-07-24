"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const heroSlides = [
  {
    image: "/images/hero-law.png",
    eyebrow: "SPONSORSHIP AND MIGRATION LAW UK",
    title: <>SAM LAWYERS UK</>,
    copy: "Clear UK immigration advice for sponsors, workers, families, and individuals planning their next step.",
    side: <>GUIDANCE FOR<br />SPONSORSHIP<br /><strong>AND<br />MIGRATION</strong></>,
    variant: "private",
  },
  {
    image: "",
    eyebrow: "REGULATED ADVICE",
    title: <>IMMIGRATION<br />ADVICE AUTHORITY</>,
    copy: "SAM Lawyers UK is regulated by the Immigration Advice Authority (IAA).",
    side: null,
    variant: "news",
  },
  {
    image: "/images/people-law.png",
    eyebrow: "UK MIGRATION SUPPORT",
    title: <>SPONSORSHIP<br />AND VISAS</>,
    copy: "Practical help with sponsor licence matters, skilled worker routes, compliance, and personal immigration questions.",
    side: null,
    variant: "family",
  },
];

const insightCards = [
  {
    tone: "lime",
    label: "SERVICE",
    title: "Sponsor licence applications",
    copy: "Support for employers preparing sponsor licence applications and related Home Office requirements.",
  },
  {
    tone: "blue",
    image: "/images/event-london.png",
    label: "SERVICE",
    title: "Skilled Worker sponsorship",
    copy: "Guidance for sponsors and applicants navigating certificates of sponsorship, roles, and eligibility.",
  },
  {
    tone: "rust",
    label: "COMPLIANCE",
    title: "Sponsor duties and audits",
    copy: "Advice on record keeping, reporting duties, and readiness for Home Office compliance checks.",
  },
  {
    tone: "health",
    image: "/images/people-law.png",
    label: "SERVICE",
    title: "Family and personal visas",
    copy: "Support for individuals and families dealing with UK visa applications and migration planning.",
  },
  {
    tone: "privacy",
    label: "ADVICE",
    title: "Clear next steps",
    copy: "Straightforward advice on options, evidence, timelines, and the documents needed to move forward.",
  },
  {
    tone: "zocdoc",
    image: "/images/hero-law.png",
    label: "CONTACT",
    title: "SamLawUK@gmail.com",
    copy: "Email SAM Lawyers UK to make an enquiry or arrange an initial conversation.",
  },
  {
    tone: "markets",
    label: "DOMAIN",
    title: "SamLawUK.com",
    copy: "The preferred online home for SAM Lawyers UK, with SamLawUK.co.uk as an option.",
  },
  {
    tone: "policy",
    image: "/images/event-london.png",
    label: "REGULATION",
    title: "Regulated by the IAA",
    copy: "Immigration advice delivered under the Immigration Advice Authority regulatory framework.",
  },
];

const navItems = ["About", "Services", "Regulation", "Contact", "Email"];

function Arrow() {
  return <span className="arrow" aria-hidden="true">⟶</span>;
}

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [mega, setMega] = useState<string | null>(null);
  const [cardOffset, setCardOffset] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setSlide((v) => (v + 1) % heroSlides.length), 7000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("show")),
      { threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const current = heroSlides[slide];

  return (
    <>
      <header className="header" onMouseLeave={() => setMega(null)}>
        <a href="#home" className="logo textLogo" aria-label="SAM Lawyers UK home">
          <strong>SAM</strong><span>Lawyers UK</span>
        </a>
        <nav aria-label="Primary navigation">
          {navItems.map((item, i) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onMouseEnter={() => i === 1 || i === 2 ? setMega(item) : setMega(null)}
            >
              {item}{i === 1 || i === 2 ? <span>⌄</span> : null}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button className="globe" aria-label="Change language">◎</button>
          <button className="magnify" aria-label="Search" onClick={() => setSearch(true)} />
          <button className="hamburger" aria-label="Menu" onClick={() => setMenu(!menu)}><i /><i /></button>
        </div>
        <div className={`megaMenu ${mega ? "open" : ""}`} onMouseEnter={() => mega && setMega(mega)}>
          {(mega === "Services" || mega === "Regulation") && <>
            <div className="megaList">
              <p>{mega}</p>
              {(mega === "Services"
                ? ["Sponsor Licence Applications", "Skilled Worker Visas", "Sponsor Compliance", "Business Immigration", "Family Visas", "Personal Migration Advice", "Document Review", "Application Strategy"]
                : ["Immigration Advice Authority", "Regulated Immigration Advice", "Client Care", "Confidential Enquiries", "Evidence and Compliance", "Professional Standards"]
              ).map((item) => <a href="#" key={item}>{item}</a>)}
              <a className="viewAll" href="#">VIEW ALL {mega.toUpperCase()} <Arrow /></a>
            </div>
            <div className="megaCases">
              <p>COMMON ENQUIRIES</p>
              {[
                ["/images/hero-law.png", "Employers", "Help with sponsor licence applications and ongoing compliance"],
                ["/images/event-london.png", "Skilled Workers", "Advice on sponsored work routes and supporting documents"],
                ["/images/people-law.png", "Families", "Practical guidance for family and personal immigration matters"],
              ].map(([src, label, title]) => <a className="megaCase" href="#" key={label}>
                <Image unoptimized src={src} alt="" width={167} height={161} />
                <span><b>{label}</b>{title}</span>
              </a>)}
            </div>
          </>}
        </div>
      </header>

      <div className={`mobileNav ${menu ? "open" : ""}`}>
        <button onClick={() => setMenu(false)} aria-label="Close menu">×</button>
        {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenu(false)}>{item}<Arrow /></a>)}
      </div>

      <div className={`search ${search ? "open" : ""}`}>
        <button onClick={() => setSearch(false)}>CLOSE ×</button>
        <p>SEARCH SAM LAWYERS UK</p>
        <input aria-label="Search" placeholder="What do you need help with?" autoFocus={search} />
      </div>

      <main>
        <section id="home" className={`hero ${current.variant}`}>
          {heroSlides.map((item, i) => (
            <div
              className={`heroBg ${i === slide ? "active" : ""}`}
              key={item.image}
              style={{ backgroundImage: item.image ? `url(${item.image})` : "none" }}
            />
          ))}
          <div className="heroShade" />
          {current.variant === "private" && <>
            <div className="heroCard">
              <p>{current.eyebrow}</p>
              <div className="heroCopy">{current.copy}</div>
              <a href="#services">OUR SERVICES <Arrow /></a>
            </div>
            <div className="heroStatement">{current.side}</div>
          </>}
          {current.variant === "family" && <div className="familyContent">
            <p>{current.eyebrow}</p>
            <h1>{current.title}</h1>
            <div>{current.copy}</div>
            <a href="#services">VIEW SERVICES <Arrow /></a>
          </div>}
          {current.variant === "news" && <div className="newsContent">
            <p>{current.eyebrow}</p>
            <h1>{current.title}</h1>
            <h2>REGULATED ADVICE</h2>
            <div>{current.copy}</div>
            <a href="#contact">CONTACT US <Arrow /></a>
          </div>}
          <div className="heroRail" aria-hidden="true" />
          <div className="heroControls">
            <button aria-label="Previous slide" onClick={() => setSlide((slide - 1 + heroSlides.length) % heroSlides.length)}>←</button>
            <div>{heroSlides.map((_, i) => <i key={i} className={i === slide ? "active" : ""} />)}</div>
            <button aria-label="Next slide" onClick={() => setSlide((slide + 1) % heroSlides.length)}>→</button>
            <span>Ⅱ</span>
          </div>
        </section>

        <section id="services" className="trending">
          <div className="trendIntro" data-reveal>
            <p>SERVICES</p>
            <h2>Sponsorship<br />and migration<br />law support.</h2>
            <div>SAM Lawyers UK helps employers and individuals understand their options, prepare stronger applications, and stay aligned with UK immigration rules.</div>
            <a href="#contact">MAKE AN ENQUIRY <Arrow /></a>
          </div>
          <div className="cardsViewport">
            <div className="cards" style={{ transform: `translateX(-${cardOffset * 310}px)` }}>
              {insightCards.map((card) => (
                <article key={card.title} className={`insightCard ${card.tone}`}>
                  {card.image && <Image unoptimized src={card.image} alt="" width={400} height={271} />}
                  <div className="cardInner">
                    <span>{card.label}</span>
                    {card.tone === "blue" && <Image unoptimized className="bulb" src="/mcdermott/icon-white.png" alt="" width={62} height={62} />}
                    <h3>{card.title}</h3>
                    <p>{card.copy}</p>
                  </div>
                </article>
              ))}
            </div>
            <button
              className="cardsNext"
              aria-label="Next services"
              onClick={() => setCardOffset((v) => v >= insightCards.length - 2 ? 0 : v + 1)}
            >›</button>
          </div>
        </section>

        <section id="regulation" className="events">
          <div className="eventGraphic" data-reveal>
            <div className="eventLogo textMark"><strong>SAM</strong><span>Lawyers UK</span></div>
            <Image unoptimized className="eventAccent" src="/images/event-london.png" alt="" width={700} height={1000} />
            <div className="eventMeta"><b>REGULATED BY</b><b>IAA</b><span>Immigration Advice<br />Authority</span><a href="#contact">CONTACT <Arrow /></a></div>
          </div>
          <div className="eventText" data-reveal>
            <p>REGULATION</p>
            <h2>Regulated<br />immigration<br />advice</h2>
            <div>SAM Lawyers UK is the trading name for Sponsorship And Migration Law UK.<br /><br />The firm provides UK immigration advice regulated by the Immigration Advice Authority (IAA).</div>
            <a href="#contact">SPEAK TO US <Arrow /></a>
          </div>
        </section>

        <section id="about" className="people">
          <p>ABOUT THE FIRM</p>
          <div className="peopleGrid">
            <div className="peopleTitle" data-reveal><span>SAM</span><strong>LAWYERS UK</strong></div>
            <div className="finder">
              <h2>Sponsorship And Migration Law UK, trading as SAM Lawyers UK.</h2>
              <label>I want to search by:
                <select defaultValue="">
                  <option value="" disabled>Select an enquiry type</option>
                  <option>Sponsor licence</option>
                  <option>Skilled Worker visa</option>
                  <option>Family visa</option>
                  <option>General migration advice</option>
                </select>
              </label>
              <button>CONTINUE <Arrow /></button>
            </div>
          </div>
          <a className="viewPeople" href="#contact">CONTACT SAM LAWYERS UK <Arrow /></a>
        </section>

        <section id="contact" className="subscribe">
          <div className="subscribeBox" data-reveal>
            <div>
              <h2>Get<br />in touch</h2>
              <p>For enquiries, email SAM Lawyers UK using the contact details provided below.</p>
            </div>
            <form onSubmit={(e) => e.preventDefault()}>
              <h3>CONTACT DETAILS:</h3>
              <input type="email" placeholder="Business Email" aria-label="Business Email" />
              <div className="formRow">
                <select aria-label="Country" defaultValue=""><option value="" disabled>Country</option><option>United Kingdom</option></select>
                <select aria-label="Enquiry type" defaultValue=""><option value="" disabled>Enquiry Type:</option><option>Sponsorship</option><option>Migration</option><option>General enquiry</option></select>
              </div>
              <label className="consent"><input type="checkbox" /> By submitting this data you agree to SAM Lawyers UK contacting you about your enquiry.</label>
              <button id="email">EMAIL: SamLawUK@gmail.com</button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="footerTop">
          <div className="footerLogo textMark"><strong>SAM</strong><span>Lawyers UK</span></div>
          <div><h4>FIRM</h4><a>Sponsorship And Migration Law UK</a><a>Trading as SAM Lawyers UK</a><a>Regulated by the IAA</a></div>
          <div><h4>DOMAINS</h4><a>SamLawUK.com</a><a>SamLawUK.co.uk</a><h4>EMAIL</h4><a>SamLawUK@gmail.com</a><a>ma_syed@hotmail.com</a></div>
          <div><h4>CONNECT</h4><a>Contact</a><a>Initial enquiry</a><p className="socials">UK Sponsorship • Migration • Immigration Advice</p></div>
        </div>
        <div className="always">SAM LAWYERS UK</div>
        <div className="footerBottom"><span>Legal Notices　 Privacy Policy　 Terms of Use　 Cookie Settings　 Sitemap</span><span>© 2026 Sponsorship And Migration Law UK</span></div>
      </footer>
    </>
  );
}
