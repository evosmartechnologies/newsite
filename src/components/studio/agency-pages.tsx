import Image from 'next/image';
import Link from 'next/link';

type ServicePageProps={
 eyebrow:string;
 title:string;
 intro:string;
 image:string;
 accent:string;
 capabilities:string[];
 promise:{title:string;copy:string}[];
 process:string[];
 stats:{value:string;label:string}[];
 testimonial:string;
 person:string;
};

export function AgencyHero({eyebrow,title,copy,image,accent,primary='/contact/',secondary='/works/'}:{eyebrow:string;title:string;copy:string;image:string;accent:string;primary?:string;secondary?:string}){
 return <section className={`agency-hero agency-accent-${accent}`}><div className="wrap agency-hero-grid"><div className="agency-hero-copy"><span className="agency-eyebrow">{eyebrow}</span><h1>{title}</h1><p>{copy}</p><div className="agency-actions"><Link className="agency-btn agency-btn-dark" href={primary}>Start a project <span>↗</span></Link><Link className="agency-btn agency-btn-light" href={secondary}>Explore work <span>↗</span></Link></div></div><div className="agency-hero-media"><Image src={image} alt={`${title} — Evo Smart Technologies`} fill sizes="(max-width: 900px) 100vw, 48vw" priority /></div></div></section>;
}

export function AgencyStats({stats}:{stats:{value:string;label:string}[]}){
 return <section className="agency-stats"><div className="wrap agency-stats-grid">{stats.map(s=><div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}</div></section>;
}

export function AgencyCapabilities({title='What we bring',items}:{title?:string;items:{title:string;copy:string}[]|string[]}){
 return <section className="agency-section"><div className="wrap"><div className="agency-section-head"><span>Capabilities</span><h2>{title}</h2></div><div className="agency-capability-grid">{items.map((item,i)=>typeof item==='string'?<article key={item}><b>{String(i+1).padStart(2,'0')}</b><h3>{item}</h3></article>:<article key={item.title}><b>{String(i+1).padStart(2,'0')}</b><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div></div></section>;
}

export function AgencyProcess({steps}:{steps:{title:string;copy:string}[]|string[]}){
 return <section className="agency-process"><div className="wrap"><div className="agency-section-head agency-section-head-light"><span>How we work</span><h2>A clear process, from first thought to final outcome.</h2></div><div className="agency-process-grid">{steps.map((step,i)=><article key={typeof step==='string'?step:step.title}><b>{String(i+1).padStart(2,'0')}</b><h3>{typeof step==='string'?step:step.title}</h3>{typeof step!=='string'&&<p>{step.copy}</p>}</article>)}</div></div></section>;
}

export function AgencyTestimonial({quote,person}:{quote:string;person:string}){
 return <section className="agency-testimonial"><div className="wrap agency-testimonial-inner"><span>Client perspective</span><blockquote>“{quote}”</blockquote><p>{person}</p></div></section>;
}

export function AgencyCTA({title='Have an ambitious project?',copy='Tell us where you want to go. We’ll help shape the smartest next step.'}:{title?:string;copy?:string}){
 return <section className="agency-cta"><div className="wrap agency-cta-inner"><div><span>Let’s make it happen</span><h2>{title}</h2><p>{copy}</p></div><Link href="/contact/">Start a conversation <b>↗</b></Link></div></section>;
}

export function ServiceDetailPage(props:ServicePageProps){
 const promiseCards=props.promise;
 return <main id="main" className="agency-page">
  <AgencyHero eyebrow={props.eyebrow} title={props.title} copy={props.intro} image={props.image} accent={props.accent}/>
  <AgencyStats stats={props.stats}/>
  <AgencyCapabilities title={props.capabilities.length?`What Evolution ${props.eyebrow.toLowerCase()} can unlock`:''} items={promiseCards}/>
  <section className="agency-split-section"><div className="agency-split-grid wrap"><div><span className="agency-kicker">Built around your goals</span><h2>Focused expertise. Connected execution.</h2></div><div><p>{props.intro} Every engagement is shaped around commercial priorities, audience needs, useful technology, and a clear path to measurement.</p><Link href="/contact/">Discuss your brief <b>↗</b></Link></div></div></section>
  <AgencyCapabilities title="Our specialist capabilities" items={props.capabilities}/>
  <AgencyProcess steps={props.process}/>
  <AgencyTestimonial quote={props.testimonial} person={props.person}/>
  <AgencyCTA/>
 </main>;
}
