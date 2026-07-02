/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InventoryItem, BorrowLog, SurveyRating, RabItem, SWOTDetail, GanttItem } from '../types';

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: "TJKT-2026-001",
    name: "Laptop ASUS ExpertBook L1",
    category: "Laptop",
    location: "Laboratorium TJKT",
    condition: "Baik",
    status: "Dipinjam",
    year: 2024,
    notes: "Digunakan untuk praktik pemrograman dasar dan administrasi jaringan."
  },
  {
    id: "TJKT-2026-002",
    name: "Router MikroTik RB951Ui-2HnD",
    category: "Perangkat Jaringan",
    location: "Laboratorium TJKT",
    condition: "Baik",
    status: "Tersedia",
    year: 2023,
    notes: "Router wireless SOHO dengan CPU baru Atheros."
  },
  {
    id: "TJKT-2026-003",
    name: "Switch Cisco Catalyst 2960",
    category: "Perangkat Jaringan",
    location: "Laboratorium TJKT",
    condition: "Baik",
    status: "Tersedia",
    year: 2022,
    notes: "Switch managed 24-port untuk praktik VLAN dan Routing."
  },
  {
    id: "TJKT-2026-004",
    name: "Kamera Canon EOS 3000D",
    category: "Kamera",
    location: "Ruang Sarpras",
    condition: "Baik",
    status: "Dipinjam",
    year: 2024,
    notes: "Digunakan untuk dokumentasi kegiatan sekolah dan materi multimedia."
  },
  {
    id: "TJKT-2026-005",
    name: "LCD Proyektor Epson EB-X06",
    category: "Proyektor",
    location: "Ruang Sarpras",
    condition: "Baik",
    status: "Tersedia",
    year: 2023,
    notes: "Digunakan untuk presentasi pembelajaran di kelas."
  },
  {
    id: "TJKT-2026-006",
    name: "Tang Crimping RJ45 AMP",
    category: "Perkakas",
    location: "Laboratorium TJKT",
    condition: "Baik",
    status: "Tersedia",
    year: 2024,
    notes: "Alat crimping konektor RJ45 dan RJ11."
  },
  {
    id: "TJKT-2026-007",
    name: "LAN Tester Digital Sanwa",
    category: "Perkakas",
    location: "Laboratorium TJKT",
    condition: "Baik",
    status: "Dipinjam",
    year: 2023,
    notes: "Alat penguji koneksi kabel UTP/STP."
  },
  {
    id: "TJKT-2026-008",
    name: "Access Point TP-Link EAP225",
    category: "Perangkat Jaringan",
    location: "Laboratorium TJKT",
    condition: "Baik",
    status: "Tersedia",
    year: 2024,
    notes: "AP Ceiling Mount Gigabit AC1200 untuk praktik hotspot voucher."
  },
  {
    id: "TJKT-2026-009",
    name: "Toolkit Praktik Jaringan (Obeng, Tang, dll)",
    category: "Perkakas",
    location: "Laboratorium TJKT",
    condition: "Baik",
    status: "Tersedia",
    year: 2024,
    notes: "Satu set toolkit lengkap untuk perakitan PC dan jaringan."
  },
  {
    id: "TJKT-2026-010",
    name: "Printer HP Smart Tank 515",
    category: "Printer",
    location: "Ruang Sarpras",
    condition: "Baik",
    status: "Tersedia",
    year: 2024,
    notes: "Printer All-in-One Ink Tank nirkabel."
  }
];

