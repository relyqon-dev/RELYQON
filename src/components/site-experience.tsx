"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";

const contactEmail = "relyqon@gmail.com";

type Detail = {
  id: string;
  category: string;
  title: string;
  description: string;
};

const aboutDetails: Detail[] = [
  {
    id: "ideas",
    category: "About RELYQON",
    title: "Start with the idea.",
    description:
      "A useful conversation can begin with a product idea, a process to improve, or a question about what technology could make possible. RELYQON's service areas offer a few places to start; a different brief is welcome too.",
  },
  {
    id: "capabilities",
    category: "About RELYQON",
    title: "Explore the connections.",
    description:
      "Software development, AI solutions, and mobile and web apps can be considered separately or as parts of a broader project. The right direction depends on the need you bring.",
  },
  {
    id: "conversation",
    category: "About RELYQON",
    title: "Make the next step yours.",
    description:
      "Share what you are considering, even if the details are still taking shape. Use the contact form to prepare an email draft or write to RELYQON directly.",
  },
];

const serviceDetails: Detail[] = [
  {
    id: "software",
    category: "Service area",
    title: "Software Development",
    description:
      "Software can be shaped around a specific product, service, or workflow. Start with the problem you want to address and discuss what a useful solution could look like.",
  },
  {
    id: "web",
    category: "Service area",
    title: "Web Development",
    description:
      "Web development can shape a digital experience for a business, product, or service. Start with the audience and purpose you have in mind.",
  },
  {
    id: "apps",
    category: "Service area",
    title: "Mobile & Web Apps",
    description:
      "Applications can bring a digital product, service, or tool to people through a browser or a mobile device. Share the audience and use case you have in mind.",
  },
];

const aboutCards = [
  {
    title: "Start with the idea.",
    description: "A product, a process, or a question about what comes next.",
  },
  {
    title: "Explore the connections.",
    description: "Software, AI, and applications in one view.",
  },
  {
    title: "Make the next step yours.",
    description: "Share a brief, even when the details are still taking shape.",
  },
];

const serviceCards = [
  {
    detail: serviceDetails[0],
    summary: "Purpose-built software for a product, service, or workflow.",
    symbol: "software",
  },
  {
    detail: serviceDetails[1],
    summary: "Web experiences shaped for a clear purpose.",
    symbol: "web",
  },
  {
    detail: serviceDetails[2],
    summary: "Digital products and tools across mobile and web.",
    symbol: "apps",
  },
];

