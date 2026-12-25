const base='http://127.0.0.1:8000';

const industries=[
 {name:'SaaS',icon:'SaaS_Icon_2.svg',copy:'Leveraging our deep SaaS industry knowledge, we help your business accelerate user acquisition, reduce churn, and scale recurring revenue by designing tailored inbound funnels that attract, engage, and convert loyal subscribers, fueling long-term subscription growth.',tone:'industry-yellow'},
 {name:'Ecommerce',icon:'ecommerce_icon.svg',copy:'Our expertise in ecommerce enables us to partner with you to boost conversions and increase customer lifetime value through integrated multi-channel inbound campaigns that attract qualified buyers and cultivate brand loyalty.',tone:'industry-blue'},
 {name:'B2B Services',icon:'b2b_icon.svg',copy:'With a strong background in B2B marketing, we work closely with your team to shorten complex sales cycles and build trust with decision-makers by deploying carefully crafted content marketing and lead nurturing strategies that drive high-value contracts.',tone:'industry-pink'},
 {name:'Healthcare',icon:'healthcare_icon.svg',copy:'Our knowledge of healthcare regulations and patient needs allows us to support your practice by enhancing patient engagement and building credibility through compliant, educational, and SEO-optimized content that fosters trust and growth.',tone:'industry-mint'},
 {name:'Finance',icon:'finance_icon.svg',copy:'Drawing on deep finance sector experience, we help your firm build authority and attract high-value clients through inbound strategies designed for trust, transparency, and full regulatory compliance, positioning you as a market leader.',tone:'industry-purple'},
 {name:'Real Estate',icon:'real_estate_icon.svg',copy:'We apply our real estate marketing expertise to generate qualified leads and nurture long-term client relationships via hyper-localized content marketing and personalized inbound tactics, helping you stand out and close deals effectively.',tone:'industry-yellow'}
];

export default function InbouncyIndustries(){
 return <section className="inbouncy-industries" aria-labelledby="industries-title">
  <div className="wrap">
   <header className="inbouncy-industries__head">
    <span className="section-tag"><i/> Your Industry, Our Expertise</span>
    <h2 id="industries-title">Inbound Marketing for Your Industry</h2>
    <p>Partner with us to leverage inbound marketing strategies tailored to your unique business needs—driving targeted traffic, boosting engagement, and delivering measurable results. Our team combines deep industry knowledge with proven inbound tactics to ensure your campaigns perform at the highest level.</p>
   </header>
   <div className="industry-expertise-grid">
    {industries.map(industry=><article className={`industry-expertise-card ${industry.tone}`} key={industry.name}>
     <img src={`${base}/hubfs/${industry.icon}`} alt={`${industry.name} industry icon`} />
     <h3>{industry.name}</h3>
     <p>{industry.copy}</p>
    </article>)}
   </div>
   <div className="industry-expertise__cta">
    <a className="inbouncy-panel__cta" href={`${base}/contact-inbouncy.html`} target="_blank" rel="noreferrer">Let&apos;s Connect &amp; Explore <span>↗</span></a>
   </div>
  </div>
 </section>;
}