export const INITIAL_BORROW_LOGS: BorrowLog[] = [
  {
    id: "TRX-001",
    itemId: "TJKT-2026-001",
    itemName: "Laptop ASUS ExpertBook L1",
    borrowerName: "Hendra Wijaya, S.Pd.",
    borrowerRole: "Guru",
    borrowDate: "2026-06-25",
    expectedReturnDate: "2026-07-05",
    returnDate: null,
    notes: "Digunakan untuk penyusunan rapor siswa kelas XII TJKT.",
    conditionOnReturn: null
  },
  {
    id: "TRX-002",
    itemId: "TJKT-2026-004",
    itemName: "Kamera Canon EOS 3000D",
    borrowerName: "Siti Rahmawati",
    borrowerRole: "Siswa",
    borrowDate: "2026-06-30",
    expectedReturnDate: "2026-07-03",
    returnDate: null,
    notes: "Tugas praktik multimedia pembuatan video dokumenter lingkungan.",
    conditionOnReturn: null
  },
  {
    id: "TRX-003",
    itemId: "TJKT-2026-007",
    itemName: "LAN Tester Digital Sanwa",
    borrowerName: "Budi Santoso, S.T.",
    borrowerRole: "Laboran",
    borrowDate: "2026-07-01",
    expectedReturnDate: "2026-07-04",
    returnDate: null,
    notes: "Pengecekan kabel jaringan laboratorium komputer 2.",
    conditionOnReturn: null
  },
  {
    id: "TRX-004",
    itemId: "TJKT-2026-005",
    itemName: "LCD Proyektor Epson EB-X06",
    borrowerName: "Drs. Ahmad Yani",
    borrowerRole: "Guru",
    borrowDate: "2026-06-15",
    expectedReturnDate: "2026-06-15",
    returnDate: "2026-06-15",
    notes: "Presentasi materi instalasi sistem operasi jaringan.",
    conditionOnReturn: "Baik"
  },
  {
    id: "TRX-005",
    itemId: "TJKT-2026-002",
    itemName: "Router MikroTik RB951Ui-2HnD",
    borrowerName: "Rian Hidayat",
    borrowerRole: "Siswa",
    borrowDate: "2026-06-18",
    expectedReturnDate: "2026-06-19",
    returnDate: "2026-06-19",
    notes: "Praktik mandiri konfigurasi bandwidth management.",
    conditionOnReturn: "Baik"
  },
  {
    id: "TRX-006",
    itemId: "TJKT-2026-003",
    itemName: "Switch Cisco Catalyst 2960",
    borrowerName: "Rian Hidayat",
    borrowerRole: "Siswa",
    borrowDate: "2026-06-18",
    expectedReturnDate: "2026-06-19",
    returnDate: "2026-06-19",
    notes: "Praktik mandiri pembuatan VLAN trunking.",
    conditionOnReturn: "Baik"
  }
];

export const INITIAL_SURVEY: SurveyRating[] = [
  {
    id: "SUR-001",
    userName: "Hendra Wijaya, S.Pd.",
    userRole: "Guru",
    q1: 5, q2: 5, q3: 5, q4: 4, q5: 5, q6: 5, q7: 5, q8: 5, q9: 5, q10: 5,
    comment: "Sangat membantu proses peminjaman proyektor dan laptop. Jauh lebih cepat dari sebelumnya yang harus cari buku dan nulis manual.",
    createdAt: "2026-06-20T10:30:00Z"
  },
  {
    id: "SUR-002",
    userName: "Siti Rahmawati",
    userRole: "Siswa",
    q1: 5, q2: 4, q3: 5, q4: 5, q5: 4, q6: 4, q7: 5, q8: 5, q9: 5, q10: 4,
    comment: "Tampilannya sangat ramah pengguna. QR code sekali pindai langsung kebaca, praktis bgt untuk kami yang sering pinjam alat praktik.",
    createdAt: "2026-06-22T14:15:00Z"
  },
  {
    id: "SUR-003",
    userName: "Budi Santoso, S.T.",
    userRole: "Staff",
    q1: 5, q2: 5, q3: 5, q4: 4, q5: 5, q6: 5, q7: 5, q8: 5, q9: 5, q10: 5,
    comment: "Sebagai laboran, aplikasi ini luar biasa! Laporannya langsung siap cetak dan saya bisa tahu siapa peminjam terakhir dlm hitungan detik.",
    createdAt: "2026-06-24T09:00:00Z"
  }
];

