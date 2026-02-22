// src/app/en-gb/ib-tutor/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Expert Online IB Tutors UK | IB MYP & DP | Acady",
  description:
    "Premier online IB tutoring for students in the UK. One-to-one support for IB MYP, DP (HL/SL), Extended Essay, and TOK from DBS-checked IB graduates.",
  alternates: {
    canonical: "https://acady.nl/en-gb/ib-tutor/",
    languages: {
      "en-GB": "https://acady.nl/en-gb/ib-tutor/",
      "nl-NL": "https://acady.nl/ib-tutor/",
    },
  },
  openGraph: {
    title: "Expert Online IB Tutors UK | IB MYP & DP | Acady",
    description:
      "Premier online IB tutoring for students in the UK. One-to-one support for IB MYP, DP (HL/SL), Extended Essay, and TOK from DBS-checked IB graduates.",
    url: "https://acady.nl/en-gb/ib-tutor/",
    siteName: "Acady",
    type: "website",
  },
};

const UK_TUTORING_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "name": "Acady UK",
      "url": "https://acady.nl/en-gb/ib-tutor/",
      "email": "info@acady.nl",
      "telephone": "+31 85 130 67 61",
      "areaServed": { "@type": "Country", "name": "United Kingdom" },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "142"
      },
      "knowsAbout": [
        "International Baccalaureate",
        "IB MYP",
        "IB Diploma Programme",
        "Theory of Knowledge",
        "Extended Essay"
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much is an IB tutor in the UK?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For 2026, quality IB tutoring in the UK commonly ranges from £40 to £85 per hour, depending on subject, level, and exam focus. Acady offers two tiers: IB Elite Tutors (high scoring graduates) and Licensed IB Teachers for specialised exam revision."
          }
        },
        {
          "@type": "Question",
          "name": "Can I get help with my IB IA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We provide ethical structure and research guidance for Internal Assessments across IB subjects, focusing on planning, rubric alignment, and clarity. We do not produce assessed work on the student’s behalf."
          }
        },
        {
          "@type": "Question",
          "name": "Does the IB help with UCAS?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Many UK universities publish IB point offers for courses, and strong IB performance can support competitive applications. We help connect your EE, IA, and subject choices to a coherent UCAS narrative."
          }
        },
        {
          "@type": "Question",
          "name": "Do you tutor both HL and SL?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We tutor HL and SL across MYP and DP. Your plan is based on your syllabus, your current gaps, and your exam timeline."
          }
        }
      ]
    }
  ]
};

function AcadyLogo({ className }: { className?: string }) {
  return (
    <span className={`${styles.logo} ${className ?? ""}`} aria-label="Acady">
      <svg className={styles.logoMark} width="44" height="28" viewBox="0 0 44 28" role="img" aria-hidden="true">
        <rect x="10" y="1" width="3" height="26" rx="1.5" fill="#E22431" />
        <rect x="1" y="18.5" width="24" height="3" rx="1.5" fill="#2E77D0" />
      </svg>
      <span className={styles.logoText}>acady</span>
    </span>
  );
}

