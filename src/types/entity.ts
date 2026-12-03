export interface EntityOffice {
  title: string;
  companyName: string;
  addressLines: string[];
  phone?: string;
  email: string;
  directionsUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface EntityCapability {
  icon: string;
  title: string;
  description: string;
}

export interface EntityPageData {
  pageType: 'entity';
  slug: string;
  title: string;
  tagline: string;
  taglineHighlight: string;
  description: string[];
  image: string;
  office: EntityOffice;
  capabilities: {
    sectionTitle: string;
    subtitle: string;
    items: EntityCapability[];
  };
}
