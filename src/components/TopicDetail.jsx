import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getHomeHref, getServiceHref, getTopicHref } from './serviceCatalog';
import TopicPhoto from './TopicPhoto';

export default function TopicDetail({ service, group, topic }) {
  useEffect(() => {
    document.title = `${topic.title} | VersaCraft Limited`;
  }, [topic]);

  const relatedTopics = group.topics.filter((item) => item.slug !== topic.slug);

  return (
    <section className="service-detail topic-detail section-pad">
      <a className="service-detail-back" href={getServiceHref(service)}>
        <ArrowLeft size={15} /> All {service.title} services
      </a>
      <header className="service-detail-heading">
        <div className="service-detail-copy">
          <span className="eyebrow">{service.number} / {service.title} · {group.title}</span>
          <h1>{topic.title}</h1>
          <p>{topic.description}</p>
        </div>
        <TopicPhoto topic={topic} className="topic-detail-image" />
      </header>

      <div className="topic-detail-summary">
        <span className="service-topic-mark" aria-hidden="true" />
        <div>
          <span className="eyebrow">A VERSACRAFT SERVICE</span>
          <h2>Part of {service.title}</h2>
          <p>{service.summary}</p>
        </div>
        <a href={getHomeHref('contact')}>Discuss this service <ArrowUpRight size={15} /></a>
      </div>

      {relatedTopics.length > 0 && (
        <section className="topic-related" aria-labelledby="topic-related-heading">
          <div className="topic-related-heading">
            <div><span className="eyebrow">EXPLORE MORE</span><h2 id="topic-related-heading">More in {group.title}</h2></div>
            <a href={getServiceHref(service)}>View all {service.title} <ArrowUpRight size={14} /></a>
          </div>
          <div className="topic-related-grid">
            {relatedTopics.map((item) => (
              <a className="topic-related-card" href={getTopicHref(item)} key={item.slug}>
                <TopicPhoto topic={item} />
                <div className="topic-related-copy">
                  <span className="topic-related-title">{item.title}<ArrowUpRight size={15} /></span>
                  <p>{item.description}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
