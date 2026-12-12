import Navbar from './components/Navbar';
import WorldMap from './components/WorldMap';
import Hero from './components/Hero';
import Services from './components/Services';
import Partners from './components/Partners';
import About from './components/About';
import Industries from './components/Industries';
import Approach from './components/Approach';
import ServiceDetail from './components/ServiceDetail';
import Footer from './components/Footer';
import { services } from './components/serviceCatalog';
import './App.css';

export default function App() {
  const serviceSlug = new URLSearchParams(window.location.search).get('service');
  const selectedService = services.find((service) => service.slug === serviceSlug);

  return (
    <>
      <Navbar />
      <WorldMap dimBackground={Boolean(selectedService)} />
      <main style={{ position: 'relative', zIndex: 2 }}>
        {selectedService ? (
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
