describe("Teknolojik Yemekler - Pizza Sipariş Akışı", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173");
    cy.contains("Sipariş Ver").first().click();
  });

  it("isim inputuna metin girilebilmeli", () => {
    cy.get('[data-cy="isim-input"]')
      .type("Cengizhan")
      .should("have.value", "Cengizhan");
  });

  it("birden fazla malzeme seçilebilmeli (en az 4)", () => {
    cy.get('[data-cy="malzeme-checkbox"]').eq(0).check({ force: true });
    cy.get('[data-cy="malzeme-checkbox"]').eq(1).check({ force: true });
    cy.get('[data-cy="malzeme-checkbox"]').eq(2).check({ force: true });
    cy.get('[data-cy="malzeme-checkbox"]').eq(3).check({ force: true });

    cy.get('[data-cy="malzeme-checkbox"]').filter(":checked").should(
      "have.length",
      4
    );
  });

  it("form eksikken sipariş ver butonu disabled olmalı", () => {
    cy.get('[data-cy="siparis-ver-btn"]').should("be.disabled");

    cy.get('[data-cy="isim-input"]').type("Ce");
    cy.get('[data-cy="siparis-ver-btn"]').should("be.disabled");
  });

  it("sipariş notuna metin girilebilmeli", () => {
    cy.get('[data-cy="not-textarea"]')
      .type("Acı sos olmasın lütfen")
      .should("have.value", "Acı sos olmasın lütfen");
  });

  it("form eksiksiz doldurulunca gönderilebilmeli ve onay sayfasına gidilmeli", () => {
    cy.get('[data-cy="isim-input"]').type("Cengizhan");
    cy.get('[data-cy="boyut-Orta"]').check({ force: true });

    cy.get('[data-cy="malzeme-checkbox"]').eq(0).check({ force: true });
    cy.get('[data-cy="malzeme-checkbox"]').eq(1).check({ force: true });
    cy.get('[data-cy="malzeme-checkbox"]').eq(2).check({ force: true });
    cy.get('[data-cy="malzeme-checkbox"]').eq(3).check({ force: true });

    cy.get('[data-cy="siparis-ver-btn"]').should("not.be.disabled");
    cy.get('[data-cy="siparis-ver-btn"]').click();

    cy.contains("Tebrikler! Siparişiniz Alındı!", { timeout: 10000 });
    cy.get('[data-cy="order-summary"]').should("contain", "Cengizhan");
  });
});