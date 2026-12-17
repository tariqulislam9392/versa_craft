import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, Menu, MessageCircle, UserRound, X } from 'lucide-react';
import logo from '../assets/vcl-symbol-transparent.png';
import basidAliPhoto from '../assets/team/basid-ali.png';
import hmRubelMiahPhoto from '../assets/team/hm-rubel-miah.png';
import isratJahanNiruPhoto from '../assets/team/israt-jahan-niru.png';
import mdNaimHossainPhoto from '../assets/team/md-naim-hossain.png';
import { getHomeHref, getServiceHref, getTopicHref, services } from './serviceCatalog';

const serviceCategories = services;
const selectedServiceCategoryKey = 'versaCraftSelectedServiceCategory';
const whatsappHref = 'https://wa.me/8801818848850';

const links = [
  { label: 'About', href: getHomeHref('about'), key: 'about' },
  { label: 'Industries', href: getHomeHref('industries'), key: 'industries' },
  { label: 'Client List', href: getHomeHref('partners'), key: 'partners' },
  { label: 'Our Supporting Partner', href: getHomeHref('partners'), key: 'partners' },
];

const getActiveNavItem = () => {
  const query = new URLSearchParams(window.location.search);
  if (query.has('service') || query.has('topic')) return 'services';
  const hash = window.location.hash.slice(1);
  return hash || 'home';
};

