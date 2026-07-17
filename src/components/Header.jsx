export default function Header({ page }) {
  return (
    <header className="app-header">
      <div className="brand logo-font">Teknolojik Yemekler</div>
      <nav>
        Anasayfa {page === "order" ? "- Sipariş Oluştur" : ""}
      </nav>
    </header>
  );
}