import { useState } from 'react';

import { PaintText, Region, type SampleProps } from './SampleLayout';

const threads = [
  {
    id: 'signs',
    sender: 'Mina Tran',
    subject: 'Wayfinding proofs',
    body: 'Could you review the library signs before Friday? The print shop needs our final measurements.',
  },
  {
    id: 'catalog',
    sender: 'Ari Flores',
    subject: 'Spring catalog',
    body: 'The product photographs are ready. Please check the captions for the new collection.',
  },
  {
    id: 'visit',
    sender: 'Sam Lee',
    subject: 'Studio visit',
    body: 'Thanks for the invitation. Would Thursday afternoon work for a quick visit?',
  },
  {
    id: 'schedule',
    sender: 'Jo Martin',
    subject: 'Launch schedule',
    body: 'The launch has moved to Tuesday. I’ve kept the same order for the review sessions.',
  },
];

export function InboxWorkspace({ theme }: SampleProps) {
  const [filter, setFilter] = useState('');
  const [active, setActive] = useState(threads[0]);
  const [unread, setUnread] = useState(['catalog', 'visit', 'schedule']);
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [replies, setReplies] = useState<Record<string, { id: string; text: string }[]>>({});
  const [draft, setDraft] = useState('');
  const visible = threads.filter(
    (thread) =>
      (!unreadOnly || unread.includes(thread.id)) &&
      `${thread.sender} ${thread.subject}`.toLowerCase().includes(filter.trim().toLowerCase()),
  );
  return (
    <div className="inbox-layout">
      <Region as="aside" theme={theme} region="Inbox:list" tone="wash" className="demo-inset">
        <div className="demo-row">
          <h2>Messages</h2>
          <span className="demo-pill">{visible.length}</span>
        </div>
        <label className="demo-form">
          Search messages{' '}
          <input
            type="search"
            placeholder="Search by name or subject"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          />
        </label>
        <button type="button" aria-pressed={unreadOnly} onClick={() => setUnreadOnly(!unreadOnly)}>
          Unread only ({unread.length})
        </button>
        {visible.length === 0 && <p>No matching messages.</p>}
        <ul>
          {visible.map((thread) => (
            <li key={thread.id}>
              <button
                className="inbox-thread"
                type="button"
                aria-current={active === thread}
                onClick={() => {
                  setActive(thread);
                  setDraft('');
                  setUnread(unread.filter((id) => id !== thread.id));
                }}
              >
                <span aria-hidden="true" className="inbox-avatar">
                  {thread.sender
                    .split(' ')
                    .map((part) => part[0])
                    .join('')}
                </span>
                <span className="inbox-thread-text">
                  <span className="inbox-thread-top">
                    <span>{thread.sender}</span>
                    {unread.includes(thread.id) && <span className="demo-pill">Unread</span>}
                  </span>
                  <strong>{thread.subject}</strong>
                  <span className="inbox-preview">{thread.body}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Region>
      <Region theme={theme} region="Inbox:conversation" className="demo-pad">
        <div className="demo-row">
          <h2>{active.subject}</h2>
          <button
            type="button"
            onClick={() =>
              setUnread((current) =>
                current.includes(active.id)
                  ? current.filter((id) => id !== active.id)
                  : [...current, active.id],
              )
            }
          >
            {unread.includes(active.id) ? 'Mark as read' : 'Mark as unread'}
          </button>
        </div>
        <Region
          as="article"
          theme={theme}
          tone="wash"
          region="Inbox:message"
          className="demo-inset"
        >
          <div className="inbox-sender">
            <span aria-hidden="true" className="inbox-avatar">
              {active.sender
                .split(' ')
                .map((part) => part[0])
                .join('')}
            </span>
            <div>
              <h3>{active.sender}</h3>
              <p className="demo-meta">To you · Project correspondence</p>
            </div>
          </div>
          <p>{active.body}</p>
        </Region>
        <ul aria-live="polite">
          {(replies[active.id] ?? []).map((reply) => (
            <li className="demo-list-row" key={reply.id}>
              <strong>You</strong>
              <p>{reply.text}</p>
            </li>
          ))}
        </ul>
        <form
          className="demo-form"
          onSubmit={(event) => {
            event.preventDefault();
            const text = draft.trim();
            if (!text) return;
            const reply = { id: crypto.randomUUID(), text };
            setReplies((current) => ({
              ...current,
              [active.id]: [...(current[active.id] ?? []), reply],
            }));
            setDraft('');
          }}
        >
          <label>
            Reply
            <textarea
              required
              rows={4}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
          </label>
          <Region
            as="div"
            theme={theme}
            region="Inbox:reply:action"
            tone="accent"
            className="inbox-send"
          >
            <button type="submit" className="demo-action">
              Send reply
            </button>
          </Region>
        </form>
      </Region>
    </div>
  );
}

export function Inbox({ theme }: SampleProps) {
  return (
    <div className="demo-page inbox-demo">
      <Region theme={theme} region="Inbox:header" tone="ink" className="demo-pad">
        <h1>
          <PaintText theme={theme} region="Inbox:header:title">
            Studio inbox
          </PaintText>
        </h1>
        <p>Conversations with your project partners.</p>
        <p className="demo-meta">Workspace / Communications</p>
      </Region>
      <InboxWorkspace theme={theme} />
    </div>
  );
}
