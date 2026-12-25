"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";

const VIDEO_URL = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4";

export function FadeIn({ children, delay, duration = 1000, className = "" }: { children: ReactNode; delay: number; duration?: number; className?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), delay);
    return () => window.clearTimeout(timer);
  }, [delay]);

  return (
    <div className={`transition-opacity ${className}`} style={{ opacity: visible ? 1 : 0, transitionProperty: "opacity", transitionDuration: `${duration}ms` }}>
      {children}
    </div>
  );
}

export function AnimatedHeading({ text }: { text: string }) {
  const [visible, setVisible] = useState(false);
  const charDelay = 30;

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <h1 className="home-video-hero-title" aria-label={text.replace("\n", " ")} style={{ letterSpacing: "-0.04em" }}>
      {text.split("\n").map((line, lineIndex) => (
        <span className="home-video-hero-line" aria-hidden="true" key={line}>
          {Array.from(line).map((character, charIndex) => {
            const delay = (lineIndex * line.length * charDelay) + (charIndex * charDelay);
            return (
              <span
                className="home-video-hero-char"
                key={`${lineIndex}-${charIndex}`}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateX(0)" : "translateX(-18px)",
                  transitionDelay: `${delay}ms`,
                  transitionDuration: "500ms",
                }}
              >
                {character === " " ? "\u00A0" : character}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}

export default function HomeVideoHero() {
  return (
    <section className="home-video-hero" aria-label="VEX — Shaping tomorrow">
      <video className="home-video-hero-video" autoPlay loop muted playsInline preload="auto" aria-hidden="true" tabIndex={-1}>
        <source src={VIDEO_URL} type="video/mp4" />
      </video>

      <header className="home-video-navbar">
        <div className="home-video-navbar-bar liquid-glass">
          <Link href="/" className="home-video-logo" aria-label="VEX home">VEX</Link>
          <nav className="home-video-nav-links" aria-label="Hero navigation">
            <Link href="#story">Story</Link>
            <Link href="#expertise">Investing</Link>
            <Link href="#selected-work">Building</Link>
            <Link href="/contact/">Advisory</Link>
          </nav>
          <Link href="/contact/" className="home-video-nav-chat">Start a Chat</Link>
        </div>
      </header>

      <div className="home-video-hero-content">
        <div className="home-video-hero-grid">
          <div>
            <AnimatedHeading text={"Shaping tomorrow\nwith vision and action."} />
            <FadeIn delay={800} className="home-video-hero-subheading">
              <p>We back visionaries and craft ventures that define what comes next.</p>
            </FadeIn>
            <FadeIn delay={1200} className="home-video-hero-actions">
              <Link href="/contact/" className="home-video-button home-video-button-primary">Start a Chat</Link>
              <Link href="#expertise" className="home-video-button home-video-button-glass liquid-glass">Explore Now</Link>
            </FadeIn>
          </div>
          <FadeIn delay={1400} className="home-video-hero-tag-wrap">
            <div className="home-video-hero-tag liquid-glass">Investing. Building. Advisory.</div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
