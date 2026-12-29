/// <reference types="cypress" />

// =========================================================================
// TC-INV-01 — Alur Manajemen Inventaris Produk IzyStore
// Aktor    : Owner / Admin IzyStore
// Skenario : Owner login, membuka menu Stok/Inventory, menambah produk baru,
//            dan memastikan produk baru muncul di tabel inventaris.
// =========================================================================

describe('TC-INV-01 — Manajemen Inventaris Produk IzyStore', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.viewport(1440, 900);
    cy.visit('/');

    // Login sebagai Owner terlebih dahulu
    cy.get('input[placeholder="Email (atau username)"]').type('admin@izystore.com');
    cy.get('input[placeholder="Password / PIN"]').type('1234');
    cy.contains('button', 'Masuk ke Akun').click();
    cy.contains('Stok / Inventory').should('be.visible');
  });

  it('1. Navigasi ke menu Stok / Inventory dan verifikasi katalog tampil', () => {
    cy.contains('Stok / Inventory').click();
    cy.contains(/Manajemen Stok/i).should('be.visible');
    cy.contains('Tambah Barang').should('be.visible');
    cy.get('table').contains('iPhone 13 128GB').should('be.visible');
  });

  it('2. Tambah Produk Baru: mengisi form barang dan memverifikasi tersimpan di tabel', () => {
    cy.contains('Stok / Inventory').click();
    cy.contains('Tambah Barang').click();

    // Isi form Tambah Barang Dagangan Baru
    cy.contains('Tambah Barang Dagangan Baru').should('be.visible');
    cy.get('input[placeholder="Contoh: iPhone 13 Pro, iPad Pro"]').type('iPhone 15 Pro Cypress');
    cy.get('input[placeholder="Contoh: Midnight"]').type('Natural Titanium');
    cy.get('input[placeholder="Contoh: 128 GB"]').type('256 GB');
    cy.get('input[placeholder="Contoh: a1-64-11-64-7"]').type('CY-TEST-15PRO');
    cy.get('input[placeholder="Harga beli supplier"]').clear().type('14000000');
    cy.get('input[placeholder="Harga jual toko"]').clear().type('16000000');

    cy.contains('button', 'Simpan Produk').click();

    // Verifikasi produk baru muncul di daftar inventaris
    cy.get('table').contains('iPhone 15 Pro Cypress').should('be.visible');
    cy.screenshot('TC-INV-01-tambah-produk');
  });
});