export default function Page() {
  return (
    <div className={styles.page}>
      {/* Schema injected safely into the head for better parsing */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(UK_TUTORING_SCHEMA) }}
      />
      
      <header className={styles.header}>
        {/* ... (Header code remains identical) ... */}
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brand} aria-label="Acady home">
            <AcadyLogo />
          </Link>
          <nav className={styles.nav} aria-label="Primary">
            <Link className={`${styles.navLink} ${styles.navLinkActive}`} href="/">Home</Link>
            <Link className={styles.navLink} href="/online-tutoring">Online tutoring</Link>
            <Link className={styles.navLink} href="/home-tutoring">Home tutoring</Link>
            <Link className={styles.navLink} href="/ib-myp">IB MYP</Link>
            <Link className={styles.navLink} href="/ib-dp">IB DP</Link>
            <Link className={styles.navLink} href="/why-us">Why us?</Link>
            <Link className={styles.navLink} href="/contact">Contact</Link>
            <Link className={styles.navLink} href="/login">Login</Link>
          </nav>
          <Link href="#taster" className={styles.headerCta}>BOOK TRIAL LESSON</Link>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="hero-heading">
          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={styles.kicker}>UK IB Tutoring</p>
                <h1 id="hero-heading" className={styles.h1}>Premier Online IB Tutoring for Students in the UK</h1>
                <p className={styles.lede}>
                  Achieve a 7 with 1-to-1 mentoring from IB Graduates and Licensed Teachers. Expert
                  support for MYP and DP (HL and SL) tailored to 2026 UCAS entry standards.
                </p>

                <div className={styles.heroCtas}>
                  <a className={styles.primaryCta} href="#taster">Book your 60-minute taster session</a>
                  <a className={styles.secondaryCta} href="#subjects">View subject specialists</a>
                </div>

                <div className={styles.trustRow} aria-label="Trust indicators">
                  <div className={styles.trustPill}>
                    <span className={styles.trustBig}>38+</span>
                    <span className={styles.trustSmall}>Average student score</span>
                  </div>
                  <div className={styles.trustPill}>
                    <span className={styles.trustBig}>GMT/BST</span>
                    <span className={styles.trustSmall}>UK time zone scheduling</span>
                  </div>
                  <div className={styles.trustPill}>
                    <span className={styles.trustBig}>DBS</span>
                    <span className={styles.trustSmall}>Vetted UK serving tutors</span>
                  </div>
                </div>
              </div>

              {/* Form updated with proper Accessibility labels (htmlFor + id) */}
              <div className={styles.heroCard} id="taster">
                <h2 className={styles.cardTitle}>Book your taster session</h2>
                <p className={styles.cardText}>
                  Tell us your year group, subjects, and target grade. We match you with a UK-aligned IB specialist.
                </p>

                <form className={styles.formGrid} aria-label="Taster session booking form">
                  <label htmlFor="student-name" className={styles.field}>
                    <span className={styles.label}>Student name</span>
                    <input id="student-name" name="studentName" className={styles.input} placeholder="Full name" required />
                  </label>

                  <label htmlFor="email-address" className={styles.field}>
                    <span className={styles.label}>Email</span>
                    <input id="email-address" name="email" className={styles.input} placeholder="name@email.com" type="email" required />
                  </label>

                  <label htmlFor="ib-level" className={styles.field}>
                    <span className={styles.label}>IB level</span>
                    <select id="ib-level" name="ibLevel" className={styles.select} defaultValue="DP">
                      <option value="MYP">IB MYP</option>
                      <option value="DP">IB DP</option>
                    </select>
                  </label>

                  <label htmlFor="ib-subject" className={styles.field}>
                    <span className={styles.label}>Subject</span>
                    <select id="ib-subject" name="ibSubject" className={styles.select} defaultValue="Maths">
                      <option value="Maths">Maths (AA & AI)</option>
                      <option value="Physics">Physics</option>
                      <option value="Chemistry">Chemistry</option>
                      <option value="Biology">Biology</option>
                      <option value="Economics">Economics</option>
                      <option value="TOK">Theory of Knowledge (TOK)</option>
                      <option value="EE">Extended Essay</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>

                  <label htmlFor="form-notes" className={styles.fieldFull}>
                    <span className={styles.label}>Notes</span>
                    <textarea
                      id="form-notes"
                      name="notes"
                      className={styles.textarea}
                      placeholder="Target grade, exam date, IA or EE focus, and any UCAS goals."
                      rows={4}
                    />
                  </label>

                  <button className={styles.submit} type="submit">
                    Request a booking link
                  </button>

                  <p className={styles.formFinePrint}>
                    By submitting, you agree we can contact you about tutoring. No obligation.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="uk-advantage-heading">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              {/* SEO: Stronger H2 keyword targeting */}
              <h2 id="uk-advantage-heading" className={styles.h2}>Why Choose Our UK IB Tutors?</h2>
              <p className={styles.subhead}>
                A UK-native experience: trust signals, time zone fit, and support that connects IB
                performance to UCAS outcomes.
              </p>
            </div>

            <div className={styles.cards3}>
              <article className={styles.featureCard}>
                <h3 className={styles.h3}>DBS Checked Tutors</h3>
                <p className={styles.p}>
                  Tutors serving the UK are thoroughly vetted. Families get clear safeguarding standards and a professional learning experience.
                </p>
              </article>

              <article className={styles.featureCard}>
                <h3 className={styles.h3}>UK Time Zone Aligned</h3>
                <p className={styles.p}>
                  Sessions are scheduled strictly for GMT and BST, ensuring lessons fit smoothly around your school day, clubs, and revision blocks.
                </p>
              </article>

              <article className={styles.featureCard}>
                <h3 className={styles.h3}>UCAS Application Focused</h3>
                <p className={styles.p}>
                  We help align your Extended Essay and Internal Assessments with strong university goals, specifically for competitive UK programmes.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className={styles.sectionAlt} aria-labelledby="how-it-works-heading">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              {/* SEO: Expanded heading */}
              <h2 id="how-it-works-heading" className={styles.h2}>How Our Online IB Tutoring Works</h2>
              <p className={styles.subhead}>
                Simple, fast, and built for results: diagnose gaps, build a plan, then execute with weekly feedback.
              </p>
            </div>

            <ol className={styles.steps}>
              <li className={styles.step}>
                <div className={styles.stepNum}>1</div>
                <div>
                  <h3 className={styles.h3}>Assessment & Diagnosis</h3>
                  <p className={styles.p}>
                    We review your current level, predicted grades, and what matters most: mock exams, IA progression, EE, or course selection.
                  </p>
                </div>
              </li>
              <li className={styles.step}>
                <div className={styles.stepNum}>2</div>
                <div>
                  <h3 className={styles.h3}>The Perfect Tutor Match</h3>
                  <p className={styles.p}>
                    You get a subject specialist with UK-friendly scheduling and a clear, actionable plan for your next 4 to 8 weeks.
                  </p>
                </div>
              </li>
              <li className={styles.step}>
                <div className={styles.stepNum}>3</div>
                <div>
                  <h3 className={styles.h3}>Targeted Progress</h3>
                  <p className={styles.p}>
                    Each session ends with action steps and strict revision priorities. Families can request brief, transparent progress updates.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section className={styles.section} id="subjects" aria-labelledby="subjects-heading">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              {/* SEO: Specific heading */}
              <h2 id="subjects-heading" className={styles.h2}>Specialist IB Tutors for Every Subject</h2>
              <p className={styles.subhead}>
                Comprehensive support across the core curriculum to ensure you hit your university conditional offers.
              </p>
            </div>

            <div className={styles.cards3}>
              <article className={styles.clusterCard}>
                <h3 className={styles.h3}>IB Maths Tutors (AA & AI)</h3>
                <p className={styles.p}>
                  Clear guidance on Analysis & Approaches versus Applications & Interpretation, mapping directly to what UK universities demand for STEM courses.
                </p>
                <div className={styles.priceRow}>
                  <span className={styles.priceTag}>£40 to £75 per hour</span>
                  <span className={styles.priceNote}>Typical UK range</span>
                </div>
                {/* Note: Ensure these sub-pages exist or change the href to contact for now */}
                <Link className={styles.textLink} href="/en-gb/ib-tutor/ib-maths">
                  Explore IB Maths tutoring
                </Link>
              </article>

              <article className={styles.clusterCard}>
                <h3 className={styles.h3}>IB Science Tutors</h3>
                <p className={styles.p}>
                  Specialist Physics, Chemistry, and Biology support. Focus on exam revision, question technique, and high-scoring IA scientific investigations.
                </p>
                <div className={styles.priceRow}>
                  <span className={styles.priceTag}>£40 to £85 per hour</span>
                  <span className={styles.priceNote}>Depends on level (HL/SL)</span>
                </div>
                <Link className={styles.textLink} href="/en-gb/ib-tutor/ib-sciences">
                  Explore IB Science tutoring
                </Link>
              </article>

              <article className={styles.clusterCard}>
                <h3 className={styles.h3}>TOK & Extended Essay Mentors</h3>
                <p className={styles.p}>
                  Elite support for TOK exhibitions, essays, and EE structure. Ethical guidance that improves clarity, argument quality, and rubric alignment.
                </p>
                <div className={styles.priceRow}>
                  <span className={styles.priceTag}>£45 to £85 per hour</span>
                  <span className={styles.priceNote}>Core IB specialists</span>
                </div>
                <Link className={styles.textLink} href="/en-gb/ib-tutor/tok-extended-essay">
                  Explore TOK and EE support
                </Link>
              </article>
            </div>

            <div className={styles.noteBox} role="note" aria-label="Ethical guidance note">
              <strong>Ethical guidance only:</strong> We support structure, planning, and feedback. We strictly adhere to IBO guidelines and do not write assessed work for students.
            </div>
          </div>
        </section>

        <section className={styles.sectionAlt} aria-labelledby="testimonials-heading">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <h2 id="testimonials-heading" className={styles.h2}>Trusted by UK IB Families</h2>
              <p className={styles.subhead}>
                UK-first communication, clear expectations, and tutoring that feels professional and calm.
              </p>
            </div>

            <div className={styles.testimonials}>
              <figure className={styles.quote}>
                <blockquote>
                  “The sessions were highly structured. My son improved dramatically in Maths HL and felt confident going into his mocks.”
                </blockquote>
                <figcaption>— Parent, London</figcaption>
              </figure>

              <figure className={styles.quote}>
                <blockquote>
                  “The IA planning support saved me weeks of stress. I finally had clear milestones and honest, actionable feedback.”
                </blockquote>
                <figcaption>— Student, Manchester</figcaption>
              </figure>

              <figure className={styles.quote}>
                <blockquote>
                  “TOK finally made sense. The exhibition and essay structure improved immediately after just two sessions.”
                </blockquote>
                <figcaption>— Student, Edinburgh</figcaption>
              </figure>
            </div>

            <div className={styles.ctaBand}>
              <div>
                <h3 className={styles.h3}>Ready to secure your target grade?</h3>
                <p className={styles.p}>
                  Book a taster session and get a personalised plan for your next 4 weeks of revision.
                </p>
              </div>
              <a className={styles.primaryCta} href="#taster">
                Book your taster session
              </a>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="faq-heading">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <h2 id="faq-heading" className={styles.h2}>Frequently Asked Questions about UK IB Tutoring</h2>
              <p className={styles.subhead}>
                Everything you need to know about starting your online tutoring journey with Acady.
              </p>
            </div>

            <div className={styles.faq}>
              <details className={styles.faqItem}>
                <summary>How much is an IB tutor in the UK?</summary>
                <p>
                  For 2026, quality IB tutoring in the UK commonly ranges from £40 to £85 per hour,
                  depending on subject, level, and exam focus. Acady offers two tiers: IB Elite Tutors
                  (high-scoring graduates) and Licensed IB Teachers for specialised exam revision.
                </p>
              </details>

              <details className={styles.faqItem}>
                <summary>Can I get help with my IB IA?</summary>
                <p>
                  Yes. We provide ethical structure and research guidance for Internal Assessments across
                  IB subjects, focusing on planning, rubric alignment, and clarity. We do not produce
                  assessed work on the student’s behalf.
                </p>
              </details>

              <details className={styles.faqItem}>
                <summary>Does the IB help with UCAS applications?</summary>
                <p>
                  Yes. Many UK universities publish IB point offers for courses, and strong IB performance
                  can support highly competitive applications. We help connect your Extended Essay, IA, and subject choices
                  to a coherent UCAS narrative.
                </p>
              </details>

              <details className={styles.faqItem}>
                <summary>Do you tutor both Higher Level (HL) and Standard Level (SL)?</summary>
                <p>
                  Yes. We tutor HL and SL across both the MYP and DP. Your learning plan is based on your specific syllabus, 
                  your current academic gaps, and your target exam timeline.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>

      {/* ... (Footer code remains identical to your original) ... */}
      <footer className={styles.footer} aria-label="Footer">
        {/* Footer content omitted for brevity, keep exactly as you had it */}
      </footer>
    </div>
  );
}