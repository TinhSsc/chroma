import { expect, test } from '@playwright/test';

const sampleIds = [
  'sample_1',
  'sample_2',
  'dashboard',
  'store',
  'portfolio',
  'docs',
  'booking',
  'inbox',
  'showcase',
];

function preview(page) {
  return page.locator('.studio-page');
}

async function openSample(page, id) {
  await page.getByLabel('Sample page').selectOption(id);
  await expect(preview(page).locator('h1')).toBeVisible();
}

function example(page, name) {
  return preview(page).getByRole('group', { name: `${name} demo`, exact: true });
}

async function checkText(scope, text) {
  await expect(scope.getByText(text, { exact: true })).toBeVisible();
}

test.beforeEach(async ({ page }) => {
  await page.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//, (route) => route.abort());
  await page.goto('/');
});

test('compact one-row toolbar keeps modes, device, and paint accessible', async ({ page }) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    const compact = page.locator('.studio-preview-compact > button');
    const tools = page.locator('.studio-preview-wide');
    const compactVisible = await compact.isVisible();
    if (compactVisible) await compact.click();
    const group = compactVisible ? page.locator('#studio-preview-tools') : tools;
    await group.getByRole('button', { name: 'One section' }).click();
    await group.getByLabel('Section', { exact: true }).selectOption('hero');
    await group.getByRole('button', { name: 'Mobile' }).click();
    await expect.poll(() => preview(page).evaluate((element) => element.style.width)).toBe('390px');
    if (compactVisible) await page.keyboard.press('Escape');
    await page.locator('[data-swatch-id="accent"]').click();
    const chooser = page.getByLabel('Choose where to apply color');
    const bar = page.locator('.studio-preview-bar');
    const bounds = await bar.evaluate((element) => {
      const sample = element.querySelector('select');
      const target = element.querySelector('.studio-target-select');
      return {
        over: element.scrollWidth - element.clientWidth,
        aligned:
          Math.abs(
            (sample.getBoundingClientRect().top + sample.getBoundingClientRect().bottom) / 2 -
              (target.getBoundingClientRect().top + target.getBoundingClientRect().bottom) / 2,
          ) < 1,
      };
    });
    expect(bounds.over).toBeLessThanOrEqual(1);
    expect(bounds.aligned).toBe(true);
    await chooser.selectOption('HeroSection');
    await expect(chooser).toBeVisible();
    await page.keyboard.press('Escape');
    if (compactVisible) await compact.click();
    await group.getByRole('button', { name: 'Full page' }).click();
    if (compactVisible) await page.keyboard.press('Escape');
  }
});

test('nine previews fit the canvas and expose their real flows', async ({ page }) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 1700, height: 1000 });
  for (const device of ['Desktop', 'Tablet', 'Mobile']) {
    await page.getByRole('button', { name: device, exact: true }).click();
    for (const id of sampleIds) {
      await openSample(page, id);
      const over = await preview(page).evaluate(
        (element) => element.scrollWidth - element.clientWidth,
      );
      expect(over, `${id} on ${device}`).toBeLessThanOrEqual(1);
    }
  }
  const frame = preview(page);
  await openSample(page, 'sample_1');
  await frame.getByRole('button', { name: 'Try the planner' }).first().click();
  await frame.getByLabel('Session length').selectOption('45');
  await checkText(frame, '45:00');
  await openSample(page, 'sample_2');
  await frame.getByLabel('Topic').selectOption('Typography');
  await frame.getByRole('button', { name: 'Pairing a display font' }).click();
  await expect(
    frame.getByRole('heading', { name: 'Pairing a display font', level: 1 }),
  ).toBeVisible();
  await openSample(page, 'dashboard');
  await frame.getByLabel('Period').selectOption('month');
  await frame.getByRole('button', { name: 'Next invoices' }).click();
  await frame.getByRole('button', { name: '#1038' }).click();
  await checkText(frame, 'August Supply · $540 · Paid');
  await openSample(page, 'store');
  await frame.getByRole('button', { name: 'Silt vase' }).click();
  await frame.getByLabel('Finish').selectOption('Ash');
  await frame.getByRole('button', { name: 'Add to cart', exact: true }).click();
  await frame.getByRole('button', { name: 'Complete demo order' }).click();
  await checkText(frame, 'Demo order complete. Your order summary has been cleared.');
  await openSample(page, 'portfolio');
  await frame.getByRole('button', { name: 'Open Shelf' }).click();
  await checkText(
    frame,
    'A visual identity, signage templates and a guide the library team can update in-house.',
  );
  await openSample(page, 'docs');
  await frame.getByLabel('Find a chapter').fill('preview');
  await frame.getByRole('button', { name: 'Build a preview', exact: true }).click();
  await frame.getByRole('button', { name: 'Finish guide' }).click();
  await checkText(frame, 'Guide complete.');
  await openSample(page, 'booking');
  await frame.getByLabel('Workshop date').selectOption('1');
  await frame.getByRole('radio', { name: '11:30' }).check();
  await frame.getByLabel('Your name').fill('Mina');
  await frame.getByRole('button', { name: 'Confirm reservation' }).click();
  await checkText(frame, 'Reservation confirmed');
  await frame.getByRole('button', { name: 'Cancel reservation' }).click();
  await expect(frame.getByLabel('Your name')).toHaveValue('');
  await openSample(page, 'inbox');
  await frame.getByLabel('Search messages').fill('spring');
  await frame.getByRole('button', { name: /Spring catalog/ }).click();
  await frame.getByLabel('Reply').fill('Captions are ready.');
  await frame.getByRole('button', { name: 'Send reply' }).click();
  await checkText(frame, 'Captions are ready.');
});

