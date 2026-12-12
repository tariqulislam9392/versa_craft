import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
// Natural Earth world geometry in a Robinson projection.
import worldMapPaths from '../assets/world-map-paths.json';

export default function WorldMap({ dimBackground = false }) {
  const filterId = 'world-map-land-shadow';
  const worldMapCanvasRef = useRef(null);
  const markerRef = useRef(null);
  const tooltipRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(dimBackground);
  const [isAtTop, setIsAtTop] = useState(!dimBackground && window.scrollY === 0);
  const [locationPosition, setLocationPosition] = useState(null);
  const [isLocationOpen, setIsLocationOpen] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(dimBackground || window.scrollY > 140);
      setIsAtTop(!dimBackground && window.scrollY === 0);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, [dimBackground]);

  useEffect(() => {
    const updateLocationPosition = () => {
      const bounds = worldMapCanvasRef.current?.getBoundingClientRect();
      if (!bounds) return;
      setLocationPosition({
        left: bounds.left + bounds.width * 0.74,
        top: bounds.top + bounds.height * 0.37,
      });
    };

    updateLocationPosition();
    const resizeObserver = new ResizeObserver(updateLocationPosition);
    if (worldMapCanvasRef.current) resizeObserver.observe(worldMapCanvasRef.current);
    window.addEventListener('resize', updateLocationPosition);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateLocationPosition);
    };
  }, []);

  useEffect(() => {
    if (!isLocationOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!markerRef.current?.contains(event.target) && !tooltipRef.current?.contains(event.target)) {
        setIsLocationOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsLocationOpen(false);
    };
    const handleScroll = () => {
      if (window.scrollY > 0) setIsLocationOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isLocationOpen]);

  return (
    <>
      <div
        className={`map-stage${isScrolled ? ' is-scrolled' : ''}${dimBackground ? ' service-page-map' : ''}`}
        onDoubleClick={(event) => event.preventDefault()}
      >
        <section className="map-art map-background" aria-label="Versa Craft Limited worldwide">
          <div className="world-map-canvas" ref={worldMapCanvasRef}>
            <svg className="world-map-svg" viewBox="0 0 1000 507" role="img" aria-label="World map with Bangladesh highlighted" preserveAspectRatio="xMidYMid meet">
              <defs>
                <filter id={filterId} x="-10%" y="-10%" width="120%" height="130%">
                  <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#8195a7" floodOpacity=".45" />
                </filter>
              </defs>
              <g fill="#fff" stroke="#fff" strokeWidth=".45" strokeLinejoin="round" filter={`url(#${filterId})`}>
                {worldMapPaths.map((path, index) => <path key={index} d={path} />)}
              </g>
            </svg>
            <div className="map-background-marker" aria-hidden="true">
              <span className="marker-ring" />
              <span className="marker-core" />
            </div>
          </div>
        </section>
      </div>
      {locationPosition && (
        <div className={`map-location-overlay${isAtTop ? ' is-at-top' : ''}${isLocationOpen ? ' is-open' : ''}`}>
          <button
            className="bangladesh-marker"
            type="button"
            aria-label="Versa Craft Limited location: Shamima's Dream Villa, House 11, Road 06, DNCC, Badaldi Bawnia, Dhaka"
            aria-describedby="map-location-tooltip"
            aria-expanded={isLocationOpen}
            aria-controls="map-location-tooltip"
            disabled={!isAtTop}
            onClick={() => setIsLocationOpen((isOpen) => !isOpen)}
            ref={markerRef}
            style={{ left: locationPosition.left, top: locationPosition.top }}
          >
            <span className="marker-ring" />
            <span className="marker-core" />
          </button>
          <div
            className="map-tooltip"
            id="map-location-tooltip"
            role="tooltip"
            ref={tooltipRef}
            style={{ left: locationPosition.left, top: locationPosition.top }}
          >
            <div className="map-tooltip-heading">
              <MapPin size={15} aria-hidden="true" />
              <span>VERSACRAFT · DHAKA</span>
            </div>
            <strong>Versa Craft Limited</strong>
            <small>Shamima&apos;s Dream Villa, House # 11, Road # 06, DNCC, Badaldi Bawnia, Dhaka</small>
          </div>
        </div>
      )}
    </>
  );
}