export default function Navbar() {
  const headerRef = useRef(null);
  const talkDialogRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [teamOpen, setTeamOpen] = useState(false);
  const [advisorOpen, setAdvisorOpen] = useState(false);
  const [talkOptionsOpen, setTalkOptionsOpen] = useState(false);
  const [activeNavItem, setActiveNavItem] = useState(getActiveNavItem);
  const [activeCategory, setActiveCategory] = useState(() => {
    const savedSlug = window.localStorage.getItem(selectedServiceCategoryKey);
    const savedIndex = serviceCategories.findIndex((category) => category.slug === savedSlug);
    return savedIndex >= 0 ? savedIndex : 0;
  });
  const active = serviceCategories[activeCategory];

  const closeMenus = useCallback(() => {
    setOpen(false);
    setProductsOpen(false);
    setTeamOpen(false);
    setAdvisorOpen(false);
    setTalkOptionsOpen(false);
  }, []);

  const selectCategory = (index) => {
    setActiveCategory(index);
    window.localStorage.setItem(selectedServiceCategoryKey, serviceCategories[index].slug);
  };

  useEffect(() => {
    if (!open && !productsOpen && !teamOpen && !advisorOpen && !talkOptionsOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!headerRef.current?.contains(event.target) && !talkDialogRef.current?.contains(event.target)) closeMenus();
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeMenus();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeMenus, open, productsOpen, teamOpen, advisorOpen, talkOptionsOpen]);

  useEffect(() => {
    const updateActiveNavItem = () => setActiveNavItem(getActiveNavItem());
    window.addEventListener('hashchange', updateActiveNavItem);
    window.addEventListener('popstate', updateActiveNavItem);
    return () => {
      window.removeEventListener('hashchange', updateActiveNavItem);
      window.removeEventListener('popstate', updateActiveNavItem);
    };
  }, []);

  useEffect(() => {
    const handleOpenContactOptions = () => {
      setOpen(false);
      setProductsOpen(false);
      setTeamOpen(false);
      setAdvisorOpen(false);
      setTalkOptionsOpen(true);
    };

    window.addEventListener('versaCraft:open-contact-options', handleOpenContactOptions);
    return () => window.removeEventListener('versaCraft:open-contact-options', handleOpenContactOptions);
  }, []);

  useEffect(() => {
    if (talkOptionsOpen) talkDialogRef.current?.focus();
  }, [talkOptionsOpen]);

  return (
    <header className="site-header" ref={headerRef}>
      <nav className="nav-wrap" aria-label="Main navigation">
        <a className="brand" href={getHomeHref()} aria-label="VersaCraft Limited home" onClick={closeMenus}>
          <span className="brand-mark"><img src={logo} alt="" /></span>
          <span className="brand-name">VersaCraft <small>Limited</small></span>
        </a>
        <div className={`nav-links${open ? ' nav-links-open' : ''}`}>
          <a className={activeNavItem === 'home' ? 'nav-active' : ''} href={getHomeHref()} onClick={closeMenus} aria-current={activeNavItem === 'home' ? 'page' : undefined}>Home</a>
          <button className={`nav-products${productsOpen ? ' is-open' : ''}${activeNavItem === 'services' ? ' nav-active' : ''}`} type="button" aria-expanded={productsOpen} aria-controls="products-mega-menu" onClick={() => { setProductsOpen(!productsOpen); setTeamOpen(false); setAdvisorOpen(false); }}>
            Services <ChevronDown size={14} />
          </button>
          <button className={`nav-products${teamOpen ? ' is-open' : ''}`} type="button" aria-expanded={teamOpen} aria-controls="team-mega-menu" onClick={() => { setTeamOpen(!teamOpen); setProductsOpen(false); setAdvisorOpen(false); }}>
            Team <ChevronDown size={14} />
          </button>
          <button className={`nav-products${advisorOpen ? ' is-open' : ''}`} type="button" aria-expanded={advisorOpen} aria-controls="advisor-mega-menu" onClick={() => { setAdvisorOpen(!advisorOpen); setProductsOpen(false); setTeamOpen(false); }}>
            Advisor <ChevronDown size={14} />
          </button>
          {links.map((link) => <a key={link.label} className={activeNavItem === link.key ? 'nav-active' : ''} href={link.href} onClick={closeMenus} aria-current={activeNavItem === link.key ? 'page' : undefined}>{link.label}</a>)}
        </div>
        <button className="menu-toggle" type="button" onClick={() => { setOpen(!open); setProductsOpen(false); setTeamOpen(false); setAdvisorOpen(false); }} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {productsOpen && (
        <div className="products-mega-menu" id="products-mega-menu">
          <div className="mega-sidebar" role="tablist" aria-label="Product and service categories">
            {serviceCategories.map((category, index) => (
              <button className={`mega-category${activeCategory === index ? ' is-active' : ''}`} type="button" role="tab" id={`mega-tab-${index}`} aria-selected={activeCategory === index} aria-controls="mega-content" key={category.title} onClick={() => selectCategory(index)}>
                <span>{category.title}</span><ArrowRight size={15} />
              </button>
            ))}
          </div>
          <div className="mega-content" id="mega-content" role="tabpanel" aria-labelledby={`mega-tab-${activeCategory}`}>
            <div className="mega-mobile-heading">{active.icon}<h2>{active.title}</h2></div>
            <div className="mega-groups">
              {active.groups.map((group) => (
                <section className="mega-group" key={group.title}>
                  <h2>{group.title}</h2>
                  <ul>{group.topics.map((topic) => <li key={topic.slug}><a href={getTopicHref(topic)} onClick={closeMenus}>{topic.title}<ArrowUpRight size={13} /></a></li>)}</ul>
                </section>
              ))}
            </div>
            <div className="mega-footer">
              <span>Need help finding the right service?</span>
              <a href={getServiceHref(active)} onClick={closeMenus}>View service details <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </div>
      )}

      {teamOpen && (
        <div className="team-mega-menu" id="team-mega-menu">
          <div className="team-menu-heading">
            <span className="eyebrow">OUR TEAM</span>
            <h2>Meet the people behind our work</h2>
          </div>
          <div className="team-card-grid">
            <article className="team-template-card">
              <div className="team-member-no-photo" role="img" aria-label="Photo not available">
                <UserRound size={54} strokeWidth={1.2} aria-hidden="true" />
              </div>
              <h3>Brig Gen A Hasnat M K Khan, PSC (Retd.)</h3>
              <p className="team-member-role">Chairman</p>
            </article>
            <article className="team-template-card">
              <img className="team-member-photo" src={hmRubelMiahPhoto} alt="H M Rubel Miah" />
              <h3>H M Rubel Miah</h3>
              <p className="team-member-role">Chief Operating Officer</p>
            </article>
            <article className="team-template-card">
              <img className="team-member-photo" src={mdNaimHossainPhoto} alt="Md Naim Hossain" />
              <h3>Md Naim Hossain</h3>
              <p className="team-member-role">Engineer</p>
              <p className="team-member-department">Architecture Design and Planning Department</p>
            </article>
            <article className="team-template-card">
              <img className="team-member-photo" src={basidAliPhoto} alt="Basid Ali" />
              <h3>Basid Ali</h3>
              <p className="team-member-role">Senior Executive</p>
              <p className="team-member-department">Digital Growth and Creative Unit<br />Marketing and Brand Division</p>
            </article>
          </div>
        </div>
      )}

      {advisorOpen && (
        <div className="team-mega-menu" id="advisor-mega-menu">
          <div className="team-menu-heading">
            <span className="eyebrow">OUR ADVISORS</span>
            <h2>Meet our advisor</h2>
          </div>
          <div className="team-card-grid advisor-card-grid">
            <a className="team-template-card advisor-template-card" href="https://www.facebook.com/I.J.Niru?rdid=PFUIx4zUcLLn26cP&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1CCQp8XK6J%2F#" target="_blank" rel="noreferrer">
              <img className="team-member-photo" src={isratJahanNiruPhoto} alt="Israt Jahan Niru" />
              <h3>Israt Jahan Niru</h3>
              <p className="team-member-role">Author</p>
              <span className="advisor-profile-link">View Facebook profile <ArrowUpRight size={14} /></span>
            </a>
          </div>
        </div>
      )}

      {talkOptionsOpen && (
        <div className="talk-options-overlay" onPointerDown={(event) => {
          if (event.target === event.currentTarget) setTalkOptionsOpen(false);
        }}>
          <section className="talk-options-dialog" ref={talkDialogRef} role="dialog" aria-modal="true" aria-labelledby="talk-options-title" tabIndex={-1}>
            <button className="talk-options-close" type="button" aria-label="Close contact options" onClick={() => setTalkOptionsOpen(false)}>
              <X size={19} />
            </button>
            <span className="eyebrow">CONTACT VERSACRAFT</span>
            <h2 id="talk-options-title">Let&apos;s talk</h2>
            <p>Choose how you would like to reach our team.</p>
            <div className="talk-options-list">
              <a href={whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle size={21} />
                <span><strong>WhatsApp</strong><small>Chat with our team</small></span>
                <ArrowUpRight size={17} />
              </a>
              <a href="mailto:info@versacraft.co">
                <Mail size={21} />
                <span><strong>Email</strong><small>info@versacraft.co</small></span>
                <ArrowUpRight size={17} />
              </a>
            </div>
          </section>
        </div>
      )}
    </header>
  );
}