function ArrowIcon() {
  return (
    <svg className="arrow-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2.5 8h10M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function Mark() {
  return (
    <Image
      className="brand-mark"
      src="/images/relyqon-mark.png"
      alt=""
      aria-hidden="true"
      width={390}
      height={300}
    />
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return open ? (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m4 4 12 12M16 4 4 16" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M2.5 6h15M2.5 14h15" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function ServiceSymbol({ type }: { type: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.35,
  };

  const paths: Record<string, ReactNode> = {
    software: (
      <>
        <path d="m7.5 5-5 5 5 5M12.5 5l5 5-5 5M11 3.5 9 16.5" {...common} />
      </>
    ),
    web: (
      <>
        <rect x="2.5" y="4" width="15" height="12" rx=".8" {...common} />
        <path d="M2.5 7h15M6 5.5h.1M8.5 5.5h.1M12 10h4M12 12.5h3" {...common} />
      </>
    ),
    apps: (
      <>
        <rect x="3.5" y="3" width="13" height="14" rx=".8" {...common} />
        <path d="M7 6h6M7 9h6M7 12h2M6.5 14.5h.1" {...common} />
      </>
    ),
  };

  return <svg viewBox="0 0 20 20" aria-hidden="true">{paths[type]}</svg>;
}

function DetailDialog({
  detail,
  onClose,
}: {
  detail: Detail;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="detail-dialog"
      aria-labelledby={`${detail.id}-title`}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog-content">
        <button
          className="dialog-close"
          type="button"
          onClick={onClose}
          aria-label="Close details"
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m4 4 12 12M16 4 4 16" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
        <p className="dialog-category">{detail.category}</p>
        <h2 id={`${detail.id}-title`}>{detail.title}</h2>
        <p>{detail.description}</p>
        <a
          className="dialog-action"
          href="#contact"
          onClick={onClose}
        >
          Talk about your project <ArrowIcon />
        </a>
      </div>
    </dialog>
  );
}

export default function SiteExperience() {
  const [activeDetail, setActiveDetail] = useState<Detail | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [emailStatus, setEmailStatus] = useState(
    "This opens a pre-addressed draft in your email app. It will not send until you choose Send.",
  );

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("fullName") ?? "").trim();
    const email = String(formData.get("emailAddress") ?? "").trim();
    const subjectValue = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const emailInput = form.elements.namedItem("emailAddress") as HTMLInputElement | null;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subjectValue || !message) {
      setEmailStatus("Please complete Full Name, Email Address, Subject, and Message.");
      if (!name) (form.elements.namedItem("fullName") as HTMLInputElement | null)?.reportValidity();
      else if (!email) emailInput?.reportValidity();
      else if (!subjectValue) (form.elements.namedItem("subject") as HTMLInputElement | null)?.reportValidity();
      else (form.elements.namedItem("message") as HTMLTextAreaElement | null)?.reportValidity();
      return;
    }

    if (!emailPattern.test(email)) {
      if (emailInput) {
        emailInput.setCustomValidity("Enter a valid email address, for example name@example.com.");
        emailInput.reportValidity();
      }
      setEmailStatus("Check the email address and try again.");
      return;
    }

    if (emailInput) emailInput.setCustomValidity("");

    const recipient = contactEmail;
    const subject = encodeURIComponent(subjectValue);
    const body = encodeURIComponent(
      `Hello RELYQON,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    );
    const mailtoUrl = `mailto:${recipient}?subject=${subject}&body=${body}`;

    setEmailStatus("Opening your email application. Press Send there to deliver your message.");
    window.location.href = mailtoUrl;
  }

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="RELYQON home" onClick={closeMobileMenu}>
            <Mark />
            <span>RELYQON<span className="brand-name-dot">.</span></span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a className="nav-link" href="#about">About</a>
            <a className="nav-link" href="#services">Services</a>
            <a className="nav-contact" href="#contact">Let&apos;s talk <ArrowIcon /></a>
          </nav>
          <button
            className="menu-toggle"
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="mobile-navigation"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <MenuIcon open={mobileMenuOpen} />
          </button>
        </div>
        {mobileMenuOpen && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
            <a href="#about" onClick={closeMobileMenu}>About</a>
            <a href="#services" onClick={closeMobileMenu}>Services</a>
            <a href="#contact" onClick={closeMobileMenu}>Contact RELYQON</a>
          </nav>
        )}
      </header>

      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <Image
            className="hero-image"
            src="/images/relyqon-headquarters-dusk.png"
            alt="RELYQON headquarters at dusk"
            fill
            priority
            sizes="100vw"
          />
          <div className="hero-content">
            <h1 id="hero-title">Connect ideas.<br />Build the <span>future.</span></h1>
            <p className="hero-copy">
              Software development, AI solutions, mobile and web apps—plus room for what comes next.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#services">Explore services <ArrowIcon /></a>
              <a className="button button-outline" href="#contact">Start a conversation <ArrowIcon /></a>
            </div>
          </div>
          <div className="hero-bottomline" aria-hidden="true">
            <span>Digital solutions</span>
            <span>Connect ideas. Build the future.</span>
          </div>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="section-inner">
            <div className="about-intro">
              <h2 className="section-title" id="about-title">A place to begin.</h2>
              <p>
                RELYQON is a technology services company spanning software development, AI solutions, mobile and web apps, and more. Explore a starting point—or bring a brief of your own.
              </p>
            </div>
            <div className="about-grid">
              {aboutCards.map((card, index) => (
                <article className="about-card" key={aboutDetails[index].id}>
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                  <button
                    className="card-open"
                    type="button"
                    onClick={() => setActiveDetail(aboutDetails[index])}
                    aria-haspopup="dialog"
                    aria-label={`Read more: ${card.title}`}
                  >
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M8 2.5v11M2.5 8h11" stroke="currentColor" strokeWidth="1.25" />
                    </svg>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section services-section" id="services" aria-labelledby="services-title">
          <div className="section-inner">
            <div className="services-heading">
              <h2 className="section-title" id="services-title">What can we make possible?</h2>
              <p className="section-lead">
                Three ways into a conversation. Select an area to see what it could include.
              </p>
            </div>
            <div className="services-grid">
              {serviceCards.map((card) => (
                <article className="service-card" key={card.detail.id}>
                  <span className="service-card-top">
                    <span className="service-symbol"><ServiceSymbol type={card.symbol} /></span>
                  </span>
                  <div>
                    <h3>{card.detail.title}</h3>
                    <p>{card.summary}</p>
                  </div>
                  <button
                    className="service-open"
                    type="button"
                    onClick={() => setActiveDetail(card.detail)}
                    aria-haspopup="dialog"
                    aria-label={`Read details: ${card.detail.title}`}
                  >
                    <ArrowIcon />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="section-inner contact-layout">
            <div className="contact-copy">
              <h2 className="section-title" id="contact-title">What are you building?</h2>
              <p className="section-lead">
                Start with what you know. Share a question, an early idea, or a project brief.
              </p>
              <a className="contact-email" href={`mailto:${contactEmail}`}>
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M2.5 5.5 10 11l7.5-5.5M3.5 4h13a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.25" />
                </svg>
                {contactEmail}
              </a>
            </div>
            <form className="contact-form" onSubmit={prepareEmail} noValidate>
              <div className="field">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Full name"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  name="emailAddress"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  onInput={(event) => event.currentTarget.setCustomValidity("")}
                />
              </div>
              <div className="field field-wide">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Project inquiry"
                  required
                />
              </div>
              <div className="field field-wide">
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" placeholder="Tell us about your project" required />
              </div>
              <div className="form-actions">
                <button className="button button-primary" type="submit">Prepare Email <ArrowIcon /></button>
                <p className="form-note" aria-live="polite">{emailStatus}</p>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <a className="brand" href="#home" aria-label="RELYQON, back to top">
            <Mark />
            <span>RELYQON<span className="brand-name-dot">.</span></span>
          </a>
          <p className="footer-copy">© {new Date().getFullYear()} RELYQON. All rights reserved.</p>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href={`mailto:${contactEmail}`}>Email</a>
          </nav>
          <p className="footer-tagline"><strong>Connect ideas.</strong> Build the future.</p>
        </div>
      </footer>

      {activeDetail && (
        <DetailDialog
          detail={activeDetail}
          onClose={() => setActiveDetail(null)}
        />
      )}
    </>
  );
}
