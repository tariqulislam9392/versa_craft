import Navbar from './components/Navbar';
import WorldMap from './components/WorldMap';
import Hero from './components/Hero';
import Services from './components/Services';
import Partners from './components/Partners';
import About from './components/About';
import Industries from './components/Industries';
import Approach from './components/Approach';
import ServiceDetail from './components/ServiceDetail';
import TopicDetail from './components/TopicDetail';
import Footer from './components/Footer';
import { services } from './components/serviceCatalog';
import './App.css';

export default function App() {
  const serviceSlug = new URLSearchParams(window.location.search).get('service');
  const topicSlug = new URLSearchParams(window.location.search).get('topic');
  const selectedTopicEntry = services.flatMap((service) => service.groups.flatMap((group) =>
    group.topics.map((topic) => ({ service, group, topic })),
  )).find(({ topic }) => topic.slug === topicSlug);
  const selectedService = selectedTopicEntry?.service || services.find((service) => service.slug === serviceSlug);

  return (
    <>
      <Navbar />
      <WorldMap dimBackground={Boolean(selectedService)} />
      <main style={{ position: 'relative', zIndex: 2 }}>
        {selectedTopicEntry ? (
          <TopicDetail {...selectedTopicEntry} />
        ) : selectedService ? (
          <ServiceDetail service={selectedService} />
        ) : (
          <>
            <Hero />
            <About />
            <Services />
            <Industries />
            <Approach />
            <Partners />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
