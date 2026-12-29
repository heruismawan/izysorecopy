/// <reference types="cypress" />

// =========================================================================
// TC-POS-01 — Alur Transaksi Kasir Point of Sales (POS) IzyStore
// Aktor    : Owner / Kasir IzyStore
// Skenario : Owner memilih produk di katalog POS, menambahkan ke keranjang,
//            memproses pembayaran tunai, dan memverifikasi bukti transaksi muncul.
// =========================================================================

describe('TC-POS-01 — Transaksi Kasir Point of Sales (POS)', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.viewport(1440, 900);
    cy.visit('/');

    // Login sebagai Owner
    cy.get('input[placeholder="Email (atau username)"]').type('admin@izystore.com');
    cy.get('input[placeholder="Password / PIN"]').type('1234');
    cy.contains('button', 'Masuk ke Akun').click();
    cy.contains('POS / Kasir').should('be.visible');
  });

  it('1. Tambah ke Keranjang: memilih produk dari katalog POS', () => {
    cy.contains('iPhone 13 128GB').should('be.visible').click();
    cy.contains('Bayar Sekarang').should('be.visible');
    cy.screenshot('TC-POS-01-keranjang');
  });

  it('2. Checkout Tunai: mengisi IMEI 15 digit, memproses pembayaran, dan menampilkan Bukti Transaksi', () => {
    // Masukkan produk ke keranjang & isi IMEI fisik 15 digit (aturan wajib Gadget)
    cy.contains('iPhone 13 128GB').click();
    cy.get('input[placeholder="Masukkan IMEI 15 digit"]').should('be.visible').type('356789123456789');
    cy.contains('Bayar Sekarang').click();

    // Modal Pembayaran muncul, lalu klik Proses Transaksi
    cy.contains('button', 'Proses Transaksi').should('be.visible').click();

    // Verifikasi Digital Receipt (Struk) tampil dengan nomor invoice INV-
    cy.contains('Bukti Transaksi (Digital Receipt)').should('be.visible');
    cy.get('.fixed').contains('INV-').should('be.visible');
    cy.screenshot('TC-POS-01-receipt');
  });
});
