'use client';

import {useState} from 'react';

const base='http://127.0.0.1:8000';

const tabs=[
 {label:'Inbound Marketing',icon:`${base}/hubfs/Inbouncy%20Website%20SVG%20Icons/lead%20generation%202.svg`,title:'Inbound Marketing Services',tagline:'Drive Sustainable Growth with Inbound Strategies',price:'Starting at $665/Month',description:['Attract, engage, and delight your ideal customers through personalized inbound marketing strategies. We craft compelling content, optimize campaigns, and nurture leads to drive conversions.','Focus on long-term growth while reducing customer acquisition costs. Inbound helps you grow smarter, not harder.'],bullets:['Inbound Marketing Strategy','Conversion Focused Content','Demand & Lead Generation','Data-Driven Campaigns','Marketing Automation','Email Marketing'],image:`${base}/hs-fs/hubfs/Website%20Images/Inbound%20marketingfdb5.jpg`,alt:'Inbound marketing'},
 {label:'HubSpot',icon:`${base}/hubfs/Inbouncy_2024/Images/Blog/hubspot.svg`,title:'HubSpot Services',tagline:'Unlock HubSpot’s Full Potential',price:'Starting at $665/Month',description:['We specialize in HubSpot setup, onboarding, and management to optimize your marketing, sales, and customer service operations. From CRM implementation to automations, we make HubSpot work for your business.','Drive efficiency, improve customer experience, and increase ROI with our expert HubSpot services.'],bullets:['HubSpot setup & administration','Campaign Management','Custom automations','RevOps management','HubSpot analytics'],image:`${base}/hs-fs/hubfs/Homepage%20%20Services%20%26%20Pricing%20(400x643px)5814.jpg`,alt:'HubSpot services'},
 {label:'Advanced SEO',icon:`${base}/hubfs/Inbouncy_2024/Images/Home/icon-3.svg`,title:'Search Everywhere Optimization',tagline:'Dominate Search Engines and AI platforms',price:'Starting at $665/Month',description:['Boost your visibility on both traditional search engines and next-gen AI platforms like ChatGPT, Gemini, Perplexity, and Claude. We focus on both on-page and off-page optimization to improve rankings and drive organic traffic.','Stay ahead of your competition with a cutting-edge approach and convert more visitors with higher search rankings.'],bullets:['On-page, Off-page, & Technical SEO','AI Platform Optimization','SEO Audit & Content Audit','Keyword Research & Content Strategy','SEO-friendly Content','Performance Analysis'],image:`${base}/hs-fs/hubfs/Website%20Images/SEO%20Portrait8658.jpg`,alt:'SEO portrait'},
 {label:'PPC',icon:`${base}/hubfs/Inbouncy_2024/Images/Home/icon-4.svg`,title:'PPC Services',tagline:'Maximize ROI with Paid Ads',price:'Starting at $665/Month',description:['Run high-performing Google Ads, Meta Ads, and more with our PPC management services. We optimize every dollar you spend to drive maximum conversions and ROI.','From keyword research to ongoing campaign improvements, we handle it all. Get faster results with data-driven ad strategies.'],bullets:['Google & Meta Ads','Conversion Tracking Setup','Keyword & Bid Management','Performance Reporting'],image:`${base}/hs-fs/hubfs/Website%20Images/ppc%20service%20pricing5164.jpg`,alt:'PPC service pricing'},
 {label:'UX UI Design',icon:`${base}/hubfs/Inbouncy_2024/Images/Home/icon-1.svg`,title:'UX UI Design',tagline:'Design That Converts',price:'Starting at $2,200',description:['We craft user-centric designs that enhance engagement and drive conversions. Our UX/UI services focus on creating seamless digital experiences that keep users coming back.','Delight your users with a high-impact, intuitive design.'],bullets:['User-Centric Designs','Conversion-Focused Layouts','Responsive & Adaptive UI','Wireframes & Interactive Prototypes','Accessibility compliance'],image:`${base}/hs-fs/hubfs/Website%20Images/UXUI6adc.jpg`,alt:'UX UI design'},
 {label:'Website Development',icon:`${base}/hubfs/Inbouncy_2024/Images/Home/icon-2.svg`,title:'Website Development Services',tagline:'Build Fast & Scalable Websites',price:'Starting at $1,200',description:['Our web development services focus on creating fast, scalable, and secure websites that deliver results. We specialize in WordPress, Shopify, and custom solutions tailored to your needs.','With a focus on performance and SEO optimization, we build websites that rank and convert. Elevate your online presence today.'],bullets:['WordPress, HubSpot, Shopify development','Custom web solutions','Website maintenance support','SEO-friendly structures'],image:`${base}/hs-fs/hubfs/Website%20Images/Web%20Development%20Pricing9de1.jpg`,alt:'Web development pricing'},
 {label:'Integration & Migration',icon:`${base}/hubfs/Inbouncy%20Website%20SVG%20Icons/Tech%20Integration%202.svg`,title:'Integration & Migration Services',tagline:'Seamlessly Connect & Migrate Data',price:'Starting at $1,000',description:['Simplify complex system integrations and migrations with our expert services. We ensure your CRM, CMS, and other tools are seamlessly connected for maximum efficiency.','Future-proof your tech stack with smooth integrations and migrations.'],bullets:['CRM integrations','Website migrations','API & workflow setup','Data integrity assurance','Minimal downtime guarantee'],image:`${base}/hs-fs/hubfs/Website%20Images/Integration%20%26%20Migration%20Services%20Vertical7283.jpg`,alt:'Integration and migration services'}
] as const;

export default function InbouncyServices(){
 const [active,setActive]=useState(0);
 const service=tabs[active];
 return <section className="inbouncy-services" aria-labelledby="pricing-title">
  <div className="wrap">
   <header className="inbouncy-services__head">
    <span className="section-tag"><i/> Transparent &amp; Flexible</span>
    <h2 id="pricing-title">Services &amp; Pricing Overview</h2>
    <p>Explore our flexible digital marketing solutions designed to help your business scale effortlessly, with transparent pricing tailored to your budget and needs.</p>
   </header>
   <div className="inbouncy-tabs" role="tablist" aria-label="Services">
    {tabs.map((tab,index)=><button id={`pricing-tab-${index}`} key={tab.label} role="tab" aria-selected={active===index} aria-controls="pricing-panel" onClick={()=>setActive(index)}><img src={tab.icon} alt="" /><span>{tab.label}</span></button>)}
   </div>
   <div className="inbouncy-panel" id="pricing-panel" role="tabpanel" aria-labelledby={`pricing-tab-${active}`}>
    <div className="inbouncy-panel__copy">
     <span className="inbouncy-panel__eyebrow">{service.title}</span>
     <h3>{service.tagline}</h3>
     <p className="inbouncy-panel__price"><strong>{service.price}</strong> <span>(Customizable)</span></p>
     {service.description.map(p=><p key={p}>{p}</p>)}
     <p className="inbouncy-panel__includes"><strong>Our comprehensive {service.title} include:</strong></p>
     <ul>{service.bullets.map(item=><li key={item}>{item}</li>)}</ul>
     <a className="inbouncy-panel__cta" href="/solutions/">Explore More <span>↗</span></a>
    </div>
    <div className="inbouncy-panel__image"><img src={service.image} alt={service.alt} /></div>
   </div>
  </div>
 </section>;
}
