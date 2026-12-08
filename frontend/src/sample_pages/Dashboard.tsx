import { useState } from 'react';

import { jumpTo, PaintText, Region, type SampleProps } from './SampleLayout';

const reports = {
  week: {
    label: 'Last 7 days',
    prior: '$620',
    orders: [
      { id: '1042', name: 'North Studio', amount: 420, status: 'Paid' },
      { id: '1043', name: 'Elm Workshop', amount: 280, status: 'Paid' },
      { id: '1044', name: 'Goodform', amount: 160, status: 'Pending' },
    ],
  },
  month: {
    label: 'Last 30 days',
    prior: '$1,160',
    orders: [
      { id: '1042', name: 'North Studio', amount: 420, status: 'Paid' },
      { id: '1043', name: 'Elm Workshop', amount: 280, status: 'Paid' },
      { id: '1044', name: 'Goodform', amount: 160, status: 'Pending' },
      { id: '1038', name: 'August Supply', amount: 540, status: 'Paid' },
      { id: '1035', name: 'Common Room', amount: 340, status: 'Paid' },
    ],
  },
};
type Period = keyof typeof reports;
type Report = (typeof reports)[Period];
const money = (amount: number) => `$${amount.toLocaleString('en-US')}`;

export function RevenueChart({ theme, report = reports.week }: SampleProps & { report?: Report }) {
  const max = Math.max(...report.orders.map(({ amount }) => amount));
  return (
    <Region theme={theme} region="Ledger:revenue" tone="wash" className="demo-inset ledger-revenue">
      <h2>
        <PaintText theme={theme} region="Ledger:revenue:title">
          Revenue by invoice
        </PaintText>
      </h2>
      <p className="demo-meta ledger-chart-caption">{report.label} · Invoice totals in USD</p>
      <ul className="ledger-chart ledger-revenue-bars">
        {report.orders.map(({ id, name, amount }) => (
          <li key={id}>
            <div>
              <span>{name}</span>
              <strong>{money(amount)}</strong>
            </div>
            <div className="ledger-bar-track">
              <meter
                className="ledger-bar-color"
                min={0}
                max={max}
                value={amount}
                aria-label={`${name}: ${money(amount)}`}
              >
                {amount}
              </meter>
              <div className="ledger-bar-fill" style={{ width: `${(amount / max) * 100}%` }}>
                <Region
                  as="div"
                  theme={theme}
                  region={`Ledger:revenue:bar:${id}`}
                  tone="accent"
                  className="ledger-bar-paint"
                />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Region>
  );
}

export function InvoiceTable({ theme, report = reports.week }: SampleProps & { report?: Report }) {
  const [invoice, setInvoice] = useState<string>();
  const [page, setPage] = useState(0);
  const lastPage = Math.ceil(report.orders.length / 3) - 1;
  const selected = report.orders.find(({ id }) => id === invoice);
  return (
    <Region
      theme={theme}
      region="Ledger:invoices"
      className="demo-inset"
      id="ledger-invoices"
      tabIndex={-1}
    >
      <h2>
        <PaintText theme={theme} region="Ledger:invoices:title">
          Invoices
        </PaintText>
      </h2>
      <div className="ledger-table-wrap">
        <table className="ledger-table">
          <thead>
            <tr>
              <th scope="col">Invoice</th>
              <th scope="col">Client</th>
              <th scope="col">Status</th>
              <th scope="col">Amount</th>
            </tr>
          </thead>
          <tbody>
            {report.orders.slice(page * 3, page * 3 + 3).map(({ id, name, amount, status }) => (
              <tr key={id}>
                <td>
                  <button type="button" onClick={() => setInvoice(id)}>
                    #{id}
                  </button>
                </td>
                <td>{name}</td>
                <td>
                  <span className="demo-pill ledger-status" data-status={status}>
                    {status}
                  </span>
                </td>
                <td>{money(amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <nav className="demo-row" aria-label="Invoice pagination">
        <button
          type="button"
          disabled={page === 0}
          onClick={() => {
            setPage(page - 1);
            setInvoice(undefined);
          }}
        >
          Previous invoices
        </button>
        <span role="status">
          Page {page + 1} of {lastPage + 1}
        </span>
        <button
          type="button"
          disabled={page >= lastPage}
          onClick={() => {
            setPage(page + 1);
            setInvoice(undefined);
          }}
        >
          Next invoices
        </button>
      </nav>
      {selected && (
        <Region
          as="aside"
          theme={theme}
          tone="wash"
          region="Ledger:invoice-detail"
          className="demo-list-row"
          aria-live="polite"
        >
          <h3>Invoice #{selected.id}</h3>
          <p>
            {selected.name} · {money(selected.amount)} · {selected.status}
          </p>
          <button type="button" onClick={() => setInvoice(undefined)}>
            Close details
          </button>
        </Region>
      )}
    </Region>
  );
}

export function Dashboard({ theme }: SampleProps) {
  const [period, setPeriod] = useState<Period>('week');
  const [activeNav, setActiveNav] = useState('overview');
  const report = reports[period];
  const revenue = report.orders.reduce((sum, order) => sum + order.amount, 0);

  return (
    <div className="demo-page ledger-demo">
      <Region as="aside" theme={theme} tone="ink" region="Ledger:navigation" className="demo-inset">
        <strong>
          <PaintText theme={theme} region="Ledger:navigation:title">
            Ledger
          </PaintText>
        </strong>
        <p className="demo-meta ledger-nav-label">Workspace</p>
        <nav aria-label="Ledger">
          <button
            type="button"
            aria-current={activeNav === 'overview' ? 'page' : undefined}
            onClick={(event) => {
              setActiveNav('overview');
              jumpTo(event, 'ledger-overview');
            }}
          >
            Overview
          </button>
          <button
            type="button"
            aria-current={activeNav === 'invoices' ? 'page' : undefined}
            onClick={(event) => {
              setActiveNav('invoices');
              jumpTo(event, 'ledger-invoices');
            }}
          >
            Invoices
          </button>
        </nav>
      </Region>
      <Region
        theme={theme}
        tone="wash"
        region="Ledger:workspace"
        className="demo-pad"
        id="ledger-overview"
        tabIndex={-1}
      >
        <div className="demo-row">
          <h1>
            <PaintText theme={theme} region="Ledger:workspace:title">
              Revenue
            </PaintText>
          </h1>
          <label>
            Period
            <select
              value={period}
              onChange={(event) => setPeriod(event.target.value === 'month' ? 'month' : 'week')}
            >
              <option value="week">{reports.week.label}</option>
              <option value="month">{reports.month.label}</option>
            </select>
          </label>
        </div>
        <dl className="ledger-metrics">
          <Region as="div" theme={theme} region="Ledger:metric:invoiced" className="ledger-metric">
            <dt>
              <PaintText theme={theme} region="Ledger:invoiced:label">
                Invoiced
              </PaintText>
            </dt>
            <dd>
              <PaintText theme={theme} region="Ledger:invoiced:value">
                {money(revenue)}
              </PaintText>
            </dd>
          </Region>
          <Region as="div" theme={theme} region="Ledger:metric:prior" className="ledger-metric">
            <dt>
              <PaintText theme={theme} region="Ledger:prior:label">
                Prior period
              </PaintText>
            </dt>
            <dd>
              <PaintText theme={theme} region="Ledger:prior:value">
                {report.prior}
              </PaintText>
            </dd>
          </Region>
          <Region as="div" theme={theme} region="Ledger:metric:count" className="ledger-metric">
            <dt>
              <PaintText theme={theme} region="Ledger:count:label">
                Invoices
              </PaintText>
            </dt>
            <dd>
              <PaintText theme={theme} region="Ledger:count:value">
                {report.orders.length}
              </PaintText>
            </dd>
          </Region>
        </dl>
        <RevenueChart theme={theme} report={report} />
        <Region theme={theme} region="Ledger:payment-status" className="demo-inset ledger-payment">
          <h2>
            <PaintText theme={theme} region="Ledger:payment-status:title">
              Payment status
            </PaintText>
          </h2>
          <dl className="demo-steps">
            {['Paid', 'Pending'].map((status) => (
              <div key={status}>
                <dt>{status}</dt>
                <dd>
                  {money(
                    report.orders
                      .filter((order) => order.status === status)
                      .reduce((sum, order) => sum + order.amount, 0),
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Region>
        <InvoiceTable key={period} theme={theme} report={report} />
      </Region>
    </div>
  );
}
