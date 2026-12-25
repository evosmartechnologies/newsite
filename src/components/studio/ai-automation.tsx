const source='/tek-assets';

const services=[
 ['AI App Development','We develop secure and scalable AI apps for task automation and data processing.'],
 ['Custom AI Software Development','Custom programs for your processes that integrate with existing systems.'],
 ['Generative AI Development','Advanced Generative AI models for high-quality outputs across formats.'],
 ['AI Agent Solutions','AI agents and copilots trained to manage customer service and data entry.'],
 ['Enterprise AI Solutions','Scalable platforms for complex, high-volume operations and growth.'],
 ['AI Consulting','Strategies that align the right AI technology with your business goals.'],
 ['Machine Learning Models','Models that detect patterns and forecast trends for accurate planning.'],
 ['AI Integration & Optimization','Connect AI tools to current systems and optimize existing processes.']
];

const industries=['Healthcare','Real Estate','Ecommerce','Logistics and Supply Chain','Sports','Fintech','Gaming','Manufacturing'];
const process=[
 ['Problem Framing with Business Lens','We translate your challenge into a measurable business problem.'],
 ['Data Fitness & Enrichment','We curate, clean, and enrich datasets before model training.'],
 ['Model Engineering & Architecture','Modular architectures that adapt to growth and scale.'],
 ['Human-AI Workflow Integration','AI integrated into workflows to improve teamwork and decisions.'],
 ['Responsible AI Validation','Fairness, transparency, and validation built into delivery.'],
 ['Launch & Support','Deployment, monitoring, and ongoing support for sustainable results.']
];

export default function AIAutomationCopy(){
 return <div className="ai-source-copy">
  <section className="ai-source-hero">
   <div><span className="section-tag"><i/> AI &amp; Automation</span><h2>AI Development Services Built for the Demands of Tomorrow</h2><p>AI is no longer optional for growth. Evolution helps businesses adapt to future changes with custom artificial intelligence software and apps for measurable results.</p></div>
   <img src={`${source}/new-assets/images/ai-services-updated/AI-services-hero.webp`} alt="AI development" />
  </section>
  <section className="ai-source-metrics">
   {[['$500,000','saved annually'],['25%','faster workflows'],['40%','quicker decisions'],['15%','revenue growth']].map(([n,t])=><div key={n}><strong>{n}</strong><span>{t}</span></div>)}
  </section>
  <section className="ai-source-services"><h2>Our Artificial Intelligence Development Services</h2><div>{services.map(([title,copy],i)=><article key={title}><span>{String(i+1).padStart(2,'0')}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
  <section className="ai-source-models"><h2>We Have Mastered Every AI Model</h2><div>{['gpt_logo.svg','llama.svg','palm.svg','claude.svg','dall_e.svg','whisper.svg','stable.svg','micros.svg'].map(file=><img key={file} src={`${source}/new-assets/images/ai-services-updated/sol-svg/${file}`} alt={file.replace(/[_-]/g,' ').replace('.svg','')} />)}</div></section>
  <section className="ai-source-expertise"><h2>Evolution: Artificial Intelligence Expertise with Multi-Domain Depth</h2><p>We excel in the areas that matter most for impact and scalability: machine learning, generative AI and LLM engineering, deep learning, predictive analytics, NLP, data science, computer vision, speech recognition, and reinforcement learning.</p></section>
  <section className="ai-source-process"><h2>How Our AI Development Process Works</h2><div>{process.map(([title,copy],i)=><article key={title}><span>{i+1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
  <section className="ai-source-industries"><h2>Our AI-Powered Solutions Are Changing Every Industry</h2><div>{industries.map(industry=><span key={industry}>{industry}</span>)}</div></section>
  <section className="ai-source-cta"><div><span className="section-tag"><i/> Start with AI</span><h2>Take the Next Step Toward AI-Driven Innovation</h2><p>Reserve a free 30-minute consultation with our AI experts. See how our solutions can streamline processes, boost revenue, and align with your business goals.</p></div><a href="/contact/">Reserve a consultation <b>↗</b></a></section>
 </div>;
}
