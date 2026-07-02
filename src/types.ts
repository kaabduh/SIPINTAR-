/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface InventoryItem {
  id: string; // e.g. TJKT-2026-001
  name: string;
  category: string;
  location: string;
  condition: 'Baik' | 'Rusak Ringan' | 'Rusak Berat';
  status: 'Tersedia' | 'Dipinjam';
  year: number;
  notes?: string;
}

export interface BorrowLog {
  id: string;
  itemId: string;
  itemName: string;
  borrowerName: string;
  borrowerRole: 'Guru' | 'Siswa' | 'Staff' | 'Laboran' | 'Lainnya';
  borrowDate: string;
  expectedReturnDate: string;
  returnDate: string | null;
  notes: string;
  conditionOnReturn: 'Baik' | 'Rusak Ringan' | 'Rusak Berat' | null;
}

export interface SurveyRating {
  id: string;
  userName: string;
  userRole: 'Guru' | 'Staff' | 'Siswa' | 'Lainnya';
  q1: number; // Kemudahan penggunaan
  q2: number; // Kecepatan pencatatan
  q3: number; // Kemudahan pemindaian QR
  q4: number; // Kemenarikan antarmuka
  q5: number; // Kemudahan pencarian data
  q6: number; // Kejelasan laporan
  q7: number; // Efektivitas kerja
  q8: number; // Kepuasan keseluruhan
  q9: number; // Kelayakan replikasi
  q10: number; // Komitmen keberlanjutan
  comment?: string;
  createdAt: string;
}

export interface RabItem {
  no: number;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
  notes?: string;
}

export interface SWOTDetail {
  title: string;
  items: string[];
  color: string;
}

export interface GanttItem {
  task: string;
  jan: boolean;
  feb: boolean;
  mar: boolean;
  apr: boolean;
  mei: boolean;
  jun: boolean;
}
