"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { EvoLogo } from "@/app/brand";
import { serviceCategories } from "./service-tree-data";
import { ArrowIcon } from "./ui";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setServicesOpen(false);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, servicesOpen]);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className={`evo-site-header${pathname === "/" ? " is-home" : ""}`} ref={headerRef} onClick={(event) => {
      if ((event.target as HTMLElement).closest("a")) {
        setOpen(false);
        setServicesOpen(false);
      }
    }}>
      <div className="evo-shell evo-header-inner">
        <Link href="/" className="evo-header-logo" aria-label="Evo Smart Technologies home"><EvoLogo priority /></Link>
        <nav className={`evo-main-nav${open ? " is-open" : ""}`} aria-label="Main navigation" id="main-navigation">
          <Link href="/" className={isActive("/") ? "is-active" : ""}>Home</Link>
          <Link href="/about/" className={isActive("/about/") ? "is-active" : ""}>About</Link>
          <div className={`evo-nav-services${servicesOpen ? " is-expanded" : ""}`}>
            <div className="evo-nav-service-trigger">
              <Link href="/services/" className={isActive("/services/") ? "is-active" : ""}>Services</Link>
              <button type="button" aria-label="Toggle services menu" aria-expanded={servicesOpen} aria-controls="evo-services-menu" onClick={() => setServicesOpen(!servicesOpen)}><span /></button>
            </div>
            <div className="evo-services-menu" id="evo-services-menu">
              <div className="evo-services-menu-intro">
                <div>
                  <span>EVO / EXPERTISE</span>
                  <h2>Find the right expertise.</h2>
                </div>
                <p>Strategy, creativity and technology connected around your next business move.</p>
                <Link href="/services/">Explore all services <ArrowIcon /></Link>
              </div>
              <div className="evo-services-menu-links">
                {serviceCategories.map((category, index) => (
                  <section key={category.slug} className="evo-services-menu-category" aria-label={`${category.name} services`}>
                    <Link href={`/services/${category.slug}/`} className="evo-services-menu-category-title">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <strong>{category.name}</strong>
                      <ArrowIcon />
                    </Link>
                    <ul>
                      {category.services.map((service) => (
                        <li key={service.slug}>
                          <Link href={`/services/${category.slug}/${service.slug}/`}>{service.name}</Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          </div>
          <Link href="/works/" className={isActive("/works/") ? "is-active" : ""}>Work</Link>
          <Link href="/contact/" className={isActive("/contact/") ? "is-active" : ""}>Contact</Link>
          <div className="evo-mobile-nav-contact">
            <span>Dubai, United Arab Emirates</span>
            <a href="mailto:info@evosmartechnologies.com">info@evosmartechnologies.com</a>
            <a href="tel:+971525623436">+971 52 562 3436</a>
          </div>
        </nav>
        <Link href="/contact/" className="evo-header-cta">Start a project <ArrowIcon /></Link>
        <button className={`evo-menu-toggle${open ? " is-open" : ""}`} type="button" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}><span /><span /></button>
      </div>
    </header>
  );
}
