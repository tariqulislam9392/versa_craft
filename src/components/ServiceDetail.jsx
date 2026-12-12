import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getHomeHref, getTopicHref, services } from './serviceCatalog';
import TopicPhoto from './TopicPhoto';

export default function ServiceDetail({ service }) {
  useEffect(() => {
    document.title = `${service.title} | VersaCraft Limited`;
  }, [service]);

  return (
    <section className="service-detail section-pad">
      <a className="service-detail-back" href={getHomeHref('services')}>
        <ArrowLeft size={15} /> All services
      </a>
      <header className="service-detail-heading">
        <div className="service-detail-copy">
          <span className="eyebrow">{service.number} / SERVICE</span>
          <h1>{service.title}</h1>
          <p>{service.summary}</p>
        </div>
        <img className="service-detail-image" src={service.image} alt={service.imageAlt} width="720" height="440" />
      </header>
      <div className="service-detail-groups">
        {service.groups.map((group) => (
          <section className="service-detail-group" key={group.title}>
            <h2>{group.title}</h2>
            <div className="service-topic-grid">
              {group.topics.map((topic) => (
                <article className="service-topic" id={`topic-${topic.slug}`} key={topic.slug}>
                  <a className="service-topic-link" href={getTopicHref(topic)}>
                    <TopicPhoto topic={topic} />
                    <div className="service-topic-copy">
                      <span className="service-topic-mark" aria-hidden="true" />
                      <h3>{topic.title}</h3>
                      <p>{topic.description}</p>
                    </div>
                  </a>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="service-detail-cta">
        <div>
          <span className="eyebrow">LET&apos;S DISCUSS YOUR REQUIREMENTS</span>
          <h2>Need help with {service.title}?</h2>
        </div>
        <a className="button-primary" href="#contact" onClick={(event) => {
          event.preventDefault();
          window.dispatchEvent(new Event('versaCraft:open-contact-options'));
        }}>Talk to our team <ArrowUpRight size={16} /></a>
      </div>
      <nav className="service-detail-pagination" aria-label="Other services">
        {services.filter((item) => item.slug !== service.slug).map((item) => (
          <a href={`?service=${item.slug}`} key={item.slug}>{item.title}<ArrowUpRight size={14} /></a>
        ))}
      </nav>
    </section>
  );
}
