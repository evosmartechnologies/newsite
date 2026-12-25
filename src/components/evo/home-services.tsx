"use client";

import { useState } from "react";
import Link from "next/link";
import { serviceList } from "./service-data";
import { ArrowIcon, SmartImage } from "./ui";

export default function HomeServices() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = serviceList[activeIndex];

  return (
    <section className="evo-section evo-home-services" id="expertise">
      <div className="evo-shell">
        <div className="evo-home-services-heading">
          <div>
            <span className="evo-eyebrow is-light"><i /> Connected expertise</span>
            <h2>One ambition.<br /><span>Every discipline in sync.</span></h2>
          </div>
          <p>Choose the expertise your next move needs. Bring in one specialist or connect the right people around a bigger goal.</p>
        </div>
        <div className="evo-home-services-showcase">
          <nav className="evo-home-services-nav" aria-label="Explore our services">
            {serviceList.map((service, index) => (
              <button
                type="button"
                key={service.slug}
                className={`evo-home-services-option${index === activeIndex ? " is-active" : ""}`}
                aria-pressed={index === activeIndex}
                onClick={() => setActiveIndex(index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{service.shortName}</strong>
                <i aria-hidden="true"><ArrowIcon /></i>
              </button>
            ))}
          </nav>
          <div className={`evo-home-services-feature is-${activeService.accent}`} key={activeService.slug}>
            <div className="evo-home-services-art">
              <div className="evo-home-services-orbit" aria-hidden="true"><i /><i /><i /></div>
              <SmartImage src={activeService.image} alt={activeService.imageAlt} sizes="(max-width: 760px) 100vw, 58vw" />
              <span className="evo-home-services-art-index">{String(activeIndex + 1).padStart(2, "0")} <i /> 07</span>
              <span className="evo-home-services-art-label">EVO / {activeService.eyebrow}</span>
            </div>
            <div className="evo-home-services-feature-copy">
              <span>{activeService.menuLabel}</span>
              <h3>{activeService.heroNote}</h3>
              <p>{activeService.description}</p>
              <Link href={`/services/${activeService.slug}/`} className="evo-home-services-link">
                Explore this service <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
        <div className="evo-home-services-footer">
          <span>One connected team. No unnecessary handoffs.</span>
          <Link href="/services/">See all services <ArrowIcon /></Link>
        </div>
      </div>
    </section>
  );
}
