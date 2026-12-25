'use client';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {EvoLogo} from '@/app/brand';
import {projects} from './content';
import {WorkCard} from './shared';

export function Header(){
 const [open,setOpen]=useState(false);const ref=useRef<HTMLElement>(null);
 useEffect(()=>{if(!open)return;const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape'){setOpen(false);ref.current?.querySelector<HTMLButtonElement>('button')?.focus();}};document.addEventListener('keydown',onKey);return()=>document.removeEventListener('keydown',onKey)},[open]);
 return <header className="nav-shell tek-nav-shell" ref={ref}>
  <div className="floating-nav tek-floating-nav">
   <Link href="/" className="brand tek-brand" aria-label="Evo Smart Technologies home" onClick={()=>setOpen(false)}><EvoLogo priority/></Link>
   <nav className={open?'nav-links tek-nav-links open':'nav-links tek-nav-links'} aria-label="Main navigation" id="main-navigation">
    <Link className="tek-nav-link active" href="/" onClick={()=>setOpen(false)}>Home</Link>
    <div className="tek-nav-item">
     <Link className="tek-nav-link" href="/solutions/" onClick={()=>setOpen(false)}>Services</Link>
       <div className="tek-mega-menu tek-mega-services">
        <div className="tek-mega-intro"><strong>Built to Win</strong><p>Transforming business with future-ready tech solutions for accelerated digital growth.</p></div>
        <div className="tek-mega-column tek-mega-static-column"><strong>Marketing Services</strong><strong className="tek-mega-subhead">Demand Generation</strong><span>Advanced SEO</span><span>Inbound Lead Generation</span><span>Marketing Automation</span><span>Revenue Operations</span><span>Ecommerce Marketing</span><span>Email Marketing</span><span>Content Marketing</span><span>Paid Media Ads</span></div>
        <div className="tek-mega-column"><strong>Custom Software Development</strong><Link href="/solutions/">ERP solution</Link><Link href="/solutions/">CRM Solution</Link><Link href="/solutions/">CMS Solution</Link><strong>Artificial Intelligence</strong><Link href="/ai-automation/">Generative AI</Link><Link href="/ai-automation/">AI Agent Development</Link></div>
        <div className="tek-mega-column"><strong>Web Development</strong><Link href="/solutions/#websites">Ecommerce Website Development</Link><Link href="/solutions/#websites">Web Portals</Link><strong>Cloud Services</strong><Link href="/solutions/#automation">Cloud Application Development</Link><Link href="/solutions/#automation">Cloud Migration</Link></div>
        <div className="tek-mega-column"><strong>Digital Marketing Services</strong><Link href="/solutions/#marketing">Social Media Marketing</Link><Link href="/solutions/#marketing">Search Engine Marketing</Link><Link href="/solutions/#marketing">Search Engine Optimization</Link><strong>Staff Augmentation</strong><Link href="/solutions/">Hire Android App Developer</Link><Link href="/solutions/">Hire iOS App Developer</Link></div>
     </div>
    </div>
      <div className="tek-nav-item">
       <Link className="tek-nav-link" href="/industries/" onClick={()=>setOpen(false)}>Industries</Link>
       <div className="tek-mega-menu tek-mega-industries">
        <div className="tek-mega-intro"><strong>Built to Win</strong><p>Industry-focused solutions for real-world challenges.</p></div>
        <div className="tek-mega-column"><strong>Industries</strong><Link href="/industries/">Automotive</Link><Link href="/industries/">Education</Link><Link href="/industries/">Real Estate</Link><Link href="/industries/">Logistics</Link></div>
        <div className="tek-mega-column"><strong>&nbsp;</strong><Link href="/industries/">Healthcare</Link><Link href="/industries/">Music</Link><Link href="/industries/">SAAS</Link><Link href="/industries/">Retail</Link></div>
        <div className="tek-mega-column"><strong>&nbsp;</strong><Link href="/industries/">On-Demand</Link><Link href="/industries/">eCommerce</Link><Link href="/industries/">Fintech</Link></div>
       </div>
      </div>
      <div className="tek-nav-item">
       <Link className="tek-nav-link" href="/solutions/" onClick={()=>setOpen(false)}>Technologies</Link>
       <div className="tek-mega-menu tek-mega-technologies">
        <div className="tek-mega-intro"><strong>Built to Win</strong><p>Modern platforms and languages for dependable digital products.</p></div>
        <div className="tek-mega-column"><strong>Languages</strong><Link href="/solutions/">.Net</Link><Link href="/solutions/">HTML5</Link><Link href="/solutions/">Java</Link><Link href="/solutions/">Node.Js</Link><Link href="/solutions/">PHP</Link><Link href="/solutions/">Python</Link></div>
        <div className="tek-mega-column"><strong>Platforms</strong><Link href="/solutions/">Azure</Link><Link href="/solutions/">GCP</Link><Link href="/solutions/">Oracle</Link><Link href="/solutions/">SAP</Link></div>
       </div>
      </div>
      <div className="tek-nav-item">
       <Link className="tek-nav-link" href="/#faq" onClick={()=>setOpen(false)}>Insights</Link>
       <div className="tek-mega-menu tek-mega-insights">
        <div className="tek-mega-intro"><strong>Built to Win</strong><p>Ideas, news, and practical perspectives from our team.</p></div>
        <div className="tek-mega-column"><strong>Company</strong><Link href="/about-us/">About Evo</Link><Link href="/about-us/">Press</Link><Link href="/about-us/">Referral Program</Link><Link href="/about-us/">Life At Evo</Link></div>
        <div className="tek-mega-column"><strong>Learn</strong><Link href="/#faq">Podcast</Link><Link href="/works/">Evo Reviews</Link><Link href="/#faq">Blogs</Link><Link href="/#faq">Events</Link></div>
       </div>
      </div>
    <Link className="tek-nav-link" href="/works/" onClick={()=>setOpen(false)}>Portfolio</Link>
   </nav>
     <Link className="nav-contact tek-nav-contact" href="/contact/" onClick={()=>setOpen(false)}>Get A Quote</Link>
   <button className="menu-toggle tek-menu-toggle" aria-expanded={open} aria-controls="main-navigation" aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>{open?'×':'☰'}</button>
  </div>
 </header>;
}
export function WorkExplorer(){const [filter,setFilter]=useState('All');const [industry,setIndustry]=useState('All');const items=projects.filter(p=>(filter==='All'||p.category===filter)&&(industry==='All'||p.industry===industry));
 useEffect(()=>{const value=new URLSearchParams(window.location.search).get('industry');if(value&&projects.some(p=>p.industry===value)){const timer=setTimeout(()=>setIndustry(value),0);return()=>clearTimeout(timer)}},[]);
 return <><div className="work-filters"><div className="filter-chips" aria-label="Filter projects">{['All','Brand & strategy','Websites & commerce','Digital marketing','AI & automation','Case study'].map(c=><button key={c} onClick={()=>setFilter(c)} aria-pressed={filter===c}>{c}</button>)}</div><label>Industry<select value={industry} onChange={e=>setIndustry(e.target.value)}>{['All',...new Set(projects.map(p=>p.industry))].map(c=><option key={c}>{c}</option>)}</select></label></div><p className="results-count" aria-live="polite">{items.length} {items.length===1?'project':'projects'}</p><div className="work-grid">{items.map(p=><WorkCard key={p.slug} project={p}/>)}</div>{!items.length&&<div className="empty-state"><h2>No matching concepts yet.</h2><p>Try another filter, or tell us about your industry.</p><button className="btn" onClick={()=>{setFilter('All');setIndustry('All')}}>Reset filters</button></div>}</>;
}
export function EnquiryForm() {
 return <form className="enquiry-form" onSubmit={e=>{
  e.preventDefault();
  const d=new FormData(e.currentTarget);
  const optional=(name:string)=>String(d.get(name)||'Not provided').trim();
  const text=`Hello Evo Smart Technologies!\n\nName: ${String(d.get('name')).trim()}\nEmail: ${d.get('email')}\nPhone: ${d.get('phone')}\nBrand / company: ${optional('brand')}\nWebsite or social profile: ${optional('website')}\nCountry or service location: ${optional('location')}\nInterested in: ${d.get('service')}\nDesired timing: ${d.get('timing')}\nProject goal or challenge: ${String(d.get('project')).trim()}`;
  window.location.assign(`https://wa.me/971525623436?text=${encodeURIComponent(text)}`);
 }}>
  <div className="form-row">
   <label>Your name*<input name="name" autoComplete="name" required maxLength={100} placeholder="How should we call you?"/></label>
   <label>Work email*<input name="email" type="email" autoComplete="email" required maxLength={160} placeholder="you@company.com"/></label>
  </div>
  <div className="form-row">
   <label>Phone number*<input name="phone" type="tel" autoComplete="tel" required maxLength={30} placeholder="+971"/></label>
   <label>Company or brand<input name="brand" autoComplete="organization" maxLength={120} placeholder="Your company name"/></label>
  </div>
  <div className="form-row">
   <label>Website or social profile<input name="website" maxLength={200} placeholder="https://... or @handle"/></label>
   <label>Country or service location<input name="location" autoComplete="country-name" maxLength={100} placeholder="Where is your business based?"/></label>
  </div>
  <div className="form-row">
   <label>Service you’re interested in<select name="service" defaultValue="Not sure yet">
    <option>Not sure yet</option>
    <option>Brand strategy and identity</option>
    <option>Web design and development</option>
    <option>SEO and digital marketing</option>
    <option>Content marketing</option>
    <option>Influencer marketing</option>
    <option>Talent management</option>
    <option>Photography and content production</option>
    <option>AI and business automation</option>
   </select></label>
   <label>Desired timing<select name="timing" defaultValue="Still exploring">
    <option>Still exploring</option>
    <option>As soon as practical</option>
    <option>Within 1–3 months</option>
    <option>More than 3 months</option>
   </select></label>
  </div>
  <label>Project goal or challenge*<textarea required name="project" maxLength={1500} rows={5} placeholder="What are you trying to make happen? If your plans are still taking shape, tell us what you’re trying to solve."/></label>
  <button type="submit" className="btn">Review details in WhatsApp <span aria-hidden="true">↗</span></button>
  <p className="form-note">Your details open as a WhatsApp draft. Review it and send it when you’re ready.</p>
 </form>;
}
