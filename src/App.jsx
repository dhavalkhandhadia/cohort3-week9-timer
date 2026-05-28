import { useMemo, useState } from 'react';
import './App.css';

const ALL_PRODUCTS = [
  { id: 1, name: 'NovaPods Air', price: 15, colors: ['#efe4b9', '#000', '#d8d8d8'], category: 'earbuds', badge: 'new' },
  { id: 2, name: 'NovaSound Pro', price: 25, colors: ['#ff8b2b', '#000', '#f5edcf'], category: 'headphones', badge: 'pro' },
  { id: 3, name: 'AuraPods Lite', price: 20, colors: ['#e9ede1', '#d8d8d8', '#000'], category: 'earbuds', badge: 'lite' },
  { id: 4, name: 'NovaBud Mini', price: 15, colors: ['#f3ebd7', '#ece8d9', '#000'], category: 'earbuds', badge: 'mini' },
  { id: 5, name: 'FlexBeat Sport', price: 25, colors: ['#166f57', '#000', '#e3e5e7'], category: 'sport', badge: 'sport' },
  { id: 6, name: 'PulseMini Go', price: 15, colors: ['#ff8b2b', '#000', '#5d646f'], category: 'speaker', badge: 'go' },
  { id: 7, name: 'AuraSound Max', price: 30, colors: ['#0d274b', '#cad0d8', '#0b1018'], category: 'headphones', badge: 'max' },
  { id: 8, name: 'NovaPods Max', price: 15, colors: ['#ff8b2b', '#b7c8c6', '#7dc4b7'], category: 'earbuds', badge: 'max' },
  { id: 9, name: 'AuraSound Pro', price: 25, colors: ['#000', '#d8d8d8', '#cfd1d0'], category: 'headphones', badge: 'pro' },
  { id: 10, name: 'CoreTune One', price: 18, colors: ['#dbdfe3', '#1c2129', '#e8edce'], category: 'speaker', badge: 'new' },
  { id: 11, name: 'CoreTune Plus', price: 22, colors: ['#121212', '#bac7d7', '#ffd85e'], category: 'speaker', badge: 'plus' },
  { id: 12, name: 'TrailBeats', price: 19, colors: ['#2d7a67', '#101010', '#dbdbdb'], category: 'sport', badge: 'sport' },
];

const PAGE_SIZE = 9;

function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [activeColor, setActiveColor] = useState('all');
  const [page, setPage] = useState(1);

  const categories = ['all', ...new Set(ALL_PRODUCTS.map((p) => p.category))];

  const filtered = useMemo(() => {
    let list = [...ALL_PRODUCTS];

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.badge.toLowerCase().includes(q));
    }

    if (category !== 'all') {
      list = list.filter((p) => p.category === category);
    }

    if (activeColor !== 'all') {
      list = list.filter((p) => p.colors.includes(activeColor));
    }

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sortBy === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [query, category, sortBy, activeColor]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const allColors = useMemo(() => ['all', ...new Set(ALL_PRODUCTS.flatMap((p) => p.colors))], []);

  const resetFilters = () => {
    setQuery('');
    setCategory('all');
    setSortBy('featured');
    setActiveColor('all');
    setPage(1);
  };

function App() {
  return (
    <div className="page">
      <div className="shell">
        <div className="promo">Weekend Special - 40% Off on All Natural Skincare Products!</div>
        <header className="topbar">
          <nav className="nav-left"><a>Home</a><a>Shop</a><a>Collections</a><a>About Us</a></nav>
          <h1>MAXIMIZE</h1>
          <div className="nav-right">$ USD/EN ︾ &nbsp; ♡ &nbsp; ◯ &nbsp; ◉</div>
        </header>

        <section className="hero"><h2>COLLECTIONS</h2></section>

        <div className="controls">
          <input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Search product..." />
          <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
            {categories.map((c) => <option key={c} value={c}>{c.toUpperCase()}</option>)}
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name A-Z</option>
          </select>
          <button onClick={resetFilters}>Reset</button>
        </div>

        <div className="filter-row">
          <div>{filtered.length} Product{filtered.length !== 1 ? 's' : ''}</div>
          <div className="color-filter">
            {allColors.map((c) => (
              <button
                key={c}
                className={activeColor === c ? 'active' : ''}
                onClick={() => { setActiveColor(c); setPage(1); }}
                title={c}
              >
                {c === 'all' ? 'All colors' : <span style={{ background: c }} />}
              </button>
            ))}
          </div>
        </div>

        <section className="grid">
          {visible.map((p) => (
            <article className="card" key={p.id}>
              <div className="img">🎧</div>
              <div className="meta"><span>{p.name}</span><strong>${p.price.toFixed(2)}</strong></div>
              <div className="colors">{p.colors.map((c, idx) => <i key={idx} style={{ background: c }} />)}</div>
            </article>
          ))}
        </section>

        <div className="pager">
          <button disabled={safePage <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Prev</button>
          <span>Page {safePage} / {pageCount}</span>
          <button disabled={safePage >= pageCount} onClick={() => setPage((p) => Math.min(pageCount, p + 1))}>Next</button>
        </div>
      </div>
    </div>
  );
}

export default App;
