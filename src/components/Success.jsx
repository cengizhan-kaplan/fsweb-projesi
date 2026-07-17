export default function Success({ orderData, goHome }) {
  return (
    <section className="success-page">
      <h1>Tebrikler! Siparişiniz Alındı!</h1>

      {orderData && (
        <div className="order-summary" data-cy="order-summary">
          <p><strong>İsim:</strong> {orderData.isim}</p>
          <p><strong>Boyut:</strong> {orderData.boyut}</p>
          <p><strong>Malzemeler:</strong> {orderData.malzemeler?.join(", ")}</p>
          {orderData.ozel && <p><strong>Not:</strong> {orderData.ozel}</p>}
          <p><strong>Toplam:</strong> {orderData.toplam}₺</p>
          <p><strong>Sipariş No:</strong> {orderData.id}</p>
        </div>
      )}

      <button className="back-btn" onClick={goHome}>
        Anasayfaya Dön
      </button>
    </section>
  );
}