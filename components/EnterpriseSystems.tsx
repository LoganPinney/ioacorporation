import { enterpriseSystems, type PublishedCaseStudy } from "../lib/enterprise-systems";

function ServiceIcon({ id }: { id: typeof enterpriseSystems[number]["id"] }) {
  return (
    <svg className="service-icon" aria-hidden="true" viewBox="0 0 48 48" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      {id === "automation" && <>
        <path d="M12 17v7M10 31v-7h28v7M24 24v7" />
        <rect x="5" y="4" width="14" height="13" rx="3" fill="#a5edbd" />
        {[4, 18, 32].map(x => <rect key={x} x={x} y="31" width="12" height="11" rx="2" />)}
      </>}
      {id === "tools" && <>
        <rect x="3" y="6" width="42" height="36" rx="4" />
        <path d="M3 16h42M9 11h1m4 0h1m4 0h1" />
        <path fill="#a5edbd" d="M9 22h10v14H9z" />
        <path d="M25 23h13m-13 6h13m-13 6h8" />
      </>}
      {id === "integration" && <>
        <ellipse cx="13" cy="10" rx="10" ry="5" fill="#a5edbd" />
        <path d="M3 10v14a10 5 0 0 0 16 4M23 10v9M3 17a10 5 0 0 0 20 0M29 9h8v8m-4-4 4 4 4-4M18 39h-8v-5" />
        <rect x="25" y="23" width="20" height="19" rx="3" fill="#a5edbd" />
        <path d="M25 29h20" />
      </>}
    </svg>
  );
}

export function EnterpriseSystems({
  caseStudies = [],
}: {
  caseStudies?: readonly PublishedCaseStudy[];
}) {
  const publishedStudies = caseStudies.filter((study) => study.publicationApproved === true);

  return (
    <section className="services" id="capabilities" aria-labelledby="services-heading">
      <div className="section-shell" id="enterprise-systems">
        <h2 className="sr-only" id="services-heading">Our services</h2>
        <div className="systems-grid">
          {enterpriseSystems.map((system) => (
            <article className="system-card" key={system.id}>
              <ServiceIcon id={system.id} />
              <h3>{system.title}</h3>
              <p>{system.description}</p>
              <details>
                <summary>What’s included</summary>
                <ul>{system.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              </details>
            </article>
          ))}
        </div>
        {publishedStudies.length > 0 ? (
          <div className="published-studies" aria-labelledby="published-studies-heading">
            <h3 id="published-studies-heading">Selected engagements</h3>
            <div className="systems-grid">
              {publishedStudies.map((study) => (
                <article className="system-card" key={study.id}>
                  <h4>{study.title}</h4>
                  <p>{study.context}</p>
                  <p>{study.implementation}</p>
                  {study.verifiedOutcomes && study.verifiedOutcomes.length > 0 ? (
                    <ul className="study-outcomes">
                      {study.verifiedOutcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
