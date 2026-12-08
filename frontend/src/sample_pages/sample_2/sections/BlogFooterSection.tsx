import { Region, type SampleProps } from '../../SampleLayout';

export function BlogFooterSection({ theme }: SampleProps) {
  return (
    <Region as="footer" theme={theme} region="BlogFooterSection" tone="ink" className="demo-bar">
      <strong>Fieldnotes</strong>
      <span>An independent design journal</span>
    </Region>
  );
}
