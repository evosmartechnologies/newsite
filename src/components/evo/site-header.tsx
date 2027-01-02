"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { EvoLogo } from "@/app/brand";
import { ArrowIcon } from "./ui";
import {
  marketingServiceCategories,
  solutionEntries,
  technologyServiceCategories,
  type NavigationCategory,
  type NavigationLink,
} from "./navigation-data";

type MenuId = "solutions" | "marketing" | "technology";

function isWithinMenu(element: HTMLElement, target: EventTarget | null) {
  return target instanceof Node && element.contains(target);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [isCompact, setIsCompact] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});
  const headerRef = useRef<HTMLElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const hoverOpenedMenuRef = useRef<MenuId | null>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const menuToRestore = openMenu;
        setOpen(false);
        setOpenMenu(null);
        hoverOpenedMenuRef.current = null;
        if (open) mobileToggleRef.current?.focus();
        else if (menuToRestore) {
          headerRef.current?.querySelector<HTMLButtonElement>(`#evo-nav-${menuToRestore}-trigger`)?.focus();
        }
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
        setOpenMenu(null);
        hoverOpenedMenuRef.current = null;
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, openMenu]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1100px)");
    const updateCompactMode = () => setIsCompact(mediaQuery.matches);
    updateCompactMode();
    mediaQuery.addEventListener("change", updateCompactMode);
    return () => mediaQuery.removeEventListener("change", updateCompactMode);
  }, []);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);
  const closeMenus = () => {
    setOpen(false);
    setOpenMenu(null);
    hoverOpenedMenuRef.current = null;
  };
  const toggleMenu = (id: MenuId) => {
    setOpenMenu((current) => current === id ? null : id);
  };
  const toggleCategory = (id: string) => {
    setExpandedCategories((current) => ({ ...current, [id]: !(current[id] ?? !isCompact) }));
  };
  const handleMenuPointerEnter = (id: MenuId) => {
    hoverOpenedMenuRef.current = id;
    setOpenMenu(id);
  };
  const handleMenuPointerLeave = (id: MenuId, element: HTMLDivElement, relatedTarget: EventTarget | null) => {
    if (!isWithinMenu(element, relatedTarget)) {
      if (hoverOpenedMenuRef.current === id) hoverOpenedMenuRef.current = null;
      if (!element.contains(document.activeElement)) setOpenMenu(null);
    }
  };
  const handleMenuTriggerClick = (id: MenuId) => {
    if (hoverOpenedMenuRef.current === id) {
      hoverOpenedMenuRef.current = null;
      setOpenMenu(id);
    } else {
      toggleMenu(id);
    }
  };

  return (
    <header
      className={`evo-site-header${pathname === "/" ? " is-home" : ""}`}
      ref={headerRef}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("a")) closeMenus();
      }}
    >
      <div className="evo-shell evo-header-inner">
        <Link href="/" className="evo-header-logo" aria-label="Evo Smart Technologies home"><EvoLogo priority /></Link>
        <nav className={`evo-main-nav${open ? " is-open" : ""}`} aria-label="Main navigation" id="main-navigation">
          <Link href="/" className={isActive("/") ? "is-active" : ""}>Home</Link>
          <Link href="/about/" className={isActive("/about/") ? "is-active" : ""}>About</Link>
          <NavigationMenu
            id="solutions"
            title="Solutions"
            href="/solutions/"
            isActive={isActive("/solutions/")}
            isOpen={openMenu === "solutions"}
            onOpen={setOpenMenu}
            onMenuPointerEnter={handleMenuPointerEnter}
            onMenuPointerLeave={handleMenuPointerLeave}
            onMenuTriggerClick={handleMenuTriggerClick}
            introTitle="Connected business solutions."
            introCopy="Bring brand, marketing and technology together around the outcome you need."
            entries={solutionEntries}
          />
          <NavigationMenu
            id="marketing"
            title="Marketing Services"
            href="/services/"
            isActive={isActive("/services/")}
            isOpen={openMenu === "marketing"}
            onOpen={setOpenMenu}
            onMenuPointerEnter={handleMenuPointerEnter}
            onMenuPointerLeave={handleMenuPointerLeave}
            onMenuTriggerClick={handleMenuTriggerClick}
            introTitle="Marketing that works together."
            introCopy="Explore the capabilities behind Evo's approved marketing services."
            categories={marketingServiceCategories}
            categoryPrefix="marketing"
            isCompact={isCompact}
            expandedCategories={expandedCategories}
            onToggleCategory={toggleCategory}
          />
          <NavigationMenu
            id="technology"
            title="Technology Services"
            href="/technology-services/"
            isActive={isActive("/technology-services/") || isActive("/ai-automation/")}
            isOpen={openMenu === "technology"}
            onOpen={setOpenMenu}
            onMenuPointerEnter={handleMenuPointerEnter}
            onMenuPointerLeave={handleMenuPointerLeave}
            onMenuTriggerClick={handleMenuTriggerClick}
            introTitle="Technology with a clear purpose."
            introCopy="Build useful digital experiences and practical AI-enabled workflows."
            categories={technologyServiceCategories}
            categoryPrefix="technology"
            isCompact={isCompact}
            expandedCategories={expandedCategories}
            onToggleCategory={toggleCategory}
          />
          <Link href="/works/" className={isActive("/works/") ? "is-active" : ""}>Work</Link>
          <Link href="/contact/" className={isActive("/contact/") ? "is-active" : ""}>Contact</Link>
          <div className="evo-mobile-nav-contact">
            <span>Dubai, United Arab Emirates</span>
            <a href="mailto:info@evosmartechnologies.com">info@evosmartechnologies.com</a>
            <a href="tel:+971525623436">+971 52 562 3436</a>
          </div>
        </nav>
        <Link href="/contact/" className="evo-header-cta">Start a project <ArrowIcon /></Link>
        <button
          ref={mobileToggleRef}
          className={`evo-menu-toggle${open ? " is-open" : ""}`}
          type="button"
          aria-expanded={open}
          aria-controls="main-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => {
            if (open) closeMenus();
            else setOpen(true);
          }}
        >
          <span /><span />
        </button>
      </div>
    </header>
  );
}

