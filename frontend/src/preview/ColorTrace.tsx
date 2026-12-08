import { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export function ColorTrace({
  id,
  hex,
  viewport,
  revision,
}: {
  id: string;
  hex: string;
  viewport: React.RefObject<HTMLDivElement | null>;
  revision: string;
}) {
  const overlay = useRef<SVGSVGElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: Recalculate geometry after palette or device layout changes.
  useLayoutEffect(() => {
    const svg = overlay.current;
    const frame = viewport.current;
    const source = [...document.querySelectorAll<HTMLElement>('[data-swatch-id]')].find(
      (element) => element.dataset.swatchId === id,
    );
    if (!svg || !frame || !source) return;

    let animation = 0;
    let deadline = 0;
    const draw = (time: number) => {
      const start = source.getBoundingClientRect();
      const clip = frame.getBoundingClientRect();
      const sidebar = source.closest('.studio-palette')?.getBoundingClientRect();
      const minimumY = Math.max(0, sidebar?.top ?? 0);
      const maximumY = Math.min(window.innerHeight, sidebar?.bottom ?? window.innerHeight);
      const x = start.right;
      const y = (Math.max(start.top, minimumY) + Math.min(start.bottom, maximumY)) / 2;
      const targets = [...frame.querySelectorAll<HTMLElement>('[data-color-ids]')].filter(
        (element) => element.dataset.colorIds?.split(' ').includes(id),
      );

      const paths: string[] = [];
      if (start.bottom > minimumY && start.top < maximumY) {
        for (const target of targets) {
          const rect = target.getBoundingClientRect();
          const top = Math.max(rect.top, clip.top, 0);
          const bottom = Math.min(rect.bottom, clip.bottom, window.innerHeight);
          const endX = Math.max(rect.left, clip.left) + 3;
          if (bottom - top < 6 || endX >= Math.min(rect.right, clip.right, window.innerWidth))
            continue;
          const endY = (top + bottom) / 2;
          const control = Math.max(24, Math.abs(endX - x) * 0.45);
          paths.push(`M${x},${y} C${x + control},${y} ${endX - control},${endY} ${endX},${endY}`);
        }
      }
      const line = paths.join(' ');
      for (const path of svg.querySelectorAll('path')) {
        if (path.getAttribute('d') !== line) path.setAttribute('d', line);
      }
      animation = time < deadline ? requestAnimationFrame(draw) : 0;
    };
    const refresh = () => {
      deadline = performance.now() + 320;
      if (!animation) animation = requestAnimationFrame(draw);
    };
    const observer = new ResizeObserver(refresh);
    observer.observe(frame);
    observer.observe(source);
    if (source.parentElement?.parentElement) observer.observe(source.parentElement.parentElement);
    const mutation = new MutationObserver(refresh);
    mutation.observe(frame, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['data-color-ids'],
    });
    window.addEventListener('scroll', refresh, true);
    window.addEventListener('resize', refresh);
    refresh();

    return () => {
      cancelAnimationFrame(animation);
      observer.disconnect();
      mutation.disconnect();
      window.removeEventListener('scroll', refresh, true);
      window.removeEventListener('resize', refresh);
    };
  }, [id, viewport, revision]);

  return createPortal(
    <svg ref={overlay} aria-hidden="true" className="studio-trace">
      <defs>
        <marker
          id="chroma-trace-arrow"
          markerWidth="8"
          markerHeight="8"
          refX="7"
          refY="4"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <polygon points="0,0 8,4 0,8" fill={hex} stroke="#0f172a" strokeWidth="1" />
        </marker>
      </defs>
      <path fill="none" stroke="#0f172a" strokeOpacity=".8" strokeWidth="4" />
      <path fill="none" stroke={hex} strokeWidth="2" markerEnd="url(#chroma-trace-arrow)" />
    </svg>,
    document.body,
  );
}