export const RAB_DATA: RabItem[] = [
  { no: 1, description: "Laptop untuk Pengembang (Memanfaatkan yang ada)", quantity: 1, unit: "Unit", unitPrice: 0, totalPrice: 0, notes: "Fasilitas Sekolah" },
  { no: 2, description: "Smartphone Android (Memanfaatkan yang ada)", quantity: 2, unit: "Unit", unitPrice: 0, totalPrice: 0, notes: "Fasilitas Sekolah" },
  { no: 3, description: "Printer (Memanfaatkan yang ada)", quantity: 1, unit: "Unit", unitPrice: 0, totalPrice: 0, notes: "Fasilitas Sekolah" },
  { no: 4, description: "Kertas Stiker A4 untuk Cetak QR Code", quantity: 2, unit: "Pak", unitPrice: 75000, totalPrice: 150000, notes: "Pembelian Baru" },
  { no: 5, description: "Laminating Pelindung QR Code", quantity: 1, unit: "Paket", unitPrice: 150000, totalPrice: 150000, notes: "Pembelian Baru" },
  { no: 6, description: "Tinta Printer Refill", quantity: 1, unit: "Paket", unitPrice: 200000, totalPrice: 200000, notes: "Pembelian Baru" },
  { no: 7, description: "Flashdisk untuk Backup Database Bulanan", quantity: 1, unit: "Unit", unitPrice: 150000, totalPrice: 150000, notes: "Pembelian Baru" },
  { no: 8, description: "Pelatihan Internal Guru dan Laboran", quantity: 1, unit: "Kegiatan", unitPrice: 200000, totalPrice: 200000, notes: "Konsumsi Pelatihan" },
  { no: 9, description: "Dokumentasi & Cetak Buku Panduan", quantity: 1, unit: "Paket", unitPrice: 150000, totalPrice: 150000, notes: "Pencetakan SOP" }
];

export const SWOT_DATA: SWOTDetail[] = [
  {
    title: "Strength (Kekuatan)",
    color: "emerald",
    items: [
      "Sangat mudah digunakan oleh siapa saja (user-friendly).",
      "Berjalan sepenuhnya secara offline, tidak butuh koneksi internet sama sekali.",
      "Gratis (Open Source) berbasis Flutter, SQLite, dan Dart.",
      "Biaya implementasi sangat murah (hanya sekitar Rp1.000.000).",
      "Sangat mudah direplikasi oleh sekolah berkembang lainnya.",
      "Dikembangkan langsung oleh peserta didik TJKT sebagai bagian dari PjBL."
    ]
  },
  {
    title: "Weakness (Kelemahan)",
    color: "amber",
    items: [
      "Belum terintegrasi dengan cloud secara otomatis.",
      "Bergantung pada kedisiplinan pengguna untuk selalu memindai barang saat dipinjam/dikembalikan.",
      "Memerlukan pencadangan (backup) database lokal secara berkala agar aman."
    ]
  },
  {
    title: "Opportunity (Peluang)",
    color: "blue",
    items: [
      "Potensi besar diterapkan di seluruh sekolah (SMA/SMK) di Provinsi Banten.",
      "Dapat dijadikan sebagai salah satu produk komersial Teaching Factory (TeFa) TJKT.",
      "Dapat dikembangkan menjadi aplikasi inventaris berskala daerah atau nasional.",
      "Menjadi media pembelajaran berbasis proyek (Project Based Learning) yang sangat aplikatif."
    ]
  },
  {
    title: "Threat (Ancaman)",
    color: "rose",
    items: [
      "Kerusakan atau kehilangan perangkat Android yang memuat aplikasi utama.",
      "Risiko kehilangan database lokal jika perangkat rusak sebelum dilakukan backup.",
      "Adanya pergantian operator/laboran sekolah yang tidak terlatih."
    ]
  }
];

export const GANTT_DATA: GanttItem[] = [
  { task: "Analisis Kebutuhan Pengguna", jan: true, feb: false, mar: false, apr: false, mei: false, jun: false },
  { task: "Desain Sistem & Antarmuka Aplikasi", jan: true, feb: true, mar: false, apr: false, mei: false, jun: false },
  { task: "Pengembangan Kode Program & Basis Data", jan: false, feb: true, mar: true, apr: false, mei: false, jun: false },
  { task: "Pembuatan & Cetak Label QR Code", jan: false, feb: false, mar: true, apr: true, mei: false, jun: false },
  { task: "Pelatihan Pengguna & Laboran", jan: false, feb: false, mar: false, apr: true, mei: false, jun: false },
  { task: "Uji Coba Sistem & Implementasi Penuh", jan: false, feb: false, mar: false, apr: true, mei: true, jun: false },
  { task: "Evaluasi, Pengisian Angket, & Laporan Akhir", jan: false, feb: false, mar: false, apr: false, mei: true, jun: true }
];
