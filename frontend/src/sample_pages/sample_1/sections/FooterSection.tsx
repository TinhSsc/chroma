import { Region, type SampleProps } from '../../SampleLayout';

export function FooterSection({ theme }: SampleProps) {
  return (
    <Region as="footer" theme={theme} region="FooterSection" tone="ink" className="demo-bar">
      <strong>Ritual</strong>
      <span>Focus planning for independent teams</span>
    </Region>
  );
}
