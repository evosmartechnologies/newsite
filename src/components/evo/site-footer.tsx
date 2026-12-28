import Link from "next/link";
import { EvoLogo } from "@/app/brand";
import { serviceHubList } from "./service-hub-data";
import { ArrowIcon } from "./ui";

export default function SiteFooter() {
  return (
    <footer className="evo-site-footer">
      <div className="evo-shell">
        <div className="evo-footer-lead">
          <Link href="/" className="evo-footer-logo" aria-label="Evo Smart Technologies home"><EvoLogo /></Link>
          <p>Strategy with substance.<br />Creative with consequence.</p>
          <a className="evo-footer-email" href="mailto:info@evosmartechnologies.com">Let’s talk <ArrowIcon /></a>
        </div>
        <div className="evo-footer-grid">
          <div>
            <h2>Explore</h2>
            <Link href="/about/">About Evo</Link>
            <Link href="/services/">Services</Link>
            <Link href="/works/">Selected work</Link>
            <Link href="/industries/">Industries</Link>
            <Link href="/contact/">Contact</Link>
          </div>
          <div className="evo-footer-services">
            <h2>Expertise</h2>
            {serviceHubList.map((service) => <Link href={`/services/${service.slug}/`} key={service.slug}>{service.name}</Link>)}
          </div>
          <div>
            <h2>Dubai, UAE</h2>
            <address>DBC Building, Door No. 118<br />Dubai, United Arab Emirates</address>
            <a href="tel:+971525623436">+971 52 562 3436</a>
            <a href="https://wa.me/971525623436" target="_blank" rel="noreferrer">WhatsApp <ArrowIcon /></a>
          </div>
        </div>
        <div className="evo-footer-bottom">
          <span>© {new Date().getFullYear()} Evo Smart Technologies</span>
          <span>Design. Build. Grow.</span>
          <a href="#main">Back to top <span aria-hidden="true">↑</span></a>
        </div>
        <div className="evo-footer-wordmark" aria-hidden="true">EVO<span>®</span></div>
      </div>
    </footer>
  );
}
