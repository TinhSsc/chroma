import { motion } from 'motion/react';

const shapes = {
  monitor: 'M4 3h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8 23h8m-4-4v4',
  tablet: 'M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm6 16h.01',
  smartphone: 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm5 16h.01',
  pipette: 'm2 22 1-1m1-4v3h3l10-10m-5-5 7 7m-5-5 4-4a2.1 2.1 0 0 1 3 3l-4 4M3 17l9-9',
  palette:
    'M12 3a9 9 0 1 0 0 18h1.5a1.5 1.5 0 0 0 1.2-2.4 1.5 1.5 0 0 1 1.2-2.4H18a3 3 0 0 0 3-3c0-5.6-4-10.2-9-10.2Zm-4 8h.01m2.49-4h.01m5 1h.01m2 4h.01',
} as const;

export function StudioIcon({ name, size = 18 }: { name: keyof typeof shapes; size?: number }) {
  return (
    <motion.svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      variants={{ rest: { scale: 1 }, hover: { scale: 1.13 } }}
    >
      <path d={shapes[name]} />
    </motion.svg>
  );
}
