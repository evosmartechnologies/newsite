import type { ServiceContent } from "./service-data";
import { SmartImage } from "./ui";

export default function ServiceFeatureVisual({ service }: { service: ServiceContent }) {
  const { slug, secondaryImage, secondaryImageAlt } = service;

  if (slug === "brand-strategy-identity") {
    return <div className="evo-brand-visual"><div className="evo-brand-visual-image"><SmartImage src={secondaryImage} alt={secondaryImageAlt} /></div><div className="evo-brand-board"><span>EVO / BRAND SYSTEM</span><strong>Be<br />distinct.</strong><div><i /><i /><i /><i /></div><small>Strategy · Voice · Identity</small></div></div>;
  }

  if (slug === "web-design-development") {
    return <div className="evo-browser-visual"><div className="evo-browser-bar"><span><i /><i /><i /></span><small>yourbrand.com</small></div><div className="evo-browser-screen"><SmartImage src={secondaryImage} alt={secondaryImageAlt} /><div><span>UX</span><span>UI</span><span>DEV</span></div></div><p><i /> Thoughtful at every breakpoint</p></div>;
  }

  if (slug === "seo-digital-marketing") {
    return <div className="evo-growth-visual"><div className="evo-growth-head"><span>GROWTH / OVERVIEW</span><i>Live learning</i></div><div className="evo-growth-chart">{[38, 52, 46, 67, 74, 88, 96].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div><div className="evo-growth-channels"><span>Search<strong>Intent</strong></span><span>Content<strong>Value</strong></span><span>Paid<strong>Learning</strong></span></div><p>Signals become smarter decisions.</p></div>;
  }

  if (slug === "content-marketing") {
    return <div className="evo-editorial-visual"><div className="evo-editorial-image"><SmartImage src={secondaryImage} alt={secondaryImageAlt} /></div><div className="evo-editorial-page"><span>THE EVO JOURNAL / 01</span><h3>Good stories create their own gravity.</h3><p>Ideas, people and useful perspectives—shaped for the way your audience reads, watches and shares.</p><small>READ · WATCH · LISTEN</small></div></div>;
  }

  if (slug === "influencer-marketing") {
    return <div className="evo-creator-visual"><div><SmartImage src={service.image} alt={service.imageAlt} /></div><div><SmartImage src={secondaryImage} alt={secondaryImageAlt} /></div><aside><span>THE RIGHT FIT</span><strong>Voice</strong><strong>Audience</strong><strong>Credibility</strong><small>Reach follows relevance.</small></aside></div>;
  }

  if (slug === "talent-management") {
    return <div className="evo-talent-visual"><div><SmartImage src={secondaryImage} alt={secondaryImageAlt} /></div><span>EVO / TALENT</span><blockquote>“A career with direction beats a calendar without one.”</blockquote><div className="evo-talent-path"><i />Position<i />Partner<i />Grow</div></div>;
  }

  if (slug === "ai-solutions-automation") {
    return <div className="evo-ai-visual"><div className="evo-ai-visual-image"><SmartImage src={secondaryImage} alt={secondaryImageAlt} /></div><div className="evo-ai-visual-board"><span>EVO / RESPONSIBLE AUTOMATION</span><strong>Human intent.<br />Smarter flow.</strong><div><i>01 / APPROVED INPUT</i><i>02 / TESTED ACTION</i><i>03 / HUMAN REVIEW</i></div></div></div>;
  }

  return <div className="evo-production-visual"><div className="evo-production-frame"><SmartImage src={service.image} alt={service.imageAlt} /><span><i /> REC&nbsp;&nbsp; 4K / 24FPS</span><b>EVO ORIGINALS</b></div><div className="evo-production-timeline"><span>01 / CONCEPT</span><span>02 / CAPTURE</span><span>03 / FINISH</span></div></div>;
}