test('showcase renders, compares and operates sample controls', async ({ page }) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 1440, height: 900 });
  await openSample(page, 'showcase');
  const frame = preview(page);
  await expect(frame.locator('.showcase-example')).toHaveCount(35);
  const compare = frame.getByLabel('Compare state');
  for (const state of [
    'Hover',
    'Active',
    'Pressed',
    'Focus',
    'Selected',
    'Disabled',
    'Loading',
    'Error',
    'Success',
  ]) {
    await compare.selectOption(state);
    await expect(frame.locator(`[data-example-state="${state}"]`)).toHaveCount(35);
  }
  await compare.selectOption('Disabled');
  await expect(example(page, 'Input').getByLabel('Project name')).toBeDisabled();
  await compare.selectOption('Default');
  await expect(frame.locator('[data-example-state="Default"]')).toHaveCount(35);
  await page.clock.install();

  await example(page, 'Button').getByRole('button', { name: 'Save item' }).click();
  await page.clock.runFor(700);
  await checkText(example(page, 'Button'), 'Saved.');
  await example(page, 'Icon Button').getByRole('button', { name: 'Save item' }).click();
  await page.clock.runFor(700);
  await checkText(example(page, 'Icon Button'), 'Saved.');
  await example(page, 'Floating Button').getByRole('button', { name: 'Add item' }).click();
  await page.clock.runFor(700);
  await checkText(example(page, 'Floating Button'), 'Saved.');
  await example(page, 'Input').getByRole('button', { name: 'Save' }).click();
  await checkText(example(page, 'Input'), 'Enter a value first.');
  await example(page, 'Input').getByLabel('Project name').fill('Atlas');
  await example(page, 'Input').getByRole('button', { name: 'Save' }).click();
  await checkText(example(page, 'Input'), 'Saved.');
  await example(page, 'Textarea').getByLabel('Project notes').fill('Color audit');
  await example(page, 'Textarea').getByRole('button', { name: 'Save' }).click();
  await checkText(example(page, 'Textarea'), 'Saved.');
  const select = example(page, 'Select').getByLabel('Delivery channel');
  await select.selectOption('Both');
  await expect(select).toHaveValue('Both');
  const checkbox = example(page, 'Checkbox').getByRole('checkbox');
  await checkbox.check();
  await expect(checkbox).toBeChecked();
  const radio = example(page, 'Radio Button').getByRole('radio', { name: 'In-app' });
  await radio.check();
  await expect(radio).toBeChecked();
  const toggle = example(page, 'Switch').getByRole('switch');
  await toggle.check();
  await expect(toggle).toBeChecked();
  await example(page, 'Slider').getByRole('slider').press('End');
  await checkText(example(page, 'Slider'), '100%');

  await example(page, 'Tabs').getByRole('tab', { name: 'Overview' }).press('ArrowRight');
  await expect(example(page, 'Tabs').getByRole('tab', { name: 'Activity' })).toHaveAttribute(
    'aria-selected',
    'true',
  );
  await example(page, 'Accordion').getByText('Returns', { exact: true }).click();
  await checkText(example(page, 'Accordion'), 'Return unused items within 30 days.');
  await example(page, 'Dropdown Menu').getByRole('button', { name: 'Sort options' }).click();
  await example(page, 'Dropdown Menu').getByRole('button', { name: 'Oldest' }).click();
  await expect(example(page, 'Dropdown Menu').locator('output')).toHaveText('Oldest');
  await example(page, 'Context Menu')
    .getByRole('button', { name: 'Item actions' })
    .click({ button: 'right' });
  await example(page, 'Context Menu').getByRole('button', { name: 'Duplicate' }).click();
  await expect(example(page, 'Context Menu').locator('output')).toHaveText('Duplicate');
  for (const name of ['Navigation Bar', 'Sidebar']) {
    await example(page, name).getByRole('button', { name: 'Activity' }).click();
    await checkText(example(page, name), 'Two updates this week.');
  }
  await example(page, 'Breadcrumb').getByRole('button', { name: 'Projects' }).click();
  await checkText(example(page, 'Breadcrumb'), 'Viewing Projects.');
  await example(page, 'Pagination').getByRole('button', { name: '2' }).click();
  await checkText(example(page, 'Pagination'), 'Showing page 2 of 3.');
  for (const [name, action, result] of [
    ['Card', 'Show details', 'The latest revision is ready for review.'],
    ['Badge', 'Change status', 'Published'],
    ['Avatar', 'Change member', 'Unknown member'],
    ['Divider', 'Show published files', 'Brand guide.pdf'],
  ]) {
    await example(page, name).getByRole('button', { name: action }).click();
    await checkText(example(page, name), result);
  }

  await example(page, 'Tooltip').getByRole('button', { name: 'Delivery details' }).focus();
  await expect(example(page, 'Tooltip').getByRole('tooltip')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(example(page, 'Tooltip').getByRole('tooltip')).toBeHidden();
  await example(page, 'Popover').getByRole('button', { name: 'Edit visibility' }).click();
  await example(page, 'Popover').getByRole('button', { name: 'Make team-visible' }).click();
  await checkText(example(page, 'Popover'), 'Visible to the team.');
  const modalTrigger = example(page, 'Modal').getByRole('button', { name: 'Open modal' });
  await modalTrigger.click();
  await expect(page.getByRole('dialog', { name: 'Project details' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(modalTrigger).toBeFocused();
  await example(page, 'Dialog').getByRole('button', { name: 'Open dialog' }).click();
  await page
    .getByRole('dialog', { name: 'Archive this project?' })
    .getByRole('button', { name: 'Archive' })
    .click();
  await checkText(example(page, 'Dialog'), 'Project archived.');
  await example(page, 'Drawer').getByRole('button', { name: 'Open drawer' }).click();
  const drawer = page.getByRole('dialog', { name: 'Project settings' });
  await drawer.getByRole('checkbox').check();
  await drawer.getByRole('button', { name: 'Save settings' }).click();
  await checkText(example(page, 'Drawer'), 'Sharing enabled.');

  await example(page, 'Toast').getByRole('button', { name: 'Show toast' }).click();
  await page.clock.runFor(700);
  await checkText(example(page, 'Toast'), 'Changes saved.');
  await example(page, 'Toast').getByRole('button', { name: 'Dismiss toast' }).click();
  await example(page, 'Alert').getByRole('button', { name: 'Simulate failure' }).click();
  await page.clock.runFor(700);
  await expect(example(page, 'Alert').getByRole('alert')).toHaveText('Export failed. Try again.');
  await example(page, 'Progress Bar').getByRole('button', { name: 'Start export' }).click();
  await page.clock.runFor(700);
  await expect(example(page, 'Progress Bar').getByRole('progressbar')).toHaveAttribute(
    'value',
    '100',
  );
  for (const name of ['Skeleton', 'Loading Spinner']) {
    await example(page, name).getByRole('button', { name: 'Start export' }).click();
    await checkText(example(page, name), 'Working…');
    await page.clock.runFor(700);
    await checkText(example(page, name), 'Export ready.');
  }
  await example(page, 'Table').getByRole('button', { name: 'Amount' }).click();
  await expect(
    example(page, 'Table').getByRole('columnheader', { name: 'Amount' }),
  ).toHaveAttribute('aria-sort', 'ascending');
  await example(page, 'Chart').getByLabel('Chart period').selectOption('Month');
  await example(page, 'Chart').getByRole('button', { name: /Atlas/ }).click();
  await checkText(example(page, 'Chart'), 'Atlas: $3120');
  const scroll = example(page, 'Scrollbar').getByRole('region');
  await scroll.press('End');
  await expect.poll(() => scroll.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);

  await page.locator('[data-swatch-id="accent"]').click();
  const target = frame.locator('[data-color-region="Showcase:Button:title"]');
  const article = frame.locator('[data-color-region="Showcase:Button"]');
  const surface = await article.evaluate((element) => getComputedStyle(element).backgroundColor);
  await target.click();
  await expect(target).toHaveCSS('color', 'rgb(56, 189, 248)');
  await expect(article).toHaveCSS('background-color', surface);
});

test('dragging a swatch onto Revenue changes only the heading text', async ({ page }) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 1700, height: 900 });
  await openSample(page, 'dashboard');
  const heading = preview(page).getByRole('heading', { name: 'Revenue', exact: true });
  const surface = preview(page).locator('[data-color-region="Ledger:workspace"]');
  const original = await surface.evaluate((element) => getComputedStyle(element).backgroundColor);
  const swatch = page.locator('[data-swatch-id="accent"]');
  const source = await swatch.boundingBox();
  const text = await heading.evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    const rect = range.getBoundingClientRect();
    return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
  });

  await page.mouse.move(source.x + source.width / 2, source.y + source.height / 2);
  await page.mouse.down();
  await page.mouse.move(text.x, text.y, { steps: 10 });
  await page.mouse.up();

  const color = () =>
    heading.evaluate((element) => getComputedStyle(element.firstElementChild ?? element).color);
  await expect.poll(color, { timeout: 1200 }).toBe('rgb(56, 189, 248)');
  await expect(surface).toHaveCSS('background-color', original);
  await page.getByRole('button', { name: 'Undo color application' }).click();
  await expect.poll(color).not.toBe('rgb(56, 189, 248)');
});
