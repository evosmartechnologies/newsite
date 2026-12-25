import {Tag,Photo,FAQ} from '@/components/studio/shared';
import {EnquiryForm} from '@/components/studio/client';
export const metadata={
 title:{absolute:'Contact Evo Smart Technologies | Start a Project'},
 description:'Tell Evo about your website, marketing, content, creator or production project. Share your goals and we’ll discuss the right next step.',
};
export default function Contact(){return <main id="main"><section className="wrap contact-page contact-layout" id="contact"><div><Tag>Start a project</Tag><h1>Tell us what you want to make happen.</h1><p>Give us a little context about your business, the people you want to reach and the work you have in mind. If your plans are still taking shape, tell us what you’re trying to solve. We’ll discuss fit, scope and a useful next step.</p><div className="contact-person"><Photo name="hero-coffee"/><span>A real conversation.<br/><strong>A thoughtful next step.</strong></span></div><div className="contact-direct"><a href="mailto:info@evosmartechnologies.com">info@evosmartechnologies.com ↗</a><a href="tel:+971525623436">+971 52 562 3436 ↗</a><address>DBC Building, Door No. 118<br/>Dubai, United Arab Emirates</address></div></div><EnquiryForm/></section><FAQ/></main>}
