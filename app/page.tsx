import Image from "next/image";
import { AnimatedFigure } from "../components/AnimatedFigure";
import { Arrow } from "../components/Arrow";
import { ContactPanel } from "../components/ContactPanel";
import { EnterpriseSystems } from "../components/EnterpriseSystems";
import { Header } from "../components/Header";
import { CONTACT_EMAIL, SITE_DESCRIPTION } from "../lib/company";

const approvalSteps = [
  ["Submit a request", "A form checks for missing details and adds the request to a shared tracker."],
  ["Route it for approval", "The purchase amount and department determine who gets the request. That person reviews it and decides."],
  ["Share the decision", "The tracker updates and the requester gets an email. Approved purchases go to finance."],
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header />
      <main id="main-content">
        <section className="hero section-shell" id="overview" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <p className="section-label">Operations consulting & implementation</p>
            <h1 id="hero-heading">
              We build tools<br />
              and automate<br />
              <span>workflows.</span>
            </h1>
            <p className="hero-intro">
              IOA helps operations teams replace spreadsheets with custom
              dashboards, connect existing software and route approvals automatically.
            </p>
            <div className="hero-actions">
              <a className="button" href="#contact">Talk to us <Arrow direction="up-right" /></a>
              <a className="text-link" href="#capabilities">Explore services <Arrow direction="down" /></a>
            </div>
          </div>
          <Image className="hero-art" src="/connected-workplace.webp" alt=""
            width={1402} height={1122} sizes="(max-width: 800px) 92vw, (max-width: 1400px) 46vw, 640px" preload />
        </section>

        <EnterpriseSystems />

        <section id="example" className="example split section-shell section-space" aria-labelledby="example-heading">
          <div>
            <p className="section-label">Example workflow</p>
            <h2 id="example-heading">Purchase approvals without the email chase.</h2>
            <p>
              When requests arrive by email, someone has to check the details,
              find the right manager and answer every “Is this approved yet?”
            </p>
            <p>
              IOA can build a request form, connect it to your finance system
              and give everyone a place to check the status.
            </p>
          </div>
          <AnimatedFigure as="figure" label="approval workflow" className="workflow">
            <figcaption>From request to decision</figcaption>
            <ol>
              {approvalSteps.map(([title, description], index) => (
                <li key={title}>
                  <span aria-hidden="true">{index + 1}</span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </li>
              ))}
            </ol>
          </AnimatedFigure>
        </section>

        <section id="approach" className="approach" aria-labelledby="approach-heading">
          <div className="section-shell section-space split" id="first-engagement">
            <div>
              <p className="section-label">How we work</p>
              <h2 id="approach-heading">Start with one workflow.</h2>
              <p>
                We start with an operational diagnostic, a focused review of one
                process with your team. We agree on scope, timing, fees and
                deliverables before work begins.
              </p>
              <a className="button" href="#contact">Discuss a diagnostic <Arrow direction="up-right" /></a>
            </div>
            <ol className="steps">
              <li>
                <h3>Walk us through the work</h3>
                <p>Choose a team lead and bring the people who handle the work.
                  Together we trace a request from start to finish and identify delays and duplicate effort.</p>
              </li>
              <li>
                <h3>Get a plan you can use</h3>
                <p>You receive a map of the current workflow and who owns each step,
                  a prioritized list of risks and gaps, and a proposed workflow with a rollout plan.</p>
              </li>
              <li>
                <h3>Choose who builds it</h3>
                <p>Your team can use the plan independently or hire IOA separately
                  to build, test and roll out the changes. We document the system
                  and show your team how to run it.</p>
              </li>
            </ol>
          </div>
        </section>

        <section id="company" className="section-shell section-space" aria-labelledby="company-heading">
          <p className="section-label">About us</p>
          <div className="split company-intro">
            <h2 id="company-heading">The team behind IOA.</h2>
            <p>Integrated Operations Advisory Inc. is a Canadian operations consulting
              and implementation firm. We work with the people who use your systems every day,
              from the first process review through software rollout.</p>
          </div>
          <div className="practitioners">
          <div className="practitioner-grid">
              <article
                className="practitioner-profile"
                aria-labelledby="logan-heading"
              >
                <div className="practitioner-identity">
                  <h3 id="logan-heading">Logan Pinney</h3>
                  <p>Systems architecture & technical delivery</p>
                </div>
                <div className="practitioner-copy">
                  <p>
                    Logan Pinney works across operational systems architecture,
                    data governance and technical delivery. He translates
                    operational requirements into data models, controlled
                    workflows, automations and application features. His
                    experience includes connecting structured data systems,
                    document processes, web applications and external APIs, with
                    particular attention to validation, auditability and
                    exception handling.
                  </p>
                  <p>
                    He carries system design through implementation, testing,
                    rollout and production support while coordinating
                    operational, technical and vendor dependencies.
                    His approach emphasizes authoritative records, proportionate
                    architecture and maintainable systems that remain practical for
                    the people operating them.
                  </p>
                </div>
              </article>
              <article
                className="practitioner-profile"
                aria-labelledby="veronica-heading"
              >
                <div className="practitioner-identity">
                  <h3 id="veronica-heading">Veronica Fine</h3>
                  <p>Operational architecture & implementation</p>
                </div>
                <div className="practitioner-copy">
                  <p>
                    Veronica Fine works across operational architecture, process
                    design and implementation. She translates complex
                    requirements into repeatable workflows, clear responsibilities
                    and review controls. Her experience includes structured
                    intake, record routing, status tracking and automated
                    communications in high-volume international operations
                    involving regulatory requirements, specialist review,
                    external vendors, financial dependencies and fixed deadlines.
                  </p>
                  <p>
                    She carries the operating model into execution by aligning
                    stakeholders, coordinating workstreams
                    and establishing governance around how work is performed.
                    Her focus is ensuring system and workflow design remains
                    aligned with organizational readiness, operational standards
                    and the dependencies required for reliable execution.
                  </p>
                </div>
              </article>
            </div>
          </div>
          <p className="confidentiality">We keep client work confidential and share project details only with permission.</p>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-heading">
          <div className="section-shell section-space split">
            <div>
              <p className="section-label">Get in touch</p>
              <h2 id="contact-heading">Where does work get stuck?</h2>
              <p>Send us a short note about your team, the tools you use and one task
                you’d like to make easier.</p>
            </div>
            <ContactPanel />
          </div>
        </section>
      </main>
      <footer className="section-shell">
        <span>© {new Date().getFullYear()} Integrated Operations Advisory Inc.</span>
        <a className="text-link" href="#overview">Back to top <Arrow direction="up" /></a>
      </footer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Integrated Operations Advisory Inc.",
            alternateName: "Integrated Operations Advisory",
            url: "https://ioacorporation.com",
            email: CONTACT_EMAIL,
            areaServed: "Canada",
            description: SITE_DESCRIPTION,
          }),
        }}
      />
    </>
  );
}