function NavigationMenu({
  id,
  title,
  href,
  isActive,
  isOpen,
  onOpen,
  onMenuPointerEnter,
  onMenuPointerLeave,
  onMenuTriggerClick,
  introTitle,
  introCopy,
  entries,
  categories,
  categoryPrefix,
  isCompact,
  expandedCategories,
  onToggleCategory,
}: {
  id: MenuId;
  title: string;
  href: string;
  isActive: boolean;
  isOpen: boolean;
  onOpen: (id: MenuId | null) => void;
  onMenuPointerEnter: (id: MenuId) => void;
  onMenuPointerLeave: (id: MenuId, element: HTMLDivElement, relatedTarget: EventTarget | null) => void;
  onMenuTriggerClick: (id: MenuId) => void;
  introTitle: string;
  introCopy: string;
  entries?: NavigationLink[];
  categories?: NavigationCategory[];
  categoryPrefix?: string;
  isCompact?: boolean;
  expandedCategories?: Record<string, boolean>;
  onToggleCategory?: (id: string) => void;
}) {
  const panelId = `evo-nav-${id}-menu`;
  const triggerId = `evo-nav-${id}-trigger`;

  return (
    <div
      className={`evo-nav-dropdown${isOpen ? " is-expanded" : ""}`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") onMenuPointerEnter(id);
      }}
      onPointerLeave={(event) => onMenuPointerLeave(id, event.currentTarget, event.relatedTarget)}
      onBlur={(event) => {
        if (!isWithinMenu(event.currentTarget, event.relatedTarget)) onOpen(null);
      }}
    >
      <div className="evo-nav-trigger">
        <Link href={href} className={`evo-nav-trigger-link${isActive ? " is-active" : ""}`}>{title}</Link>
        <button
          id={triggerId}
          type="button"
          aria-label={`Toggle ${title} menu`}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onMenuTriggerClick(id)}
        >
          <span />
        </button>
      </div>
      <div className="evo-nav-panel" id={panelId} role="region" aria-labelledby={triggerId}>
        <div className="evo-nav-panel-inner">
          <div className="evo-nav-panel-intro">
            <span>EVO / {title.toUpperCase()}</span>
            <h2>{introTitle}</h2>
            <p>{introCopy}</p>
            {id === "marketing" && <Link href="/services/">View all eight services <ArrowIcon /></Link>}
          </div>
          {entries && <SolutionEntries entries={entries} />}
          {categories && (
            <div className={`evo-nav-categories evo-nav-categories-${id}`}>
              {categories.map((category, index) => {
                const categoryId = `${categoryPrefix ?? id}-${index}`;
                const expanded = expandedCategories?.[categoryId] ?? !isCompact;
                return (
                  <section className="evo-nav-category" key={category.title}>
                    <button
                      type="button"
                      className="evo-nav-category-toggle"
                      aria-expanded={expanded}
                      aria-controls={`${categoryId}-links`}
                      onClick={() => onToggleCategory?.(categoryId)}
                    >
                      <span className="evo-nav-category-title-wrap">
                        <span className="evo-nav-category-heading">
                          {id === "marketing" && <span className="evo-nav-category-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>}
                          <span>{category.title}</span>
                        </span>
                        {category.primaryServices && (
                          <small className="evo-nav-category-primary">
                            {category.primaryServices.join(" + ")}
                          </small>
                        )}
                      </span>
                      <i aria-hidden="true" />
                    </button>
                    <ul id={`${categoryId}-links`} className="evo-nav-category-links" hidden={!expanded}>
                      {category.links.map((item) => (
                        <li key={item.label}>
                          <Link href={item.href}>
                            <span>{item.label}</span>
                            {item.description && <small>{item.description}</small>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SolutionEntries({ entries }: { entries: NavigationLink[] }) {
  return (
    <div className="evo-nav-solution-grid">
      {entries.map((entry, index) => (
        <Link href={entry.href} className="evo-nav-solution-card" key={entry.label}>
          <span>{String(index + 1).padStart(2, "0")} / EVO SOLUTION</span>
          <strong>{entry.label}</strong>
          {entry.description && <small>{entry.description}</small>}
          <ArrowIcon />
        </Link>
      ))}
    </div>
  );
}
