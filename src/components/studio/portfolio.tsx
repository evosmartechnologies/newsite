'use client';

import {useMemo,useState} from 'react';
import portfolioData from './portfolio-data.json';

const tabs=[
 {value:'All',label:'All work'},
 {value:'Corporate',label:'Business'},
 {value:'Ecommerce',label:'Online shops'},
 {value:'Social',label:'Social & community'},
 {value:'Entertainment',label:'Entertainment'},
 {value:'Fashion',label:'Fashion'},
 {value:'Gaming',label:'Games'},
 {value:'Healthcare',label:'Health & wellbeing'},
 {value:'Logistics',label:'Logistics'},
 {value:'Oil & Gas',label:'Energy'},
 {value:'Real Estate',label:'Property'},
 {value:'Automobile',label:'Automotive'},
 {value:'Education',label:'Education'},
 {value:'AI',label:'AI & technology'},
];
const asset='/tek-assets';

function categoryFor(project:{title:string;description:string}) {
 const text=`${project.title} ${project.description}`.toLowerCase();
 if(/ai|chat|gpt|strategy|analysis|tutor/.test(text)) return 'AI';
 if(/game|gaming|puzzle|play|racing/.test(text)) return 'Gaming';
 if(/health|wellness|fitness|medical|nurse|pharmacy/.test(text)) return 'Healthcare';
 if(/ecommerce|retail|shopping|store/.test(text)) return 'Ecommerce';
 if(/real estate|property|leasing/.test(text)) return 'Real Estate';
 if(/logistic|delivery|shipping|transport/.test(text)) return 'Logistics';
 if(/oil|gas/.test(text)) return 'Oil & Gas';
 if(/education|learning|school|tutor/.test(text)) return 'Education';
 if(/auto|car|vehicle/.test(text)) return 'Automobile';
 if(/social|dating|chat|music/.test(text)) return 'Social';
 if(/fashion|clothing|wear/.test(text)) return 'Fashion';
 if(/entertainment|movie|media|stream/.test(text)) return 'Entertainment';
 return 'Corporate';
}

export default function Portfolio(){
 const [active,setActive]=useState('All');
 const projects=useMemo(()=>portfolioData.map(p=>({...p,category:categoryFor(p)})),[]);
 const visible=active==='All'?projects:projects.filter(p=>p.category===active);
 return <main className="evo-portfolio">
  <section className="evo-portfolio-hero">
   <div className="wrap evo-portfolio-hero-grid">
    <div>
     <span className="section-tag"><i/> Our work</span>
     <h1>Good ideas, made for real life.</h1>
     <p>We like to start by listening. Then we bring strategy, thoughtful design and technology together to make something useful for the people who will use it. Here are a few projects our team has helped bring to life.</p>
     <ul><li>A plan shaped around your goals</li><li>Technology that makes sense</li><li>Experiences made for real people</li><li>Ideas carried through with care</li></ul>
    </div>
    <form className="evo-portfolio-form"><h2>Tell us what you have in mind</h2><label>Your name<input name="name"/></label><label>Work email<input name="email" type="email"/></label><label>Phone number<input name="phone"/></label><label>What would you like to work on?<textarea rows={3}/></label><small>By sharing your details, you agree to our Privacy Policy.</small><button type="button">Let’s talk</button></form>
   </div>
  </section>
  <section className="evo-featured">
   <div className="wrap"><h2>We’ve been featured in</h2><div className="evo-featured-logos">
    {['forbes-logo.webp','inc-logo.webp','entrepreneur-logo.webp','yahoo-logo.webp','yec-logo.webp','cms-logo.webp'].map(file=><img key={file} src={`${asset}/new-assets/images/common/feature-logo/${file}`} alt={file.replace('-logo.webp','')} />)}
   </div></div>
  </section>
  <section className="evo-case-intro"><div className="wrap"><span className="section-tag"><i/> Project stories</span><h2>A closer look at the work</h2><p>Every project starts with a different need. Browse apps, websites, platforms and digital experiences, and see how each idea took shape.</p></div></section>
  <section className="evo-portfolio-cases"><div className="wrap">
   <div className="evo-portfolio-tabs" aria-label="Filter projects by type">{tabs.map(tab=><button type="button" key={tab.value} className={active===tab.value?'active':''} aria-pressed={active===tab.value} onClick={()=>setActive(tab.value)}>{tab.label}</button>)}</div>
   <p className="evo-portfolio-count" aria-live="polite">Showing {visible.length} {visible.length===1?'project':'projects'}</p>
   <div className="evo-portfolio-grid">{visible.map(project=>{
    const slug=project.href.match(/([^/]+)\.html$/)?.[1];
    return <article className="evo-portfolio-card" key={project.title}>
     <div className="evo-portfolio-card-images"><img className="front" src={project.front} alt={project.title}/>{project.back&&<img className="back" src={project.back} alt="" />}</div>
     <div className="evo-portfolio-card-copy"><span>Project story</span><h3>{project.title}</h3><p>{project.description}</p>{slug&&<a href={`/tek-case/${slug}/`} target="_top">See the project <b>↗</b></a>}</div>
    </article>;
   })}</div>
  </div></section>
 </main>;
}
