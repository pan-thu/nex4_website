import type { EntityPageData } from '@/types';

export const thailandData: EntityPageData = {
  pageType: 'entity',
  slug: 'th',
  title: 'NEX4 Thailand',
  tagline: 'Local Presence. Regional Capability.',
  taglineHighlight: 'Technology Delivery.',
  description: [
    'NEX4 Thailand supports commercial and vendor coordination, project delivery, and technology services in Thailand and across the region.',
    'NEX4 operates through registered entities and regional offices, combining local coordination with regional technology and engineering capabilities across Asia.',
  ],
  image: '/images/services/network-services-1024x474-1-e1580120245334.jpg',
  office: {
    title: 'Thailand Office',
    companyName: 'NEX4 Co., Ltd.',
    addressLines: [
      '3656/35 Green Tower Building',
      '11th Floor, Room 85',
      'Rama IV Road, Khlong Tan',
      'Khlong Toei, Bangkok 10110',
      'Thailand',
    ],
    phone: '+66 6-3391-8105',
    email: 'info.th@nex4.net',
    directionsUrl: 'https://maps.app.goo.gl/a5AJND2phkXNZKDh6',
    coordinates: { lat: 13.7163699, lng: 100.5726188 },
  },
  capabilities: {
    sectionTitle: 'What We Do in Thailand',
    subtitle: 'Local coordination backed by regional technology and engineering teams',
    items: [
      {
        icon: 'coordination',
        title: 'Commercial & Vendor Coordination',
        description:
          'A local point of contact for commercial matters and for working with technology vendors.',
      },
      {
        icon: 'project-delivery',
        title: 'Project Delivery',
        description:
          'Coordination of technology projects in Thailand and across the region, from planning to handover.',
      },
      {
        icon: 'technology-services',
        title: 'Technology Services',
        description:
          'Access to the full NEX4 portfolio, from networking and cybersecurity to cloud and managed services.',
      },
    ],
  },
};
