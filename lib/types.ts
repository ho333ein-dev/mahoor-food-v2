export type Product = {
  id: number;
  slug: string;
  name: string;
  nameAr: string;
  divisionSlug: string;
  family: string;
  familyAr: string;
  source: 'shop' | 'catalogue' | string;
  featured: boolean;
  images: string[];
  short: string;
  body: string[];
  characteristics: string[];
  forms: string[];
  processing: string;
  applications: string[];
  packaging: string;
  origin: string;
  storage: string;
  shelfLife: string;
  quality: string;
  seoTitle: string;
  seoDescription: string;
  shortAr: string;
  bodyAr: string[];
  formsAr: string[];
  applicationsAr: string[];
  packagingAr: string;
  originAr: string;
  storageAr: string;
  sortOrder: number;
  published: boolean;
};

export type Insight = {
  id: number;
  slug: string;
  category: string;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  cover: string;
  readTime: string;
  date: string;
  body: string[];
  bodyAr: string[];
  published: boolean;
};

export type PageContent = {
  id: number;
  slug: string;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  heroImage: string;
  body: string[];
  bodyAr: string[];
  published: boolean;
};

export type RfqItem = {
  productSlug: string;
  productName: string;
  quantity: string;
  packaging: string;
  notes: string;
};

export type Rfq = {
  id: number;
  ref: string;
  company: string;
  contactName: string;
  email: string;
  phone: string;
  country: string;
  destinationPort: string;
  incoterm: string;
  message: string;
  status: string;
  createdAt: string;
  items: RfqItem[];
};

export type Message = {
  id: number;
  name: string;
  email: string;
  company: string;
  country: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
};

