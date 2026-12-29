/// <reference types="cypress" />

// =========================================================================
// TC-WARRANTY-01 — Alur Cek Garansi IMEI & Pengajuan Klaim Servis IzyStore
// Aktor    : Owner / Admin IzyStore
// Skenario : Menguji pengecekan garansi IMEI tidak terdaftar (negatif),
//            IMEI terdaftar (positif), dan pengajuan klaim servis baru.
// =========================================================================

describe('TC-WARRANTY-01 — Cek Garansi IMEI & Klaim Servis', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.viewport(1440, 900);
    cy.visit('/');

    // Masuk ke dashboard terlebih dahulu sebagai prasyarat sesi
    cy.get('input[placeholder="Email (atau username)"]').type('admin@izystore.com');
    cy.get('input[placeholder="Password / PIN"]').type('1234');
    cy.contains('button', 'Masuk ke Akun').click();
    cy.contains('Cek Garansi').should('be.visible').click();
    cy.contains('Manajemen & Klaim Garansi Gadget').should('be.visible');
  });

  it('1. Cek Garansi Negatif: IMEI 15 digit tidak terdaftar menampilkan status tidak terdaftar', () => {
    cy.get('input[placeholder="Masukkan IMEI Perangkat (15 digit)"]').type('999999999999999');
    cy.contains('button', 'Cari').click();

    cy.contains('IMEI TIDAK TERDAFTAR').should('be.visible');
    cy.screenshot('TC-WARRANTY-01-negatif');
  });

  it('2. Cek Garansi Positif: IMEI terdaftar menampilkan status GARANSI AKTIF dan detail unit', () => {
    cy.get('input[placeholder="Masukkan IMEI Perangkat (15 digit)"]').type('358123456789012');
    cy.contains('button', 'Cari').click();

    cy.contains('GARANSI AKTIF').should('be.visible');
    cy.contains('span:visible', 'iPhone 13 128GB').should('be.visible');
    cy.screenshot('TC-WARRANTY-01-positif');
  });

  it('3. Ajukan Klaim Garansi: mendaftarkan klaim servis baru dan tampil di riwayat', () => {
    cy.get('input[placeholder="Masukkan IMEI Perangkat (15 digit)"]').type('358123456789012');
    cy.contains('button', 'Cari').click();

    cy.contains('button', 'Ajukan Klaim Servis / Garansi').should('be.visible').click();
    cy.contains('Daftar Klaim Servis Baru').should('be.visible');

    cy.get('input[placeholder="Contoh: Andi Wijaya"]').clear().type('Budi Santoso');
    cy.get('input[placeholder="08xxxxxxxxxx"]').clear().type('081234567890');
    cy.get('textarea[placeholder*="Jelaskan masalah kerusakan"]').type('Speaker bawah pecah saat volume tinggi');
    cy.get('input[placeholder*="Kondisi unit lecet tipis"]').type('Unit mulus, kelengkapan dus');

    cy.contains('button', 'Daftarkan Klaim').click();

    cy.get('table:visible').contains('Budi Santoso').should('be.visible');
    cy.get('table:visible').contains('358123456789012').should('be.visible');
    cy.screenshot('TC-WARRANTY-01-klaim');
  });
});
