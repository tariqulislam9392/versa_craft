import { ArrowUpRight, Network } from 'lucide-react';
import { getServiceHref, services } from './serviceCatalog';

export default function Services() {
  return (
    <section className="services section-pad" id="services">
      <div className="section-heading">
        <div><span className="eyebrow">WHAT WE DO</span><h2>One partner.<br /><em>Every solution.</em></h2></div>
        <p>From a home service visit to complex engineering and digital projects, our teams bring the right expertise together.</p>
      </div>
      <div className="service-grid">
        {services.map((service) => <article className="service-card" key={service.number}>
          <img className="service-card-image" src={service.image} alt={service.imageAlt} loading="lazy" />
          <div className="card-top"><span>{service.number} / SERVICE</span><span className="service-icon">{service.icon}</span></div>
          <h3>{service.title}</h3><p>{service.summary}</p>
          <ul>{service.groups.flatMap((group) => group.topics).slice(0, 4).map((topic) => <li key={topic.slug}><span />{topic.title}</li>)}</ul>
          <a href={getServiceHref(service)} aria-label={`Explore ${service.title}`}><ArrowUpRight size={18} /></a>
        </article>)}
      </div>
      <div className="service-note"><Network size={17} /><span>Need more than one service? We coordinate across teams, so your project works together from the start.</span><a href="#contact">Plan a project <ArrowUpRight size={14} /></a></div>
    </section>
  );
}
