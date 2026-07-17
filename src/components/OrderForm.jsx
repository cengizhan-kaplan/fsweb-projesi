import { useState } from "react";
import axios from "axios";

const INGREDIENTS = [
  "Pepperoni", "Sosis", "Kanada Jambonu", "Tavuk Izgara",
  "Soğan", "Domates", "Mısır", "Sucuk",
  "Jalapeno", "Sarımsak", "Biber", "Ananas", "Kabak",
];

const SIZES = ["Küçük", "Orta", "Büyük"];
const BASE_PRICE = 45.5;
const INGREDIENT_PRICE = 5;

export default function OrderForm({ onOrderSuccess }) {
  const [isim, setIsim] = useState("");
  const [boyut, setBoyut] = useState("");
  const [malzemeler, setMalzemeler] = useState([]);
  const [ozel, setOzel] = useState("");
  const [adet, setAdet] = useState(1);
  const [networkError, setNetworkError] = useState("");
  const [gonderiliyor, setGonderiliyor] = useState(false);

  const isimGecerli = isim.trim().length >= 3;
  const malzemeGecerli = malzemeler.length >= 4 && malzemeler.length <= 10;
  const boyutGecerli = boyut !== "";
  const formGecerli = isimGecerli && malzemeGecerli && boyutGecerli;

  const handleMalzemeChange = (event) => {
    const { value, checked } = event.target;
    setMalzemeler((prev) => {
      if (checked) {
        if (prev.length >= 10) return prev; // en fazla 10
        return [...prev, value];
      }
      return prev.filter((item) => item !== value);
    });
  };

  const toplamFiyat = (
    (BASE_PRICE + malzemeler.length * INGREDIENT_PRICE) * adet
  ).toFixed(2);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formGecerli) return;

    const payload = {
      isim: isim.trim(),
      boyut,
      malzemeler,
      ozel,
      adet,
      toplam: toplamFiyat,
    };

    setGonderiliyor(true);
    setNetworkError("");

    try {
      const response = await axios.post(
        "https://reqres.in/api/pizza",
        payload,
        { headers: { "x-api-key": "free_user_3GeIhjPi2mtbZiAcXn6ZH7nonuo" } }
      );
      console.log("Sipariş yanıtı:", response.data);
      onOrderSuccess(response.data);
    } catch (error) {
      console.error("Sipariş gönderilemedi:", error);
      setNetworkError(
        "İnternet'e bağlanılamadı. Lütfen tekrar deneyin."
      );
    } finally {
      setGonderiliyor(false);
    }
  };

  return (
    <div className="order-page">
      <h2>
        Position Absolute Acı Pizza
        <span className="price">{BASE_PRICE.toFixed(2)}₺</span>
      </h2>
      <p className="description">
        Frontent Dev olarak hala position:absolute kullanıyorsan bu çok acı
        pizza tam sana göre. Pizza, domates, peynir ve genellikle çeşitli
        diğer malzemelerle kaplanmış, daha sonra geleneksel olarak odun
        ateşinde bir fırında yüksek sıcaklıkta pişirilen, genellikle yuvarlak,
        düzleştirilmiş mayalı buğday hamurundan oluşan İtalyan kökenli
        lezzetli bir yemektir.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="field-group">
          <label className="section-title" htmlFor="isim">
            İsim
          </label>
          <input
            id="isim"
            data-cy="isim-input"
            type="text"
            placeholder="İsminizi girin (en az 3 karakter)"
            value={isim}
            onChange={(e) => setIsim(e.target.value)}
          />
          {isim.length > 0 && !isimGecerli && (
            <p className="error-text">İsim en az 3 karakter olmalı.</p>
          )}
        </div>

        <div className="two-col">
          <div className="field-group">
            <label className="section-title">
              Boyut Seç <span style={{ color: "var(--color-red)" }}>*</span>
            </label>
            {SIZES.map((size) => (
              <label className="custom-radio" key={size}>
                {size}
                <input
                  type="radio"
                  name="boyut"
                  value={size}
                  data-cy={`boyut-${size}`}
                  checked={boyut === size}
                  onChange={(e) => setBoyut(e.target.value)}
                />
                <span className="radiomark"></span>
              </label>
            ))}
          </div>

          <div className="field-group">
            <label className="section-title" htmlFor="adet">
              Adet
            </label>
            <div className="qty-control">
              <button
                type="button"
                onClick={() => setAdet((a) => Math.max(1, a - 1))}
              >
                -
              </button>
              <span>{adet}</span>
              <button type="button" onClick={() => setAdet((a) => a + 1)}>
                +
              </button>
            </div>
          </div>
        </div>

        <div className="field-group">
          <label className="section-title">Ek Malzemeler</label>
          <p className="field-hint">
            En az 4, en fazla 10 malzeme seçebilirsiniz. ({malzemeler.length}/10)
          </p>
          <div className="ingredients-grid">
            {INGREDIENTS.map((ing) => (
              <label className="custom-checkbox" key={ing}>
                {ing}
                <input
                  type="checkbox"
                  value={ing}
                  data-cy="malzeme-checkbox"
                  checked={malzemeler.includes(ing)}
                  onChange={handleMalzemeChange}
                />
                <span className="checkmark"></span>
              </label>
            ))}
          </div>
          {!malzemeGecerli && (
            <p className="error-text">
              Lütfen 4 ile 10 arası malzeme seçin.
            </p>
          )}
        </div>

        <div className="field-group">
          <label className="section-title" htmlFor="ozel">
            Sipariş Notu
          </label>
          <textarea
            id="ozel"
            data-cy="not-textarea"
            placeholder="Siparişine eklemek istediğin bir not var mı?"
            value={ozel}
            onChange={(e) => setOzel(e.target.value)}
          />
        </div>

        <div className="order-footer">
          <div className="summary-box">
            <div>Seçimler: {(malzemeler.length * INGREDIENT_PRICE).toFixed(2)}₺</div>
            <div className="toplam">Toplam: {toplamFiyat}₺</div>
          </div>
        </div>

        <button
          type="submit"
          className="submit-btn"
          data-cy="siparis-ver-btn"
          disabled={!formGecerli || gonderiliyor}
        >
          {gonderiliyor ? "Gönderiliyor..." : "Sipariş Ver"}
        </button>

        {networkError && <p className="network-error">{networkError}</p>}
      </form>
    </div>
  );
}