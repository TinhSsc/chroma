import { useState } from 'react';

import { jumpTo, PaintText, Region, type SampleProps } from './SampleLayout';

const products = [
  {
    id: 'cup',
    name: 'Dune cup',
    category: 'Tableware',
    shape: 'vessel',
    price: 26,
    description: 'A wheel-thrown cup with a matte rim and a wide grip.',
  },
  {
    id: 'bowl',
    name: 'Cove bowl',
    category: 'Tableware',
    shape: 'bowl',
    price: 38,
    description: 'A low stoneware bowl for weekday meals.',
  },
  {
    id: 'vase',
    name: 'Silt vase',
    category: 'Objects',
    shape: 'vase',
    price: 52,
    description: 'A narrow-necked vase made for a single branch.',
  },
];
const variants = ['Sand', 'Ash'];
type Product = (typeof products)[number];
type CartLine = { product: Product; variant: string; quantity: number };
const lineKey = (product: Product, variant: string) => `${product.id}:${variant}`;

function ProductArt({ theme, product }: SampleProps & { product: Product }) {
  return (
    <Region
      as="div"
      theme={theme}
      tone="wash"
      region={`Clay:${product.id}:art`}
      className="clay-art"
      aria-hidden="true"
    >
      <span className={product.shape} />
    </Region>
  );
}

export function ProductCatalog({
  theme,
  add,
}: SampleProps & { add?: (product: Product, variant: string) => void }) {
  const [category, setCategory] = useState('All');
  const [product, setProduct] = useState<Product>();
  const [variant, setVariant] = useState(variants[0]);
  const [message, setMessage] = useState('');

  return (
    <Region theme={theme} region="Clay:catalog" className="demo-pad">
      <div id="clay-catalog" tabIndex={-1} className="demo-row">
        <h2>Shop stoneware</h2>
        <label>
          Category
          <select
            value={category}
            onChange={(event) => {
              setCategory(event.target.value);
              setProduct(undefined);
              setMessage('');
            }}
          >
            <option>All</option>
            <option>Tableware</option>
            <option>Objects</option>
          </select>
        </label>
      </div>
      <div className="clay-grid">
        {products
          .filter((item) => category === 'All' || item.category === category)
          .map((item) => (
            <article key={item.id} className="clay-product-card">
              <ProductArt theme={theme} product={item} />
              <p className="demo-meta clay-product-label">
                {item.category} <span className="demo-pill">Small batch</span>
              </p>
              <div className="demo-row">
                <h3>
                  <button
                    type="button"
                    aria-expanded={product === item}
                    aria-controls={product === item ? 'clay-product' : undefined}
                    onClick={() => {
                      setProduct(item);
                      setVariant(variants[0]);
                      setMessage('');
                    }}
                  >
                    {item.name}
                  </button>
                </h3>
                <strong>${item.price}</strong>
              </div>
              <p>{item.description}</p>
              {add && (
                <Region
                  as="div"
                  theme={theme}
                  region={`Clay:${item.id}:action`}
                  tone="accent"
                  className="clay-card-action"
                >
                  <button
                    type="button"
                    className="demo-action"
                    onClick={() => {
                      setProduct(item);
                      setVariant(variants[0]);
                      setMessage('');
                    }}
                  >
                    Choose finish / Add to cart
                  </button>
                </Region>
              )}
            </article>
          ))}
      </div>
      {product && (
        <Region
          theme={theme}
          tone="ink"
          region="Clay:product"
          className="demo-inset clay-product-detail"
          id="clay-product"
        >
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <div className="demo-row">
            <label>
              Finish
              <select value={variant} onChange={(event) => setVariant(event.target.value)}>
                {variants.map((finish) => (
                  <option key={finish}>{finish}</option>
                ))}
              </select>
            </label>
            {add && (
              <button
                className="demo-action"
                type="button"
                onClick={() => {
                  add(product, variant);
                  setMessage(`Added ${product.name} in ${variant}.`);
                }}
              >
                Add to cart
              </button>
            )}
          </div>
          <p role="status">{message}</p>
        </Region>
      )}
    </Region>
  );
}

