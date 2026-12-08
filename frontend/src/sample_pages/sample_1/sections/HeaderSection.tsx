import { jumpTo, Region, type SampleProps } from '../../SampleLayout';

export function HeaderSection({ theme }: SampleProps) {
  return (
    <Region as="header" theme={theme} region="HeaderSection" className="demo-bar">
      <strong>Ritual</strong>
      <nav aria-label="Ritual">
        <button type="button" onClick={(event) => jumpTo(event, 'ritual-how')}>
          How it works
        </button>
        <button type="button" onClick={(event) => jumpTo(event, 'ritual-price')}>
          Pricing
        </button>
        <button type="button" onClick={(event) => jumpTo(event, 'ritual-faq')}>
          FAQ
        </button>
      </nav>
    </Region>
  );
}
