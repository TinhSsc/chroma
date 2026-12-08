export const stories = [
  {
    title: 'The quiet art of choosing colors',
    topic: 'Color',
    date: 'June 12',
    read: '4 min',
    intro: 'A practical way to choose a palette that holds up beyond the moodboard.',
    sections: [
      {
        heading: 'Start with a surface',
        text: 'Choose the color that will fill most of the page. Set a paragraph and a heading on it. If either feels difficult to read, adjust that pairing before adding accents.',
      },
      {
        heading: 'Give the accent a job',
        text: 'Use your strongest hue on the action readers need most. Try it on one button and one inline link, then check that both still stand out beside an image.',
      },
      {
        heading: 'Review the entire page',
        text: 'Open the page at its narrowest size. Compare its opening, longest section and footer. Each should feel related even when the accent appears only once.',
      },
    ],
  },
  {
    title: 'Pairing a display font',
    topic: 'Typography',
    date: 'June 5',
    read: '3 min',
    intro: 'Build a type pairing around the words you need people to read.',
    sections: [
      {
        heading: 'Choose the reading face',
        text: 'Start with a long paragraph at the smallest planned text size. Check the way the letters space and the rhythm of the lines before choosing the headline font.',
      },
      {
        heading: 'Test the headline',
        text: 'Set the same headline at desktop and mobile sizes. Look for awkward wraps in longer words. A two-line headline often needs a tighter line height than a paragraph.',
      },
      {
        heading: 'Check the small details',
        text: 'Preview dates, captions and numerals beside the heading. Give captions enough contrast to remain readable even when the image nearby is bright.',
      },
    ],
  },
  {
    title: 'Designing a calmer reading page',
    topic: 'Layout',
    date: 'May 28',
    read: '4 min',
    intro: 'Let the text set the rhythm of the page.',
    sections: [
      {
        heading: 'Limit the measure',
        text: 'Set the article width so your eyes return easily to the next line. Keep the measure roughly consistent as the screen widens.',
      },
      {
        heading: 'Leave cues in the margins',
        text: 'A short table of contents helps readers scan the structure. On narrow screens place it above the article so the text can use the entire column.',
      },
      {
        heading: 'End with a next step',
        text: 'Finish with related reading that follows naturally from the article. Put it after the last paragraph so readers can complete their task before moving on.',
      },
    ],
  },
  {
    title: 'Test a palette in daylight',
    topic: 'Color',
    date: 'May 14',
    read: '5 min',
    intro: 'Check the same reading surface under the conditions your readers actually face.',
    sections: [
      {
        heading: 'Pick a real location',
        text: 'Open the sample beside a window and use the display brightness you would typically use during the day.',
      },
      {
        heading: 'Read and act',
        text: 'Read a paragraph, open a menu, and find the primary button. Take note of where extra effort is needed.',
      },
      {
        heading: 'Record the changes',
        text: 'Adjust the pairing that caused trouble and compare the result in the same conditions.',
      },
    ],
  },
  {
    title: 'Design a useful empty list',
    topic: 'Layout',
    date: 'May 7',
    read: '4 min',
    intro: 'Help someone recover when the page has nothing to show.',
    sections: [
      {
        heading: 'Name what happened',
        text: 'Describe whether the list is new, filtered, or failed to load. Each requires a different next step.',
      },
      {
        heading: 'Offer one next action',
        text: 'Clear filters, add an item, or retry the request from the place where the reader noticed the problem.',
      },
      {
        heading: 'Confirm recovery',
        text: 'Keep the heading stable and announce the new count after results load.',
      },
    ],
  },
];

export type Story = (typeof stories)[number];
