export default function Home({ goToOrder }) {
  return (
    <div>
      <section className="home-hero">
        <span className="badge">AÇIKTIM</span>
        <h1>Kod Açıktırır, Pizza Doyurur</h1>
        <p className="hero-subtitle">
          Bilgisayar başında karnın acıktı, biz kapına getiriyoruz.
          Sıcak, taze ve tam senin istediğin gibi.
        </p>
        <button className="order-btn" onClick={goToOrder}>
          Hemen Sipariş Ver
        </button>
      </section>

      <section className="features">
        <div className="feature-card">
          <span className="feature-icon">⚡</span>
          <h3>Hızlı Teslimat</h3>
          <p>Siparişin 30 dakikada kapında.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🧀</span>
          <h3>Taze Malzeme</h3>
          <p>Her gün taze hazırlanan hamur ve malzemeler.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🛠️</span>
          <h3>Sen Tasarla</h3>
          <p>Boyut, hamur ve malzemeyi sen seç.</p>
        </div>
      </section>

      <section className="how-it-works">
        <h2>Nasıl Çalışır?</h2>
        <div className="steps">
          <div className="step">
            <span className="step-number">1</span>
            <p>Boyutunu ve malzemelerini seç</p>
          </div>
          <div className="step">
            <span className="step-number">2</span>
            <p>Siparişini onayla</p>
          </div>
          <div className="step">
            <span className="step-number">3</span>
            <p>Kapında sıcak pizzanı bekle</p>
          </div>
        </div>
        <button className="order-btn" onClick={goToOrder}>
          Sipariş Oluştur
        </button>
      </section>
    </div>
  );
}