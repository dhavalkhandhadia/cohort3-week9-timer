import './App.css';

const products = [
  { name: 'NovaPods Air', price: '$15.00', colors: ['#efe4b9', '#000', '#d8d8d8'], emoji: '🎧' },
  { name: 'NovaSound Pro', price: '$25.00', colors: ['#ff8b2b', '#000', '#f5edcf'], emoji: '🎧' },
  { name: 'AuraPods Lite', price: '$20.00', colors: ['#e9ede1', '#d8d8d8', '#000'], emoji: '🎧' },
  { name: 'NovaBud Mini', price: '$15.00', colors: ['#f3ebd7', '#ece8d9', '#000'], emoji: '🎧' },
  { name: 'FlexBeat Sport', price: '$25.00', colors: ['#166f57', '#000', '#e3e5e7'], emoji: '🎧' },
  { name: 'PulseMini Go', price: '$15.00', colors: ['#ff8b2b', '#000', '#5d646f'], emoji: '🎧' },
  { name: 'AuraPods Lite', price: '$20.00', colors: ['#e9ede1', '#d8d8d8', '#000'], emoji: '🎧' },
  { name: 'NovaPods Max', price: '$15.00', colors: ['#ff8b2b', '#b7c8c6', '#7dc4b7'], emoji: '🎧' },
  { name: 'AuraSound Pro', price: '$25.00', colors: ['#000', '#d8d8d8', '#cfd1d0'], emoji: '🎧' },
];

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

        <div className="filter-row">
          <div>☰ FILTER</div>
          <div className="count">9 Product</div>
          <div>SORT BY ⊞</div>
        </div>

        <section className="grid">
          {products.concat(products).map((p, i) => (
            <article className="card" key={i}>
              <div className="img">{p.emoji}</div>
              <div className="meta"><span>{p.name}</span><strong>{p.price}</strong></div>
              <div className="colors">{p.colors.map((c, idx) => <i key={idx} style={{ background: c }} />)}</div>
            </article>
          ))}
        </section>

        <footer className="footer">
          <div>
            <h3>MAXIMIZE</h3>
            <p>Subscribe to our newsletter to stay in touch with the latest.</p>
          </div>
          <div><h4>Navigations</h4><p>Home<br/>Features<br/>Blog<br/>Contact</p></div>
          <div><h4>Resources</h4><p>Help center<br/>Documentation<br/>FAQ<br/>Shipping</p></div>
        </footer>
      </div>
    </div>
  );
}

export default App;
