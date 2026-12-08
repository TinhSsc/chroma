import type { ComponentType } from 'react';

import type { Theme } from '@/theme/theme';
import { Booking, BookingDetails, BookingForm } from './Booking';
import { Dashboard, InvoiceTable, RevenueChart } from './Dashboard';
import { Docs, GuideArticle } from './Docs';
import { Inbox, InboxWorkspace } from './Inbox';
import { Portfolio, ProjectGallery, StudioServices } from './Portfolio';
import { Cart, ProductCatalog, Store } from './Store';
import { Sample1 } from './sample_1/Sample1';
import { ContentSection } from './sample_1/sections/ContentSection';
import { FooterSection } from './sample_1/sections/FooterSection';
import { HeaderSection } from './sample_1/sections/HeaderSection';
import { HeroSection } from './sample_1/sections/HeroSection';
import { Sample2 } from './sample_2/Sample2';
import { ArticleBodySection } from './sample_2/sections/ArticleBodySection';
import { ArticleHeroSection } from './sample_2/sections/ArticleHeroSection';
import { BlogFooterSection } from './sample_2/sections/BlogFooterSection';
import { RelatedStoriesSection } from './sample_2/sections/RelatedStoriesSection';
import { SHOWCASE_PARTS, Showcase } from './showcase/Showcase';

export interface SamplePart {
  id: string;
  name: string;
  Component: ComponentType<{ theme: Theme }>;
}

export interface SamplePage {
  id: string;
  name: string;
  Component: ComponentType<{ theme: Theme }>;
  parts: SamplePart[];
}

export const SAMPLE_PAGES: SamplePage[] = [
  {
    id: 'sample_1',
    name: 'Landing · Ritual',
    Component: Sample1,
    parts: [
      { id: 'dau', name: 'Header', Component: HeaderSection },
      { id: 'hero', name: 'Hero', Component: HeroSection },
      { id: 'noi-dung', name: 'Content', Component: ContentSection },
      { id: 'cuoi', name: 'Footer', Component: FooterSection },
    ],
  },
  {
    id: 'sample_2',
    name: 'Blog · Fieldnotes',
    Component: Sample2,
    parts: [
      { id: 'tieu-de', name: 'Article hero', Component: ArticleHeroSection },
      { id: 'bai-viet', name: 'Article body', Component: ArticleBodySection },
      { id: 'the-lien-quan', name: 'Related stories', Component: RelatedStoriesSection },
      { id: 'chan-blog', name: 'Footer', Component: BlogFooterSection },
    ],
  },
  {
    id: 'dashboard',
    name: 'Dashboard · Ledger',
    Component: Dashboard,
    parts: [
      { id: 'revenue', name: 'Revenue chart', Component: RevenueChart },
      { id: 'invoices', name: 'Invoices', Component: InvoiceTable },
    ],
  },
  {
    id: 'store',
    name: 'Store · Clay & Current',
    Component: Store,
    parts: [
      { id: 'catalog', name: 'Product catalog', Component: ProductCatalog },
      { id: 'cart', name: 'Cart', Component: Cart },
    ],
  },
  {
    id: 'portfolio',
    name: 'Portfolio · Form Office',
    Component: Portfolio,
    parts: [
      { id: 'projects', name: 'Project gallery', Component: ProjectGallery },
      { id: 'services', name: 'Studio services', Component: StudioServices },
    ],
  },
  {
    id: 'docs',
    name: 'Docs · Beacon',
    Component: Docs,
    parts: [{ id: 'guide', name: 'Guide article', Component: GuideArticle }],
  },
  {
    id: 'booking',
    name: 'Booking · Open Kiln',
    Component: Booking,
    parts: [
      { id: 'details', name: 'Workshop details', Component: BookingDetails },
      { id: 'reserve', name: 'Reservation', Component: BookingForm },
    ],
  },
  {
    id: 'inbox',
    name: 'Inbox · Studio',
    Component: Inbox,
    parts: [{ id: 'messages', name: 'Messages', Component: InboxWorkspace }],
  },
  {
    id: 'showcase',
    name: 'Mẫu UI',
    Component: Showcase,
    parts: SHOWCASE_PARTS,
  },
];
