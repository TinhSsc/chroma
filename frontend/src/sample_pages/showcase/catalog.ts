export const states = [
  'Default',
  'Hover',
  'Active',
  'Pressed',
  'Focus',
  'Selected',
  'Disabled',
  'Loading',
  'Error',
  'Success',
] as const;
export type ShowcaseState = (typeof states)[number];

export const groups = [
  { id: 'actions', label: 'Actions', items: ['Button', 'Icon Button', 'Floating Button'] },
  {
    id: 'inputs',
    label: 'Inputs',
    items: ['Input', 'Textarea', 'Select', 'Checkbox', 'Radio Button', 'Switch', 'Slider'],
  },
  {
    id: 'navigation',
    label: 'Navigation',
    items: [
      'Tabs',
      'Accordion',
      'Dropdown Menu',
      'Navigation Bar',
      'Sidebar',
      'Breadcrumb',
      'Pagination',
      'Context Menu',
    ],
  },
  { id: 'content', label: 'Content', items: ['Card', 'Badge', 'Avatar', 'Divider'] },
  { id: 'overlays', label: 'Overlays', items: ['Tooltip', 'Popover', 'Modal', 'Dialog', 'Drawer'] },
  {
    id: 'feedback',
    label: 'Feedback',
    items: ['Toast', 'Alert', 'Progress Bar', 'Skeleton', 'Loading Spinner'],
  },
  { id: 'data', label: 'Data', items: ['Table', 'Chart', 'Scrollbar'] },
] as const;

export type ShowcaseGroup = (typeof groups)[number];
export type ExampleName = ShowcaseGroup['items'][number];

const interactive = new Set<ExampleName>([
  'Button',
  'Icon Button',
  'Floating Button',
  'Input',
  'Textarea',
  'Select',
  'Checkbox',
  'Radio Button',
  'Switch',
  'Slider',
  'Tabs',
  'Accordion',
  'Dropdown Menu',
  'Navigation Bar',
  'Sidebar',
  'Breadcrumb',
  'Pagination',
  'Context Menu',
  'Tooltip',
  'Popover',
  'Modal',
  'Dialog',
  'Drawer',
  'Table',
  'Chart',
  'Scrollbar',
]);
const selectable = new Set<ExampleName>([
  'Select',
  'Checkbox',
  'Radio Button',
  'Switch',
  'Slider',
  'Tabs',
  'Navigation Bar',
  'Sidebar',
  'Pagination',
]);

export function isContextState(name: ExampleName, state: ShowcaseState) {
  if (state === 'Default') return false;
  if (state === 'Selected') return !selectable.has(name);
  if (state === 'Loading' || state === 'Error' || state === 'Success') {
    return (
      name !== 'Button' &&
      name !== 'Icon Button' &&
      name !== 'Floating Button' &&
      name !== 'Progress Bar' &&
      name !== 'Toast' &&
      name !== 'Alert' &&
      name !== 'Skeleton' &&
      name !== 'Loading Spinner'
    );
  }
  return (
    !interactive.has(name) ||
    (state === 'Pressed' && (name === 'Scrollbar' || name === 'Input' || name === 'Textarea'))
  );
}