export function Cart({
  theme,
  lines = [],
  update,
}: SampleProps & { lines?: CartLine[]; update?: (key: string, quantity: number) => void }) {
  const total = lines.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
  return (
    <Region
      theme={theme}
      tone="ink"
      region="Clay:cart"
      className="demo-pad"
      id="clay-cart"
      tabIndex={-1}
    >
      <h2>Your cart</h2>
      {lines.length === 0 && <p>Your cart is empty.</p>}
      <ul className="clay-cart">
        {lines.map(({ product, variant, quantity }) => {
          const key = lineKey(product, variant);
          return (
            <li className="demo-row" key={key}>
              <div>
                <strong>{product.name}</strong>
                <p>
                  {variant} · ${product.price} each
                </p>
              </div>
              <label>
                Quantity{' '}
                <select
                  aria-label={`Quantity for ${product.name}, ${variant}`}
                  value={quantity}
                  onChange={(event) => update?.(key, Number(event.target.value))}
                >
                  {Array.from({ length: Math.max(10, quantity) }, (_, index) => index + 1).map(
                    (option) => (
                      <option key={option}>{option}</option>
                    ),
                  )}
                </select>
              </label>
              <button type="button" onClick={() => update?.(key, 0)}>
                Remove
                <span className="sr-only">
                  {' '}
                  {product.name}, {variant}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="clay-cart-total demo-row" role="status">
        <span>Subtotal · {lines.reduce((sum, line) => sum + line.quantity, 0)} items</span>
        <strong>${total}</strong>
      </div>
    </Region>
  );
}

export function Store({ theme }: SampleProps) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ordered, setOrdered] = useState(false);
  function add(product: Product, variant: string) {
    setOrdered(false);
    const key = lineKey(product, variant);
    setLines((current) => {
      const existing = current.find((line) => lineKey(line.product, line.variant) === key);
      return existing
        ? current.map((line) =>
            line === existing ? { ...line, quantity: line.quantity + 1 } : line,
          )
        : [...current, { product, variant, quantity: 1 }];
    });
  }
  function update(key: string, quantity: number) {
    setLines((current) =>
      current.flatMap((line) => {
        if (lineKey(line.product, line.variant) !== key) return [line];
        return quantity ? [{ ...line, quantity }] : [];
      }),
    );
  }
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <div className="demo-page clay-demo">
      <Region as="header" theme={theme} region="Clay:header" className="demo-bar">
        <strong>Clay & Current</strong>
        <button type="button" onClick={(event) => jumpTo(event, 'clay-cart')}>
          Cart ({count})
        </button>
      </Region>
      <Region
        theme={theme}
        tone="accent"
        region="Clay:hero"
        className="demo-pad demo-split clay-hero"
      >
        <div>
          <p className="demo-meta">Studio collection / 01</p>
          <h1>
            <PaintText theme={theme} region="Clay:hero:title">
              Pieces for everyday rituals.
            </PaintText>
          </h1>
          <p>Small-batch stoneware shaped for the table and the home.</p>
          <button
            type="button"
            className="demo-action"
            onClick={(event) => jumpTo(event, 'clay-catalog')}
          >
            Browse collection
          </button>
        </div>
        <div className="clay-hero-art" aria-hidden="true">
          <span className="clay-hero-vase" />
          <span className="clay-hero-bowl" />
          <span className="clay-hero-line" />
        </div>
      </Region>
      <ProductCatalog theme={theme} add={add} />
      <Region theme={theme} region="Clay:delivery" tone="wash" className="demo-pad">
        <h2>Made, packed and cared for</h2>
        <details>
          <summary>Delivery and collection</summary>
          <p>Collect from our Lisbon studio or have your order packed for local delivery.</p>
        </details>
        <details>
          <summary>Stoneware care</summary>
          <p>Wash with mild detergent and let the piece cool before changing temperature.</p>
        </details>
      </Region>
      <div className="clay-order-layout">
        <Cart theme={theme} lines={lines} update={update} />
        <Region theme={theme} region="Clay:checkout" className="demo-pad">
          <h2>Order summary</h2>
          {ordered ? (
            <p role="status">Demo order complete. Your order summary has been cleared.</p>
          ) : (
            <p>
              {count} {count === 1 ? 'item' : 'items'} ready for review. Total $
              {lines.reduce((sum, line) => sum + line.quantity * line.product.price, 0)}.
            </p>
          )}
          <button
            type="button"
            className="demo-action"
            disabled={!count}
            onClick={() => {
              setOrdered(true);
              setLines([]);
            }}
          >
            Complete demo order
          </button>
        </Region>
      </div>
    </div>
  );
}
