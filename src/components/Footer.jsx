import { Mail, MapPin, MessageCircle } from 'lucide-react';
import logoSymbol from '../assets/vcl-symbol-clean.png';
import { getHomeHref, getServiceHref, services } from './serviceCatalog';

function SocialIcon({ name }) {
  if (name === 'WhatsApp') return <MessageCircle size={19} strokeWidth={1.8} aria-hidden="true" />;
  if (name === 'Email') return <Mail size={19} strokeWidth={1.8} aria-hidden="true" />;
  return <svg viewBox="0 0 24 24" width={19} height={19} fill="currentColor" aria-hidden="true"><path d="M5.2 8.6H2.1V22h3.1V8.6ZM3.7 2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM22 14.3c0-4-2.1-5.9-4.9-5.9a4.2 4.2 0 0 0-3.8 2.1V8.6h-3V22h3.1v-6.6c0-1.7.3-3.4 2.5-3.4s2.2 2 2.2 3.5V22H22v-7.7Z" /></svg>;
}

const socialLinks = [
  { name: 'WhatsApp', href: 'https://wa.me/8801818848850', external: true },
  { name: 'Email', href: 'mailto:info@versacraft.co', external: false },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/versacraft-limited-500828408/', external: true },
];

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-main">
          <div className="footer-brand-column"><a className="footer-logo" href={getHomeHref()} aria-label="VersaCraft Limited home"><img src={logoSymbol} alt="" /><span><strong>VersaCraft <em>Limited</em></strong><small>Multifaceted services &amp; expertise</small></span></a><p>A hybrid tech-engineering ecosystem.<br />Rooted in Bangladesh, ready for what&apos;s next.</p><address className="footer-address"><MapPin size={15} aria-hidden="true" /><span>Shamima&apos;s Dream Villa, House # 11, Road # 06, DNCC, Badaldi Bawnia, Dhaka</span></address></div>
        <div className="footer-group"><h3>About VCL</h3><a href={getHomeHref('about')}>Our story</a><a href={getHomeHref('pillars')}>Core pillars</a><a href={getHomeHref('approach')}>How we work</a><a href={getHomeHref('compliance')}>Safety &amp; compliance</a></div>
        <div className="footer-group"><h3>Resources</h3><a href="mailto:info@versacraft.co">Contact us</a><a href="mailto:support@versacraft.co">Corporate support</a><a href={getHomeHref('industries')}>Industries</a><a href={getHomeHref('partners')}>Client List</a></div>
        <div className="footer-group"><h3>Our services</h3>{services.map((service) => <a key={service.slug} href={getServiceHref(service)}>{service.title}</a>)}</div>
      </div>
      <div className="footer-bottom"><small>© {new Date().getFullYear()} VersaCraft Limited</small><a href={getHomeHref()}>Back to top ↑</a></div>
      <nav className="footer-socials" aria-label="Connect with VersaCraft">
        {socialLinks.map((social) => <a key={social.name} href={social.href} target={social.external ? '_blank' : undefined} rel={social.external ? 'noreferrer' : undefined} aria-label={`VersaCraft on ${social.name}`}><SocialIcon name={social.name} /></a>)}
      </nav>
    </footer>
  );
}
