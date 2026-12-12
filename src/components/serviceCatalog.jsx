import { Building2, Cpu, Hammer, Megaphone, Zap } from 'lucide-react';
import homeFacilityImage from '../assets/services/home-facility-care.svg';
import engineeringImage from '../assets/services/engineering-automation.svg';
import technologyImage from '../assets/services/technology-software-ai.svg';
import creativeImage from '../assets/services/digital-creative-studio.svg';
import corporateImage from '../assets/services/corporate-b2b.svg';

export const services = [
  {
    number: '01',
    slug: 'home-facility-care',
    icon: <Hammer size={21} />,
    image: homeFacilityImage,
    imageAlt: 'Illustration of home maintenance and facility care',
    title: 'Home & facility care',
    summary: 'Modern maintenance and premium lifestyle solutions for homes and workplaces.',
    groups: [
      {
        title: 'Home maintenance',
        topics: [
          {
            slug: 'hvac-ac',
            title: 'HVAC & AC installation and repair',
            description: 'Installation, maintenance, and repair for air-conditioning and ventilation systems to keep indoor spaces comfortable and equipment working efficiently.',
          },
          {
            slug: 'plumbing-sanitary',
            title: 'Plumbing & sanitary solutions',
            description: 'Installation and repair of water supply, drainage, sanitary fittings, and leak points to help keep essential building services reliable.',
          },
          {
            slug: 'electrical-maintenance',
            title: 'Electrical repair and maintenance',
            description: 'Inspection and troubleshooting of wiring, lighting, switches, and electrical fittings, with repairs focused on safe, dependable operation.',
          },
          {
            slug: 'painting-interior',
            title: 'Painting & interior finishing',
            description: 'Surface preparation, painting, and finishing work that refreshes interiors and protects walls and other finished surfaces.',
          },
        ],
      },
      {
        title: 'Facility services',
        topics: [
          {
            slug: 'facility-management',
            title: 'Facility management',
            description: 'Coordinated upkeep of building systems, maintenance requests, and service schedules to help homes and workplaces run smoothly.',
          },
          {
            slug: 'annual-maintenance',
            title: 'Annual maintenance contracts',
            description: 'Planned maintenance visits and agreed support for building equipment, helping identify issues early and reduce unexpected disruption.',
          },
          {
            slug: 'workplace-inspections',
            title: 'Workplace upkeep & inspections',
            description: 'Regular checks of workspaces and essential equipment, with maintenance needs recorded so they can be addressed in an orderly way.',
          },
        ],
      },
      {
        title: 'Custom craft',
        topics: [
          {
            slug: 'custom-woodcraft',
            title: 'Custom woodcraft',
            description: 'Made-to-measure woodwork designed around a space, from practical built-ins to crafted furniture and interior details.',
          },
          {
            slug: 'interior-care',
            title: 'Interior care',
            description: 'Practical interior improvements and finishing support that help maintain useful, comfortable residential and commercial spaces.',
          },
          {
            slug: 'residential-support',
            title: 'Residential support',
            description: 'A coordinated point of support for common home maintenance and improvement needs, from arranging repairs to ongoing upkeep.',
          },
        ],
      },
    ],
  },
  {
    number: '02',
    slug: 'engineering-automation',
    icon: <Zap size={21} />,
    image: engineeringImage,
    imageAlt: 'Illustration of electrical engineering and automation systems',
    title: 'Engineering & automation',
    summary: 'Robust engineering solutions for commercial and industrial operations.',
    groups: [
      {
        title: 'Power & electrical',
        topics: [
          {
            slug: 'substation-transformer',
            title: 'Substation & transformer setup',
            description: 'Planning and installation support for substations and transformers that distribute electrical power to buildings and operations.',
          },
          {
            slug: 'high-voltage-wiring',
            title: 'High-voltage wiring',
            description: 'Installation and maintenance support for high-voltage electrical connections, carried out with attention to site requirements and safety practices.',
          },
          {
            slug: 'panel-assembly',
            title: 'Panel assembly',
            description: 'Assembly and installation of electrical panels that organize circuit protection, switching, and power distribution for a facility.',
          },
        ],
      },
      {
        title: 'Safety & security',
        topics: [
          {
            slug: 'cctv-systems',
            title: 'CCTV systems',
            description: 'Camera-system planning and setup to support monitoring of entrances, shared spaces, and other agreed areas.',
          },
          {
            slug: 'access-control',
            title: 'Access control',
            description: 'Electronic access solutions that help organizations manage who can enter selected rooms, buildings, or controlled areas.',
          },
          {
            slug: 'fire-detection-safety',
            title: 'Fire detection & safety',
            description: 'Fire detection and alarm systems designed to alert occupants to potential hazards and support a building’s safety plan.',
          },
        ],
      },
      {
        title: 'Industrial solutions',
        topics: [
          {
            slug: 'engineering-design',
            title: 'Engineering design',
            description: 'Technical planning and design support that translates project requirements into practical engineering layouts and specifications.',
          },
          {
            slug: 'automation-systems',
            title: 'Automation systems',
            description: 'Control and automation solutions that help monitor equipment and streamline repeatable processes in facilities and industrial environments.',
          },
          {
            slug: 'technical-project-support',
            title: 'Technical project support',
            description: 'Coordination and technical guidance through installation and project delivery, helping teams track requirements, progress, and handover.',
          },
        ],
      },
    ],
  },
  {
    number: '03',
    slug: 'technology-software-ai',
    icon: <Cpu size={21} />,
    image: technologyImage,
    imageAlt: 'Illustration of software, IT infrastructure, and AI tools',
    title: 'Technology, software & AI',
    summary: 'Custom platforms, IT infrastructure, and smart automation for business growth.',
    groups: [
      {
        title: 'Software & platforms',
        topics: [
          {
            slug: 'websites-ecommerce',
            title: 'Websites, portals & e-commerce',
            description: 'Design and development of websites and online platforms that present an organization clearly and support customer, staff, or sales workflows.',
          },
          {
            slug: 'mobile-applications',
            title: 'Mobile applications',
            description: 'Mobile app planning and development for useful services, internal tools, and customer experiences on supported devices.',
          },
          {
            slug: 'custom-erp-crm',
            title: 'Custom ERP & CRM',
            description: 'Business software tailored to organize operational information, customer records, and workflows around an organization’s needs.',
          },
        ],
      },
      {
        title: 'IT infrastructure',
        topics: [
          {
            slug: 'network-server',
            title: 'Network & server setup',
            description: 'Setup and maintenance of the network and server components that connect users, devices, and business applications.',
          },
          {
            slug: 'cloud-infrastructure',
            title: 'Cloud infrastructure',
            description: 'Cloud environment planning and configuration to host applications and data with suitable access, capacity, and operational management.',
          },
          {
            slug: 'it-support-maintenance',
            title: 'IT support & maintenance',
            description: 'Ongoing assistance with common technology issues, system upkeep, and user support to keep day-to-day IT services available.',
          },
        ],
      },
      {
        title: 'AI & automation',
        topics: [
          {
            slug: 'ai-integration',
            title: 'AI integration',
            description: 'Practical integration of AI tools into suitable business tasks, with solutions selected around the organization’s goals and workflows.',
          },
          {
            slug: 'workflow-automation',
            title: 'Workflow automation',
            description: 'Automation of repetitive digital steps to reduce manual handoffs and make routine processes easier to manage.',
          },
          {
            slug: 'smart-business-tools',
            title: 'Smart business tools',
            description: 'Connected digital tools and dashboards that help teams access useful information and manage routine work more efficiently.',
          },
        ],
      },
    ],
  },
  {
    number: '04',
    slug: 'digital-creative-studio',
    icon: <Megaphone size={21} />,
    image: creativeImage,
    imageAlt: 'Illustration of digital design and creative content production',
    title: 'Digital & creative studio',
    summary: 'Data-driven marketing and compelling creative work to grow your brand.',
    groups: [
      {
        title: 'Brand & design',
        topics: [
          {
            slug: 'brand-identity',
            title: 'Brand identity',
            description: 'A consistent visual identity—including core design elements and usage guidance—that helps an organization communicate who it is.',
          },
          {
            slug: 'ui-ux-design',
            title: 'UI / UX design',
            description: 'Interface and experience design focused on making websites and digital products clear, accessible, and straightforward to use.',
          },
          {
            slug: 'creative-direction',
            title: 'Creative direction',
            description: 'Creative planning that keeps the look, tone, and messaging of campaigns and content aligned with the brand.',
          },
        ],
      },
      {
        title: 'Marketing',
        topics: [
          {
            slug: 'performance-marketing',
            title: 'Performance marketing',
            description: 'Digital campaigns planned around measurable goals, with results reviewed to guide audience, channel, and budget decisions.',
          },
          {
            slug: 'search-engine-optimization',
            title: 'Search engine optimization',
            description: 'Improvements to site content and structure that help search engines understand pages and help people find relevant information.',
          },
          {
            slug: 'social-media-management',
            title: 'Social media management',
            description: 'Planning and publishing useful, consistent social content, and supporting day-to-day management of an organization’s channels.',
          },
        ],
      },
      {
        title: 'Content production',
        topics: [
          {
            slug: 'video-animation',
            title: 'Video & animation',
            description: 'Video and animated content created to explain ideas, introduce services, or support campaigns across digital channels.',
          },
          {
            slug: 'photography',
            title: 'Photography',
            description: 'Purposeful photography for brand, product, workplace, and campaign communication.',
          },
          {
            slug: 'social-content',
            title: 'Social content',
            description: 'Platform-ready graphics, copy, and short-form media designed to keep social communication engaging and consistent.',
          },
        ],
      },
    ],
  },
  {
    number: '05',
    slug: 'corporate-b2b',
    icon: <Building2 size={21} />,
    image: corporateImage,
    imageAlt: 'Illustration of corporate facility and business operations',
    title: 'Corporate & B2B',
    summary: 'Integrated service packages and responsive support for institutional clients.',
    groups: [
      {
        title: 'Business support',
        topics: [
          {
            slug: 'integrated-service-packages',
            title: 'Integrated service packages',
            description: 'A coordinated combination of relevant facility, engineering, and technology services arranged around an organization’s requirements.',
          },
          {
            slug: 'dedicated-technical-support',
            title: 'Dedicated technical support',
            description: 'A clear support channel for business clients to report technical needs, get updates, and coordinate follow-up with the appropriate team.',
          },
          {
            slug: 'project-management',
            title: 'Project management',
            description: 'Planning and coordination of people, schedules, tasks, and communication to help a project progress toward its agreed outcomes.',
          },
        ],
      },
      {
        title: 'Institutional services',
        topics: [
          {
            slug: 'institutional-facility-management',
            title: 'Institutional facility management',
            description: 'Coordinated maintenance and service support for offices, institutions, and multi-use facilities.',
          },
          {
            slug: 'institutional-annual-maintenance',
            title: 'Annual maintenance',
            description: 'Scheduled maintenance arrangements for institutional equipment and facilities, with planned checks and a consistent service record.',
          },
          {
            slug: 'multi-site-coordination',
            title: 'Multi-site service coordination',
            description: 'Organized service scheduling and communication across multiple branches or locations, helping teams manage work consistently.',
          },
        ],
      },
      {
        title: 'Partnerships',
        topics: [
          {
            slug: 'corporate-service-plans',
            title: 'Corporate service plans',
            description: 'Ongoing service arrangements shaped around a company’s operations, priorities, and preferred support schedule.',
          },
          {
            slug: 'b2b-technology-solutions',
            title: 'B2B technology solutions',
            description: 'Business-focused software and technology services designed to support internal operations and customer-facing work.',
          },
          {
            slug: 'long-term-operations-support',
            title: 'Long-term operations support',
            description: 'Continued coordination and technical assistance that helps organizations maintain services as their operational needs change.',
          },
        ],
      },
    ],
  },
];

export function getServiceHref(service) {
  return `${import.meta.env.BASE_URL}?service=${encodeURIComponent(service.slug)}`;
}

export function getTopicHref(topic) {
  return `${import.meta.env.BASE_URL}?topic=${encodeURIComponent(topic.slug)}`;
}

export function getHomeHref(anchor = 'home') {
  return `${import.meta.env.BASE_URL}#${anchor}`;
}
