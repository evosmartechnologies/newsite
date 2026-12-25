const base='http://127.0.0.1:8000';

const steps=[
 {title:'Schedule a Call',icon:'process-1.svg'},
 {title:'Talk to Experts',icon:'process-2.svg'},
 {title:'Choose a Plan',icon:'process-3.svg'},
 {title:'Get Started',icon:'process-4.svg'}
];

const arrows=['arrow-icon01.svg','arrow-icon02.svg','arrow-icon03.svg'];

export default function InbouncyProcess(){
 return <section className="inbouncy-process" aria-labelledby="process-title">
  <div className="wrap">
   <header className="inbouncy-process__head">
    <h2 id="process-title">Our 4-Step Simple Process</h2>
    <p>Very Easy to Get Started with Us.</p>
   </header>
   <div className="process-steps">
    {steps.map((step,index)=><div className="process-step-wrap" key={step.title}>
     <div className="process-step">
      <span className="process-step__number">0{index+1}</span>
      <img className="process-step__icon" src={`${base}/hubfs/${step.icon}`} alt="" />
      <h3>{step.title}</h3>
     </div>
     {index<arrows.length&&<img className={`process-arrow process-arrow-${index+1}`} src={`${base}/hubfs/raw_assets/public/Inbouncy_2024/images/icons/${arrows[index]}`} alt="" />}
    </div>)}
   </div>
   <div className="inbouncy-process__cta">
    <a className="inbouncy-panel__cta" href={`${base}/contact-inbouncy.html`} target="_blank" rel="noreferrer">Let&apos;s Connect &amp; Explore <span>↗</span></a>
   </div>
  </div>
 </section>;
}
