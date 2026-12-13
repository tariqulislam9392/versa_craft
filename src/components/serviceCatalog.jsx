import { Building2, Cpu, Hammer, Megaphone, Zap } from 'lucide-react';
import homeFacilityImage from '../assets/service-photos/hvac-ac.jpg';
import engineeringImage from '../assets/service-photos/substation-transformer.jpg';
import technologyImage from '../assets/service-photos/network-server.jpg';
import creativeImage from '../assets/service-photos/photography.jpg';
import corporateImage from '../assets/service-photos/corporate-service-plans.jpg';

export const services = [
  {
    number: '01',
    slug: 'home-facility-care',
    icon: <Hammer size={21} />,
    image: homeFacilityImage,
    imageAlt: 'Outdoor HVAC equipment at a residential site',
    title: 'Home & facility care',
    summary: 'Reliable home maintenance, facility management, and custom craft support for residential and commercial spaces, with planned visits, repairs, and practical follow-through.',
    groups: [
      {
        title: 'Home maintenance',
        topics: [
          {
            slug: 'hvac-ac',
            title: 'HVAC & AC installation, servicing and repair',
            description: 'Installation, maintenance, and repair for air-conditioning and ventilation systems to keep indoor spaces comfortable and equipment working efficiently. We confirm the issue, access needs, materials, and timing before work begins, then explain the completed work and any useful follow-up care.',
          },
          {
            slug: 'plumbing-sanitary',
            title: 'Plumbing, drainage & sanitary solutions',
            description: 'Installation and repair of water supply, drainage, sanitary fittings, and leak points to help keep essential building services reliable. We confirm the issue, access needs, materials, and timing before work begins, then explain the completed work and any useful follow-up care.',
          },
          {
            slug: 'electrical-maintenance',
            title: 'Home electrical repair, lighting & maintenance',
            description: 'Inspection and troubleshooting of wiring, lighting, switches, and electrical fittings, with repairs focused on safe, dependable operation. We confirm the issue, access needs, materials, and timing before work begins, then explain the completed work and any useful follow-up care.',
          },
          {
            slug: 'painting-interior',
            title: 'Interior painting & finishing services',
            description: 'Surface preparation, painting, and finishing work that refreshes interiors and protects walls and other finished surfaces. We confirm the issue, access needs, materials, and timing before work begins, then explain the completed work and any useful follow-up care.',
          },
          {
            slug: 'deep-cleaning-sanitization',
            title: 'Deep cleaning & sanitization',
            description: 'Detailed cleaning for homes and workplaces, including kitchens, washrooms, floors, fixtures, and frequently used surfaces. We confirm the issue, access needs, materials, and timing before work begins, then explain the completed work and any useful follow-up care.',
          },
          {
            slug: 'pest-control',
            title: 'Pest control & prevention',
            description: 'Inspection and treatment planning to address common household and workplace pests, with practical prevention guidance for property occupants. We confirm the issue, access needs, materials, and timing before work begins, then explain the completed work and any useful follow-up care.',
          },
        ],
      },
      {
        title: 'Facility services',
        topics: [
          {
            slug: 'facility-management',
            title: 'Residential & commercial facility management',
            description: 'Coordinated upkeep of building systems, maintenance requests, and service schedules to help homes and workplaces run smoothly. Support can be arranged around property size, equipment, and operating hours, with requests prioritized and completed visits recorded for the site contact.',
          },
          {
            slug: 'annual-maintenance',
            title: 'Planned annual maintenance contracts',
            description: 'Planned maintenance visits and agreed support for building equipment, helping identify issues early and reduce unexpected disruption. Support can be arranged around property size, equipment, and operating hours, with requests prioritized and completed visits recorded for the site contact.',
          },
          {
            slug: 'workplace-inspections',
            title: 'Workplace upkeep, inspections & reporting',
            description: 'Regular checks of workspaces and essential equipment, with maintenance needs recorded so they can be addressed in an orderly way. Support can be arranged around property size, equipment, and operating hours, with requests prioritized and completed visits recorded for the site contact.',
          },
        ],
      },
      {
        title: 'Custom craft',
        topics: [
          {
            slug: 'custom-woodcraft',
            title: 'Custom woodwork & made-to-measure furniture',
            description: 'Made-to-measure woodwork designed around a space, from practical built-ins to crafted furniture and interior details. We agree measurements, materials, finish, and installation details with you before work begins, then review the finished result against the brief.',
          },
          {
            slug: 'interior-care',
            title: 'Interior improvement & finishing support',
            description: 'Practical interior improvements and finishing support that help maintain useful, comfortable residential and commercial spaces. We agree measurements, materials, finish, and installation details with you before work begins, then review the finished result against the brief.',
          },
          {
            slug: 'residential-support',
            title: 'Residential maintenance & home support',
            description: 'A coordinated point of support for common home maintenance and improvement needs, from arranging repairs to ongoing upkeep. We agree measurements, materials, finish, and installation details with you before work begins, then review the finished result against the brief.',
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
    imageAlt: 'Electrical substation equipment and transformers',
    title: 'Engineering & automation',
    summary: 'Power distribution, electrical safety, industrial automation, and technical project support designed around the operating needs of commercial and industrial sites.',
    groups: [
      {
        title: 'Power & electrical',
        topics: [
          {
            slug: 'substation-transformer',
            title: 'Substation & transformer installation',
            description: 'Planning and installation support for substations and transformers that distribute electrical power to buildings and operations. Work is planned around site conditions and system requirements, with safety checks and a clear handover included in the agreed scope.',
          },
          {
            slug: 'high-voltage-wiring',
            title: 'High-voltage wiring & electrical connections',
            description: 'Installation and maintenance support for high-voltage electrical connections, carried out with attention to site requirements and safety practices. Work is planned around site conditions and system requirements, with safety checks and a clear handover included in the agreed scope.',
          },
          {
            slug: 'panel-assembly',
            title: 'Electrical panel assembly & installation',
            description: 'Assembly and installation of electrical panels that organize circuit protection, switching, and power distribution for a facility. Work is planned around site conditions and system requirements, with safety checks and a clear handover included in the agreed scope.',
          },
          {
            slug: 'generator-ups-systems',
            title: 'Generator & UPS backup systems',
            description: 'Backup power planning, installation, and servicing to help keep essential equipment operating during outages and planned power interruptions. Work is planned around site conditions and system requirements, with safety checks and a clear handover included in the agreed scope.',
          },
          {
            slug: 'solar-power-systems',
            title: 'Solar power system installation',
            description: 'Solar panel and inverter solutions planned around site conditions, energy needs, and suitable grid-connected or backup configurations. Work is planned around site conditions and system requirements, with safety checks and a clear handover included in the agreed scope.',
          },
        ],
      },
      {
        title: 'Safety & security',
        topics: [
          {
            slug: 'cctv-systems',
            title: 'CCTV camera systems & monitoring',
            description: 'Camera-system planning and setup to support monitoring of entrances, shared spaces, and other agreed areas. We first review site coverage and user needs, then plan equipment placement, setup, and handover so building contacts can use the system confidently.',
          },
          {
            slug: 'access-control',
            title: 'Electronic access control systems',
            description: 'Electronic access solutions that help organizations manage who can enter selected rooms, buildings, or controlled areas. We first review site coverage and user needs, then plan equipment placement, setup, and handover so building contacts can use the system confidently.',
          },
          {
            slug: 'fire-detection-safety',
            title: 'Fire detection, alarms & safety systems',
            description: 'Fire detection and alarm systems designed to alert occupants to potential hazards and support a building’s safety plan. We first review site coverage and user needs, then plan equipment placement, setup, and handover so building contacts can use the system confidently.',
          },
        ],
      },
      {
        title: 'Industrial solutions',
        topics: [
          {
            slug: 'engineering-design',
            title: 'Engineering design & technical drawings',
            description: 'Technical planning and design support that translates project requirements into practical engineering layouts and specifications. Design and delivery are coordinated with existing equipment, operational requirements, site access, and the project schedule.',
          },
          {
            slug: 'automation-systems',
            title: 'Industrial automation & control systems',
            description: 'Control and automation solutions that help monitor equipment and streamline repeatable processes in facilities and industrial environments. Design and delivery are coordinated with existing equipment, operational requirements, site access, and the project schedule.',
          },
          {
            slug: 'technical-project-support',
            title: 'Technical project coordination & site support',
            description: 'Coordination and technical guidance through installation and project delivery, helping teams track requirements, progress, and handover. Design and delivery are coordinated with existing equipment, operational requirements, site access, and the project schedule.',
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
    imageAlt: 'Network cables connected in a server infrastructure',
    title: 'Technology, software & AI',
    summary: 'Custom software, connected IT infrastructure, AI integration, and workflow automation that help organizations improve daily processes and build useful digital services.',
    groups: [
      {
        title: 'Software & platforms',
        topics: [
          {
            slug: 'websites-ecommerce',
            title: 'Website, portal & e-commerce development',
            description: 'Design and development of websites and online platforms that present an organization clearly and support customer, staff, or sales workflows. We map user needs and key workflows first, then define features, responsive layouts, testing, and a practical launch handover.',
          },
          {
            slug: 'mobile-applications',
            title: 'Mobile application design & development',
            description: 'Mobile app planning and development for useful services, internal tools, and customer experiences on supported devices. We map user needs and key workflows first, then define features, responsive layouts, testing, and a practical launch handover.',
          },
          {
            slug: 'custom-erp-crm',
            title: 'Custom ERP & CRM business platforms',
            description: 'Business software tailored to organize operational information, customer records, and workflows around an organization’s needs. We map user needs and key workflows first, then define features, responsive layouts, testing, and a practical launch handover.',
          },
        ],
      },
      {
        title: 'IT infrastructure',
        topics: [
          {
            slug: 'network-server',
            title: 'Business network & server setup',
            description: 'Setup and maintenance of the network and server components that connect users, devices, and business applications. We review the current setup, access, and capacity needs, then plan configuration, continuity, and support around daily operations.',
          },
          {
            slug: 'cloud-infrastructure',
            title: 'Cloud infrastructure planning & management',
            description: 'Cloud environment planning and configuration to host applications and data with suitable access, capacity, and operational management. We review the current setup, access, and capacity needs, then plan configuration, continuity, and support around daily operations.',
          },
          {
            slug: 'it-support-maintenance',
            title: 'IT helpdesk, maintenance & user support',
            description: 'Ongoing assistance with common technology issues, system upkeep, and user support to keep day-to-day IT services available. We review the current setup, access, and capacity needs, then plan configuration, continuity, and support around daily operations.',
          },
          {
            slug: 'cybersecurity-data-protection',
            title: 'Cybersecurity & data protection',
            description: 'Practical security reviews and safeguards for accounts, devices, networks, and business data, with guidance for safer everyday practices. We review the current setup, access, and capacity needs, then plan configuration, continuity, and support around daily operations.',
          },
        ],
      },
      {
        title: 'AI & automation',
        topics: [
          {
            slug: 'ai-integration',
            title: 'AI tools & business workflow integration',
            description: 'Practical integration of AI tools into suitable business tasks, with solutions selected around the organization’s goals and workflows. We assess the current process, identify suitable automation points, and keep people in control through clear testing and review steps.',
          },
          {
            slug: 'workflow-automation',
            title: 'Workflow automation & process improvement',
            description: 'Automation of repetitive digital steps to reduce manual handoffs and make routine processes easier to manage. We assess the current process, identify suitable automation points, and keep people in control through clear testing and review steps.',
          },
          {
            slug: 'smart-business-tools',
            title: 'Smart business tools & management dashboards',
            description: 'Connected digital tools and dashboards that help teams access useful information and manage routine work more efficiently. We assess the current process, identify suitable automation points, and keep people in control through clear testing and review steps.',
          },
          {
            slug: 'data-analytics-reporting',
            title: 'Data analytics & reporting',
            description: 'Dashboards and reports that organize operational data into clear indicators, helping teams track activity and make informed decisions. We assess the current process, identify suitable automation points, and keep people in control through clear testing and review steps.',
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
    imageAlt: 'Photographer operating a camera for a creative project',
    title: 'Digital & creative studio',
    summary: 'Brand strategy, graphic and video production, photography, and measurable digital campaigns to help businesses communicate consistently and reach intended audiences.',
    groups: [
      {
        title: 'Brand & design',
        topics: [
          {
            slug: 'brand-identity',
            title: 'Brand identity design & usage guidelines',
            description: 'A consistent visual identity—including core design elements and usage guidance—that helps an organization communicate who it is. Creative choices are aligned with your audience, brand character, and channel needs, with practical assets and usage guidance for your team.',
          },
          {
            slug: 'ui-ux-design',
            title: 'User interface & experience design (UI / UX)',
            description: 'Interface and experience design focused on making websites and digital products clear, accessible, and straightforward to use. Creative choices are aligned with your audience, brand character, and channel needs, with practical assets and usage guidance for your team.',
          },
          {
            slug: 'creative-direction',
            title: 'Creative direction & campaign planning',
            description: 'Creative planning that keeps the look, tone, and messaging of campaigns and content aligned with the brand. Creative choices are aligned with your audience, brand character, and channel needs, with practical assets and usage guidance for your team.',
          },
        ],
      },
      {
        title: 'Marketing',
        topics: [
          {
            slug: 'performance-marketing',
            title: 'Digital performance marketing campaigns',
            description: 'Digital campaigns planned around measurable goals, with results reviewed to guide audience, channel, and budget decisions. Campaign work is coordinated around the intended audience, channel mix, and agreed goals, with performance reviewed to guide future adjustments.',
          },
          {
            slug: 'search-engine-optimization',
            title: 'Search engine optimization & content visibility',
            description: 'Improvements to site content and structure that help search engines understand pages and help people find relevant information. Campaign work is coordinated around the intended audience, channel mix, and agreed goals, with performance reviewed to guide future adjustments.',
          },
          {
            slug: 'social-media-management',
            title: 'Social media strategy & channel management',
            description: 'Planning and publishing useful, consistent social content, and supporting day-to-day management of an organization’s channels. Campaign work is coordinated around the intended audience, channel mix, and agreed goals, with performance reviewed to guide future adjustments.',
          },
          {
            slug: 'email-marketing-campaigns',
            title: 'Email marketing campaigns',
            description: 'Audience-focused email campaigns, newsletters, and customer updates planned with clear messaging, useful content, and measurable follow-up. Campaign work is coordinated around the intended audience, channel mix, and agreed goals, with performance reviewed to guide future adjustments.',
          },
        ],
      },
      {
        title: 'Content production',
        topics: [
          {
            slug: 'video-animation',
            title: 'Video production & motion animation',
            description: 'Video and animated content created to explain ideas, introduce services, or support campaigns across digital channels. We shape the production plan around your brief, format, brand style, and publishing needs, then prepare final assets for their intended channels.',
          },
          {
            slug: 'photography',
            title: 'Brand, product & workplace photography',
            description: 'Purposeful photography for brand, product, workplace, and campaign communication. We shape the production plan around your brief, format, brand style, and publishing needs, then prepare final assets for their intended channels.',
          },
          {
            slug: 'social-content',
            title: 'Social media graphics & short-form content',
            description: 'Platform-ready graphics, copy, and short-form media designed to keep social communication engaging and consistent. We shape the production plan around your brief, format, brand style, and publishing needs, then prepare final assets for their intended channels.',
          },
          {
            slug: 'copywriting-content-writing',
            title: 'Copywriting & content writing',
            description: 'Clear website, campaign, and business copy shaped around the audience, brand voice, and purpose of each communication. We shape the production plan around your brief, format, brand style, and publishing needs, then prepare final assets for their intended channels.',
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
    imageAlt: 'Business team meeting to discuss service planning',
    title: 'Corporate & B2B',
    summary: 'Coordinated facility, engineering, technology, and project support for business and institutional clients, organized around clear scopes, service schedules, and communication.',
    groups: [
      {
        title: 'Business support',
        topics: [
          {
            slug: 'integrated-service-packages',
            title: 'Integrated facility, engineering & technology packages',
            description: 'A coordinated combination of relevant facility, engineering, and technology services arranged around an organization’s requirements. Before delivery begins, we agree priorities, timing, a point of contact, progress updates, and how follow-up requests will be handled.',
          },
          {
            slug: 'dedicated-technical-support',
            title: 'Dedicated business & technical support',
            description: 'A clear support channel for business clients to report technical needs, get updates, and coordinate follow-up with the appropriate team. Before delivery begins, we agree priorities, timing, a point of contact, progress updates, and how follow-up requests will be handled.',
          },
          {
            slug: 'project-management',
            title: 'Project planning, coordination & delivery management',
            description: 'Planning and coordination of people, schedules, tasks, and communication to help a project progress toward its agreed outcomes. Before delivery begins, we agree priorities, timing, a point of contact, progress updates, and how follow-up requests will be handled.',
          },
          {
            slug: 'procurement-vendor-management',
            title: 'Procurement & vendor coordination',
            description: 'Support with sourcing requirements, supplier coordination, quotation follow-up, and delivery tracking for business projects and operations. Before delivery begins, we agree priorities, timing, a point of contact, progress updates, and how follow-up requests will be handled.',
          },
        ],
      },
      {
        title: 'Institutional services',
        topics: [
          {
            slug: 'institutional-facility-management',
            title: 'Institutional facility & property management',
            description: 'Coordinated maintenance and service support for offices, institutions, and multi-use facilities. Schedules and records are tailored to the organization’s sites, users, and operating hours, with follow-up needs tracked for the responsible contact.',
          },
          {
            slug: 'institutional-annual-maintenance',
            title: 'Institutional preventive maintenance programs',
            description: 'Scheduled maintenance arrangements for institutional equipment and facilities, with planned checks and a consistent service record. Schedules and records are tailored to the organization’s sites, users, and operating hours, with follow-up needs tracked for the responsible contact.',
          },
          {
            slug: 'multi-site-coordination',
            title: 'Multi-site maintenance & service coordination',
            description: 'Organized service scheduling and communication across multiple branches or locations, helping teams manage work consistently. Schedules and records are tailored to the organization’s sites, users, and operating hours, with follow-up needs tracked for the responsible contact.',
          },
          {
            slug: 'workforce-training',
            title: 'Workforce training & service onboarding',
            description: 'Practical onboarding and role-based training support to help teams understand service procedures, workplace expectations, and ongoing responsibilities. Schedules and records are tailored to the organization’s sites, users, and operating hours, with follow-up needs tracked for the responsible contact.',
          },
        ],
      },
      {
        title: 'Partnerships',
        topics: [
          {
            slug: 'corporate-service-plans',
            title: 'Ongoing corporate service plans',
            description: 'Ongoing service arrangements shaped around a company’s operations, priorities, and preferred support schedule. Support can be reviewed as operations change, allowing coverage, priorities, and service levels to be adjusted over time.',
          },
          {
            slug: 'b2b-technology-solutions',
            title: 'B2B software & technology solutions',
            description: 'Business-focused software and technology services designed to support internal operations and customer-facing work. Support can be reviewed as operations change, allowing coverage, priorities, and service levels to be adjusted over time.',
          },
          {
            slug: 'long-term-operations-support',
            title: 'Long-term operations & technical support',
            description: 'Continued coordination and technical assistance that helps organizations maintain services as their operational needs change. Support can be reviewed as operations change, allowing coverage, priorities, and service levels to be adjusted over time.',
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
