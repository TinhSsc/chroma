import type { SampleProps } from '../SampleLayout';
import { ContentSection } from './sections/ContentSection';
import { FooterSection } from './sections/FooterSection';
import { HeaderSection } from './sections/HeaderSection';
import { HeroSection } from './sections/HeroSection';

export function Sample1(props: SampleProps) {
  return (
    <div className="demo-page landing-demo">
      <HeaderSection {...props} />
      <HeroSection {...props} />
      <ContentSection {...props} />
      <FooterSection {...props} />
    </div>
  );
}
