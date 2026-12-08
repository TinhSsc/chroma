import type { ComponentType } from 'react';

import type { Dict } from '@/i18n/dictionaries/en';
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
  labelKey: keyof Dict['sections'];
  Component: ComponentType<{ theme: Theme }>;
}

export interface SamplePage {
  id: string;
  labelKey: keyof Dict['samples'];
  Component: ComponentType<{ theme: Theme }>;
  parts: SamplePart[];
}

export const SAMPLE_PAGES: SamplePage[] = [
  {
    id: 'sample_1',
    labelKey: 'sample_1',
    Component: Sample1,
    parts: [
      { id: 'dau', labelKey: 'dau', Component: HeaderSection },
      { id: 'hero', labelKey: 'hero', Component: HeroSection },
      { id: 'noi-dung', labelKey: 'noi-dung', Component: ContentSection },
      { id: 'cuoi', labelKey: 'cuoi', Component: FooterSection },
    ],
  },
  {
    id: 'sample_2',
    labelKey: 'sample_2',
    Component: Sample2,
    parts: [
      { id: 'tieu-de', labelKey: 'tieu-de', Component: ArticleHeroSection },
      { id: 'bai-viet', labelKey: 'bai-viet', Component: ArticleBodySection },
      { id: 'the-lien-quan', labelKey: 'the-lien-quan', Component: RelatedStoriesSection },
      { id: 'chan-blog', labelKey: 'chan-blog', Component: BlogFooterSection },
    ],
  },
  {
    id: 'dashboard',
    labelKey: 'dashboard',
    Component: Dashboard,
    parts: [
      { id: 'revenue', labelKey: 'revenue', Component: RevenueChart },
      { id: 'invoices', labelKey: 'invoices', Component: InvoiceTable },
    ],
  },
  {
    id: 'store',
    labelKey: 'store',
    Component: Store,
    parts: [
      { id: 'catalog', labelKey: 'catalog', Component: ProductCatalog },
      { id: 'cart', labelKey: 'cart', Component: Cart },
    ],
  },
  {
    id: 'portfolio',
    labelKey: 'portfolio',
    Component: Portfolio,
    parts: [
      { id: 'projects', labelKey: 'projects', Component: ProjectGallery },
      { id: 'services', labelKey: 'services', Component: StudioServices },
    ],
  },
  {
    id: 'docs',
    labelKey: 'docs',
    Component: Docs,
    parts: [{ id: 'guide', labelKey: 'guide', Component: GuideArticle }],
  },
  {
    id: 'booking',
    labelKey: 'booking',
    Component: Booking,
    parts: [
      { id: 'details', labelKey: 'details', Component: BookingDetails },
      { id: 'reserve', labelKey: 'reserve', Component: BookingForm },
    ],
  },
  {
    id: 'inbox',
    labelKey: 'inbox',
    Component: Inbox,
    parts: [{ id: 'messages', labelKey: 'messages', Component: InboxWorkspace }],
  },
  {
    id: 'showcase',
    labelKey: 'showcase',
    Component: Showcase,
    parts: SHOWCASE_PARTS,
  },
];
