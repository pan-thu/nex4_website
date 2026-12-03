import type { EntityPageData } from '@/types';

export const cambodiaData: EntityPageData = {
  pageType: 'entity',
  slug: 'kh',
  title: 'NEX4 Cambodia',
  tagline: 'Local Presence. Cloud & Infrastructure Expertise.',
  taglineHighlight: 'Regional Delivery.',
  description: [
    'NEX4 Cambodia supports customer projects and technology-service delivery across both cloud and on-premises environments, backed by NEX4’s regional engineering capabilities.',
    'NEX4 operates through registered entities and regional offices, combining local coordination with regional technology and engineering capabilities across Asia.',
  ],
  image: '/images/services/private-cloud-1024x678-1-e1580120232935.jpg',
  office: {
    title: 'Cambodia Office',
    companyName: 'NEX4 Co., Ltd.',
    addressLines: [
      'No.33, Street 294 Corner Street 29',
      'Phum 4, Sangkat Tonle Bassac',
      'Khan Chamkarmorn',
      'Phnom Penh 12301',
      'Cambodia',
    ],
    email: 'info.kh@nex4.net',
    directionsUrl: 'https://maps.app.goo.gl/jkFrqbrfjSigWCRR6',
    coordinates: { lat: 11.5543867, lng: 104.929833 },
  },
  capabilities: {
    sectionTitle: 'What We Do in Cambodia',
    subtitle: 'Cloud and on-premises capabilities, backed by regional engineering teams',
    items: [
      {
        icon: 'cloud',
        title: 'Cloud Infrastructure & Migration',
        description: 'Plan, build and migrate workloads to the cloud environment that fits your business.',
      },
      {
        icon: 'network',
        title: 'Enterprise Networking',
        description: 'Reliable LAN and WAN connectivity across your offices, campuses and branches.',
      },
      {
        icon: 'data-center',
        title: 'Data Center & Virtualization',
        description: 'Modern compute and virtualization platforms for on-premises and private cloud workloads.',
      },
      {
        icon: 'cybersecurity',
        title: 'Cybersecurity',
        description: 'Layered security controls that protect your users, data and infrastructure.',
      },
      {
        icon: 'storage-backup',
        title: 'Storage & Backup',
        description: 'Dependable storage, backup and recovery to keep business data protected and available.',
      },
      {
        icon: 'managed-support',
        title: 'Managed Support Services',
        description: 'Ongoing operational support to keep your systems running smoothly.',
      },
    ],
  },
};
