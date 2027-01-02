"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowIcon, SmartImage } from "./ui";
import type { MarketingCapability } from "./marketing-category-data";

export default function MarketingCapabilityScroller({
  categoryTitle,
  items,
}: {
  categoryTitle: string;
  items: MarketingCapability[];
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    pointerId: -1,
    startX: 0,
    startScrollLeft: 0,
    isDragging: false,
  });
  const suppressClickRef = useRef(false);
  const [canScrollBackward, setCanScrollBackward] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const scrollerId = `marketing-solutions-${categoryTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const updateScrollState = () => {
      setCanScrollBackward(scroller.scrollLeft > 2);
      setCanScrollForward(scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 2);
    };

    updateScrollState();
    scroller.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      scroller.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [items.length]);

  const scrollByCards = (direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const card = scroller.querySelector<HTMLElement>(".evo-marketing-capability-card");
    const gap = Number.parseFloat(getComputedStyle(scroller).columnGap) || 0;
    const step = card ? card.offsetWidth + gap : scroller.clientWidth * 0.8;
    scroller.scrollBy({ left: direction * step * 2, behavior: "smooth" });
  };

  return (
    <div className="evo-marketing-scroller">
      <div className="evo-marketing-scroller-heading">
        <h3>Highlighted Solutions</h3>
        <div className="evo-marketing-scroller-controls">
          <button
            type="button"
            aria-label={`Scroll ${categoryTitle} solutions backward`}
            aria-controls={scrollerId}
            disabled={!canScrollBackward}
            onClick={() => scrollByCards(-1)}
          >
            <ArrowIcon diagonal={false} />
          </button>
          <button
            type="button"
            aria-label={`Scroll ${categoryTitle} solutions forward`}
            aria-controls={scrollerId}
            disabled={!canScrollForward}
            onClick={() => scrollByCards(1)}
          >
            <ArrowIcon diagonal={false} />
          </button>
        </div>
      </div>
      <div
        ref={scrollerRef}
        id={scrollerId}
        className={`evo-marketing-capability-scroller${isDragging ? " is-dragging" : ""}`}
        role="region"
        aria-label={`Highlighted solutions for ${categoryTitle}`}
        tabIndex={0}
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse" || event.button !== 0) return;
          dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startScrollLeft: event.currentTarget.scrollLeft,
            isDragging: false,
          };
        }}
        onPointerMove={(event) => {
          const drag = dragRef.current;
          if (event.pointerId !== drag.pointerId) return;

          const distance = event.clientX - drag.startX;
          if (!drag.isDragging && Math.abs(distance) > 5) {
            drag.isDragging = true;
            suppressClickRef.current = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            setIsDragging(true);
          }

          if (drag.isDragging) {
            event.currentTarget.scrollLeft = drag.startScrollLeft - distance;
          }
        }}
        onPointerUp={(event) => {
          const drag = dragRef.current;
          if (event.pointerId !== drag.pointerId) return;

          if (drag.isDragging && event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
            setIsDragging(false);
            window.setTimeout(() => {
              suppressClickRef.current = false;
            }, 0);
          }
          dragRef.current.pointerId = -1;
          dragRef.current.isDragging = false;
        }}
        onPointerCancel={() => {
          dragRef.current.pointerId = -1;
          dragRef.current.isDragging = false;
          suppressClickRef.current = false;
          setIsDragging(false);
        }}
        onClickCapture={(event) => {
          if (!suppressClickRef.current) return;
          event.preventDefault();
          event.stopPropagation();
          suppressClickRef.current = false;
        }}
      >
        {items.map((item, index) => (
          <article className="evo-marketing-capability-card" key={`${item.serviceSlug}-${item.title}`}>
            <Link href={item.href} aria-label={`${item.title} — ${item.serviceName}`}>
              <div className="evo-marketing-capability-image">
                <SmartImage
                  src={item.image}
                  alt={item.imageAlt}
                  sizes="(max-width: 700px) 84vw, (max-width: 1100px) 58vw, 31vw"
                />
                <span>{item.serviceName}</span>
                <i>{String(index + 1).padStart(2, "0")}</i>
              </div>
              <div className="evo-marketing-capability-copy">
                <h4>{item.title}</h4>
                <p>{item.copy}</p>
                <span className="evo-marketing-capability-link">Explore capability <ArrowIcon /></span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
