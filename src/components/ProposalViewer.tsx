/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FileText, Award, Calendar, DollarSign, Target, Activity, 
  ArrowLeftRight, Sparkles, BookOpen, Layers, Globe, Check, 
  Printer, Download, Star, MessageSquare, TrendingUp, HelpCircle
} from 'lucide-react';
import { SWOT_DATA, RAB_DATA, GANTT_DATA, INITIAL_SURVEY } from '../data/initialData';
import { SurveyRating, RabItem } from '../types';

interface ProposalViewerProps {
  onGoToApp: () => void;
}

export default function ProposalViewer({ onGoToApp }: ProposalViewerProps) {
  const [activeTab, setActiveTab] = useState<'ringkasan' | 'kebaruan' | 'implementasi' | 'signifikansi' | 'adaptabilitas' | 'sumberdaya' | 'lampiran'>('ringkasan');
  
  // Interactive RAB State
  const [rabItems, setRabItems] = useState<RabItem[]>(RAB_DATA);
  const handleQuantityChange = (index: number, val: number) => {
    const updated = [...rabItems];
    updated[index].quantity = Math.max(0, val);
    updated[index].totalPrice = updated[index].quantity * updated[index].unitPrice;
    setRabItems(updated);
  };
  const handlePriceChange = (index: number, val: number) => {
    const updated = [...rabItems];
    updated[index].unitPrice = Math.max(0, val);
    updated[index].totalPrice = updated[index].quantity * updated[index].unitPrice;
    setRabItems(updated);
  };
  const grandTotal = rabItems.reduce((acc, curr) => acc + curr.totalPrice, 0);

  // Interactive Survey Form State
  const [surveys, setSurveys] = useState<SurveyRating[]>(INITIAL_SURVEY);
  const [newSurveyName, setNewSurveyName] = useState('');
  const [newSurveyRole, setNewSurveyRole] = useState<'Guru' | 'Staff' | 'Siswa' | 'Lainnya'>('Guru');
  const [newRatings, setNewRatings] = useState({
    q1: 5, q2: 5, q3: 5, q4: 5, q5: 5, q6: 5, q7: 5, q8: 5, q9: 5, q10: 5
  });
  const [newComment, setNewComment] = useState('');
  const [isSurveySubmitted, setIsSurveySubmitted] = useState(false);

  const handleRatingChange = (q: string, val: number) => {
    setNewRatings(prev => ({ ...prev, [q]: val }));
  };

  const handleSurveySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSurveyName.trim()) return;

    const submitted: SurveyRating = {
      id: `SUR-${Date.now()}`,
      userName: newSurveyName,
      userRole: newSurveyRole,
      ...newRatings,
      comment: newComment.trim() ? newComment : undefined,
      createdAt: new Date().toISOString()
    };

    setSurveys([submitted, ...surveys]);
    setIsSurveySubmitted(true);
    setTimeout(() => {
      setNewSurveyName('');
      setNewSurveyRole('Guru');
      setNewComment('');
      setNewRatings({ q1: 5, q2: 5, q3: 5, q4: 5, q5: 5, q6: 5, q7: 5, q8: 5, q9: 5, q10: 5 });
      setIsSurveySubmitted(false);
    }, 3000);
  };

  // Calculate Survey Averages
  const surveyCount = surveys.length;
  const getAverage = (key: keyof Omit<SurveyRating, 'id' | 'userName' | 'userRole' | 'comment' | 'createdAt'>) => {
    if (surveyCount === 0) return 0;
    const sum = surveys.reduce((acc, curr) => acc + (curr[key] as number), 0);
    return parseFloat((sum / surveyCount).toFixed(1));
  };

  const formatRupiah = (num: number) => {
    return 'Rp' + num.toLocaleString('id-ID');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 md:p-6 bg-slate-50 min-h-screen font-sans">
      {/* Printable Proposal Header - Hidden on Screen */}
      <div className="hidden print:block col-span-12 p-8 bg-white text-black">
        <div className="text-center border-b-4 border-double border-slate-800 pb-6 mb-8">
          <p className="text-sm font-semibold tracking-wider uppercase">Proposal Kompetisi Inovasi Pendidikan Banten Cerdas 2026</p>
          <h1 className="text-3xl font-bold uppercase mt-2">SIPINTAR+</h1>
          <p className="text-md italic text-slate-600 mt-1">Sistem Pinjam Inventaris Pintar Berbasis QR Code Offline</p>
          <div className="grid grid-cols-2 gap-4 text-xs text-left max-w-lg mx-auto mt-4 text-slate-700">
            <div><strong>Satuan Pendidikan:</strong> SMK Negeri 13 Pandeglang</div>
            <div><strong>Program Keahlian:</strong> TJKT</div>
            <div><strong>Kabupaten:</strong> Pandeglang</div>
            <div><strong>Provinsi:</strong> Banten</div>
          </div>
        </div>
      </div>

      {/* Main Column Grid */}
      {/* LEFT: Mini Sidebar for Proposal Tabs */}
      <div className="lg:col-span-3 space-y-4 print:hidden">
        {/* Pitch Card */}
        <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-indigo-950 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full blur-3xl opacity-20 transform translate-x-10 -translate-y-10"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-teal-500 rounded-full blur-2xl opacity-10 transform -translate-x-10 translate-y-10"></div>
          
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            KOMPETISI BANTEN CERDAS 2026
          </div>
          
          <h2 className="text-2xl font-bold tracking-tight">SIPINTAR+</h2>
          <p className="text-xs text-indigo-200 mt-1">Sistem Pinjam Inventaris Pintar Berbasis QR Code Offline</p>
          
          <div className="border-t border-indigo-800/60 my-4"></div>
          
          <div className="space-y-2.5 text-xs text-indigo-200">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-400"></span>
              <span>SMK Negeri 13 Pandeglang</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-400"></span>
              <span>Kategori: Manajemen Sekolah</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-400"></span>
              <span>Kabupaten Pandeglang</span>
            </div>
          </div>

          <button 
            onClick={onGoToApp}
            className="w-full mt-6 bg-teal-500 hover:bg-teal-400 active:bg-teal-600 text-slate-950 font-semibold py-2.5 px-4 rounded-xl shadow-lg transition duration-200 flex items-center justify-center gap-2 text-sm cursor-pointer"
          >
            <Activity className="w-4 h-4" />
            Buka Aplikasi SIPINTAR+
          </button>
        </div>

        {/* Tab Selector Links */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-1">
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider px-3 mb-2">MENU PROPOSAL</p>
          {[
            { id: 'ringkasan', label: 'Ringkasan & Latar Belakang', icon: FileText },
            { id: 'kebaruan', label: 'Kebaruan & Nilai Tambah', icon: Sparkles },
            { id: 'implementasi', label: 'Implementasi & Alur Kerja', icon: Layers },
            { id: 'signifikansi', label: 'Dampak & SDGs', icon: Award },
            { id: 'adaptabilitas', label: 'Adaptabilitas & Roadmap', icon: Globe },
            { id: 'sumberdaya', label: 'Sumber Daya & RAB', icon: DollarSign },
            { id: 'lampiran', label: 'Analisis SWOT & SOP', icon: BookOpen },
          ].map((tab) => {
            const IconComponent = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm font-medium transition duration-150 cursor-pointer ${
                  isSelected 
                    ? 'bg-indigo-50 text-indigo-700 shadow-sm border-l-4 border-indigo-600' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <IconComponent className={`w-4 h-4 shrink-0 ${isSelected ? 'text-indigo-600' : 'text-slate-400'}`} />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Quick Utilities */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex gap-2">
          <button 
            onClick={handlePrint}
            className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-700 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border border-slate-200 transition cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Cetak Proposal
          </button>
        </div>
      </div>

      {/* RIGHT: Main Document Content */}
      <div className="lg:col-span-9 bg-white rounded-3xl shadow-sm border border-slate-100 p-6 md:p-8 min-h-[600px] flex flex-col justify-between print:col-span-12 print:shadow-none print:border-none print:p-0">
        
        {/* Proposal Tab Contents */}
        <div className="space-y-6">
          
          {/* 1. RINGKASAN & LATAR BELAKANG */}
          {activeTab === 'ringkasan' && (
            <div className="space-y-6 transition duration-200">
              <div className="border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2 text-indigo-600 text-sm font-bold uppercase tracking-wide">
                  <FileText className="w-4 h-4" />
                  Bagian I
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">Ringkasan & Latar Belakang Inovasi</h1>
              </div>

              {/* Ringkasan Box */}
              <div className="bg-slate-50 border-l-4 border-teal-500 rounded-r-2xl p-5 shadow-sm">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-2">Ringkasan Eksekutif</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  SIPINTAR+ merupakan inovasi digital sederhana yang dikembangkan oleh SMK Negeri 13 Pandeglang untuk mengelola peminjaman sarana prasarana sekolah secara cepat, tertib, dan akurat. Menggunakan teknologi QR Code dan berjalan sepenuhnya secara offline, sistem ini menyelesaikan masalah pencatatan manual buku inventaris di sekolah-sekolah berkembang tanpa memerlukan biaya internet atau server yang mahal. Selaras dengan prinsip <strong>GESI (Gender Equality and Social Inclusion)</strong>, inovasi ini dapat dimanfaatkan secara inklusif oleh seluruh warga sekolah.
                </p>
              </div>

              {/* Latar Belakang */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Target className="w-4.5 h-4.5 text-indigo-500" />
                  A. Latar Belakang Masalah
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Transformasi digital dalam pendidikan sering terhambat oleh infrastruktur mahal dan rumit. Di sekolah berkembang, aset berharga seperti laptop, proyektor, kamera, dan alat praktik sering dipinjam tanpa pencatatan yang memadai. Pencatatan manual menggunakan buku tulis menyebabkan kesalahan administrasi, keterlambatan pengembalian, bahkan hilangnya aset sekolah karena penelusuran yang sangat lambat.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Melalui pemanfaatan kompetensi keahlian Teknik Jaringan Komputer dan Telekomunikasi (TJKT), dikembangkanlah <strong>SIPINTAR+</strong>. Sistem ini menjadi jalan tengah yang cerdas: digital, instan, andal, namun sangat murah karena berjalan offline dan tidak memerlukan biaya server.
                </p>
              </div>

              {/* Rumusan Masalah & Sasaran */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
                <div className="bg-indigo-50/50 rounded-2xl p-5 border border-indigo-100/60">
                  <h4 className="text-sm font-bold text-indigo-900 uppercase tracking-wide mb-3">Rumusan Masalah</h4>
                  <ul className="space-y-2 text-xs text-indigo-950/80">
                    <li className="flex items-start gap-2">
                      <span className="text-indigo-600 font-bold">•</span>
                      <span>Bagaimana mendigitalisasi administrasi peminjaman inventaris sekolah secara instan, sederhana, dan murah?</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-indigo-600 font-bold">•</span>
                      <span>Bagaimana mengeliminasi risiko kehilangan aset akibat buku catatan yang hilang atau tidak terbaca?</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-indigo-600 font-bold">•</span>
                      <span>Bagaimana menciptakan aplikasi inventaris tangguh yang dapat beroperasi 100% tanpa jaringan internet?</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-teal-50/50 rounded-2xl p-5 border border-teal-100/60">
                  <h4 className="text-sm font-bold text-teal-900 uppercase tracking-wide mb-3">Kelompok Sasaran</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs text-teal-950/80">
                    <div className="bg-white px-3 py-1.5 rounded-lg border border-teal-100 shadow-sm font-medium">👨‍🏫 Guru Sekolah</div>
                    <div className="bg-white px-3 py-1.5 rounded-lg border border-teal-100 shadow-sm font-medium">🧑‍💼 Staf Administrasi</div>
                    <div className="bg-white px-3 py-1.5 rounded-lg border border-teal-100 shadow-sm font-medium">🛠️ Laboran / Teknisi</div>
                    <div className="bg-white px-3 py-1.5 rounded-lg border border-teal-100 shadow-sm font-medium">🧑‍🎓 Peserta Didik</div>
                    <div className="bg-white px-3 py-1.5 rounded-lg border border-teal-100 shadow-sm font-medium">🏫 Kepala Sekolah</div>
                    <div className="bg-white px-3 py-1.5 rounded-lg border border-teal-100 shadow-sm font-medium">🔗 Sekolah Jejaring</div>
                  </div>
                </div>
              </div>

              {/* Target Terukur */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-slate-800">B. Target Capaian yang Terukur (Tahun I)</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: "QR Code Inventaris", val: "100%" },
                    { label: "Waktu Pencatatan", val: "< 1 Menit" },
                    { label: "Pencarian Data", val: "Instan" },
                    { label: "Akurasi Riwayat", val: "100%" },
                  ].map((target, idx) => (
                    <div key={idx} className="bg-white border border-slate-200 hover:border-indigo-400 p-4 rounded-2xl text-center shadow-sm transition">
                      <span className="block text-2xl font-black text-indigo-600">{target.val}</span>
                      <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mt-1">{target.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. KEBARUAN & NILAI TAMBAH */}
          {activeTab === 'kebaruan' && (
            <div className="space-y-6 transition duration-200">
              <div className="border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2 text-indigo-600 text-sm font-bold uppercase tracking-wide">
                  <Sparkles className="w-4 h-4" />
                  Bagian II
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">Kebaruan & Nilai Tambah</h1>
              </div>

              {/* Kebaruan Jelas */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-800">A. Kebaruan Inovasi</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Kebaruan utama dari <strong>SIPINTAR+</strong> adalah penggabungan teknologi visual <strong>QR Code</strong> dengan <strong>basis data offline portable (SQLite)</strong> pada perangkat Android. Sistem ini mematahkan dogma bahwa digitalisasi sekolah harus selalu terhubung ke server cloud atau internet broadband yang mahal. 
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Dengan mengeliminasi kebutuhan bandwidth internet, aplikasi ini menjadi solusi yang sangat tangguh untuk sekolah-sekolah di pelosok daerah Provinsi Banten yang sering mengalami kendala sinyal atau keterbatasan dana kuota.
                </p>
              </div>

              {/* Perbandingan Sebelum vs Sesudah */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <ArrowLeftRight className="w-4.5 h-4.5 text-teal-600" />
                  B. Perbandingan Sistem Sebelum vs Sesudah Inovasi
                </h3>
                
                <div className="overflow-hidden border border-slate-200 rounded-2xl shadow-sm">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-900 text-white text-xs font-bold uppercase tracking-wider">
                        <th className="p-4 w-1/2">Sebelum SIPINTAR+</th>
                        <th className="p-4 w-1/2 border-l border-slate-700 bg-teal-950">Sesudah SIPINTAR+ (Inovasi)</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm text-slate-700 divide-y divide-slate-100">
                      {[
                        { sebelum: "Pencatatan menggunakan buku tulis manual fisik.", sesudah: "Pemindaian QR Code instan melalui smartphone Android." },
                        { sebelum: "Proses administrasi pinjam memakan waktu ±5 menit.", sesudah: "Proses cepat tuntas kurang dari 1 menit." },
                        { sebelum: "Riwayat peminjaman sering hilang, robek, atau tidak terbaca.", sesudah: "Tersimpan otomatis, permanen, dan aman di basis data lokal." },
                        { sebelum: "Pelacakan peminjam terakhir memakan waktu berhari-hari.", sesudah: "Pencarian instan berdasarkan nomor barang atau nama peminjam." },
                        { sebelum: "Pembuatan laporan bulanan memakan waktu berjam-jam.", sesudah: "Laporan terbuat otomatis dan siap diekspor/cetak ke PDF." },
                        { sebelum: "Biaya lisensi aplikasi inventaris komersial mahal.", sesudah: "100% Bebas biaya lisensi (Open Source dan buatan mandiri)." },
                      ].map((item, i) => (
                        <tr key={i} className="hover:bg-slate-50/50 transition">
                          <td className="p-4 align-top text-xs md:text-sm text-slate-600 flex items-start gap-2">
                            <span className="text-red-500 font-bold shrink-0">❌</span>
                            <span>{item.sebelum}</span>
                          </td>
                          <td className="p-4 align-top text-xs md:text-sm text-slate-800 border-l border-slate-100 bg-teal-50/20 font-medium">
                            <div className="flex items-start gap-2">
                              <span className="text-teal-600 font-bold shrink-0">✔️</span>
                              <span>{item.sesudah}</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 3. IMPLEMENTASI INOVASI */}
          {activeTab === 'implementasi' && (
            <div className="space-y-6 transition duration-200">
              <div className="border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2 text-indigo-600 text-sm font-bold uppercase tracking-wide">
                  <Layers className="w-4 h-4" />
                  Bagian III
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">Implementasi & Alur Kerja</h1>
              </div>

              {/* Alur Kerja */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-slate-800">A. Alur Kerja Sistem</h3>
                <div className="relative border-l-2 border-indigo-200 ml-4 pl-6 space-y-6 py-2">
                  {[
                    { title: "Registrasi & Labeling", desc: "Aset laboratorium diinput, lalu sistem meng-generate QR Code unik berisi nomor inventaris, nama barang, dan lokasi. Label dicetak lalu ditempel di fisik barang." },
                    { title: "Proses Peminjaman", desc: "Petugas/guru memindai QR Code barang menggunakan kamera smartphone di aplikasi SIPINTAR+. Aplikasi memunculkan detail barang. Petugas memilih nama peminjam dari daftar, lalu klik PINJAM." },
                    { title: "Penyimpanan Database", desc: "Status barang otomatis diubah menjadi 'Dipinjam' dan transaksi tersimpan di SQLite lokal. Barang diserahkan kepada peminjam." },
                    { title: "Proses Pengembalian", desc: "Saat mengembalikan, petugas memindai kembali QR Code barang, memeriksa kondisi fisik, lalu mengklik KEMBALI. Status barang kembali menjadi 'Tersedia'." },
                  ].map((step, idx) => (
                    <div key={idx} className="relative">
                      {/* Circle indicator */}
                      <span className="absolute -left-10 top-0.5 bg-indigo-600 text-white w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ring-4 ring-indigo-50">
                        {idx + 1}
                      </span>
                      <h4 className="font-bold text-slate-800 text-sm md:text-base">{step.title}</h4>
                      <p className="text-xs md:text-sm text-slate-600 mt-0.5 leading-relaxed">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tahapan Project-Based Learning */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-3">Implementasi Melalui Pembelajaran Berbasis Proyek (PjBL)</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Sesuai dengan kurikulum vokasi SMK, proses perancangan, pengembangan basis data SQLite, penulisan kode Flutter, hingga uji coba antarmuka dilakukan sepenuhnya oleh <strong>peserta didik Program Keahlian TJKT SMK Negeri 13 Pandeglang</strong> di bawah bimbingan guru produktif. Hal ini memastikan inovasi berdampak ganda: memecahkan masalah sekolah sekaligus melatih kompetensi teknis siswa secara nyata.
                </p>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white p-3 rounded-xl border border-slate-200 text-center">
                    <span className="block text-lg">💡</span>
                    <span className="block text-xs font-bold text-slate-700 mt-1">Analisis Sistem</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-200 text-center">
                    <span className="block text-lg">💻</span>
                    <span className="block text-xs font-bold text-slate-700 mt-1">Coding & Database</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-200 text-center">
                    <span className="block text-lg">🔧</span>
                    <span className="block text-xs font-bold text-slate-700 mt-1">Uji Coba Lapangan</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 4. DAMPAK & SIGNIFIKANSI */}
          {activeTab === 'signifikansi' && (
            <div className="space-y-6 transition duration-200">
              <div className="border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2 text-indigo-600 text-sm font-bold uppercase tracking-wide">
                  <Award className="w-4 h-4" />
                  Bagian IV
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">Dampak Inovasi & Kontribusi SDGs</h1>
              </div>

              {/* Dampak Multi-Sektor */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  { title: "Bagi Peserta Didik", desc: "Menguasai pemrograman Flutter, SQLite, perancangan database, serta memiliki portofolio proyek riil untuk bekal melamar kerja.", emoji: "🧑‍🎓" },
                  { title: "Bagi Guru & Staff", desc: "Menghemat waktu pinjam-kembali alat, mempermudah penyusunan laporan sarpras, dan meniadakan perselisihan akibat data hilang.", emoji: "👨‍🏫" },
                  { title: "Bagi Lembaga Sekolah", desc: "Menghindari kerugian finansial akibat kehilangan inventaris, meningkatkan transparansi, serta menghemat anggaran operasional.", emoji: "🏫" }
                ].map((dampak, i) => (
                  <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-start gap-3 hover:border-indigo-200 transition">
                    <span className="text-3xl">{dampak.emoji}</span>
                    <h4 className="font-bold text-slate-800 text-sm md:text-base">{dampak.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{dampak.desc}</p>
                  </div>
                ))}
              </div>

              {/* SDGs Contribution */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Globe className="w-4.5 h-4.5 text-indigo-500" />
                  A. Kontribusi Terhadap SDGs (Sustainable Development Goals)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-start gap-3 bg-indigo-50/40 p-4 rounded-2xl border border-indigo-100">
                    <span className="bg-indigo-600 text-white w-7 h-7 rounded-lg font-bold flex items-center justify-center shrink-0">4</span>
                    <div>
                      <h4 className="font-bold text-indigo-900 text-xs uppercase tracking-wide">Pendidikan Berkualitas (SDG 4)</h4>
                      <p className="text-xs text-indigo-950/70 mt-1 leading-relaxed">Melalui Project-Based Learning, siswa mendapatkan keahlian vokasional siap kerja di industri digital.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-teal-50/40 p-4 rounded-2xl border border-teal-100">
                    <span className="bg-teal-600 text-white w-7 h-7 rounded-lg font-bold flex items-center justify-center shrink-0">9</span>
                    <div>
                      <h4 className="font-bold text-teal-900 text-xs uppercase tracking-wide">Industri, Inovasi, & Infrastruktur (SDG 9)</h4>
                      <p className="text-xs text-teal-950/70 mt-1 leading-relaxed">Menumbuhkan inovasi teknologi tepat guna yang mandiri, mandiri energi internet, dan berkelanjutan.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-amber-50/40 p-4 rounded-2xl border border-amber-100">
                    <span className="bg-amber-600 text-white w-7 h-7 rounded-lg font-bold flex items-center justify-center shrink-0">12</span>
                    <div>
                      <h4 className="font-bold text-amber-900 text-xs uppercase tracking-wide">Konsumsi & Produksi Bertanggung Jawab (SDG 12)</h4>
                      <p className="text-xs text-amber-950/70 mt-1 leading-relaxed">Mencegah kerusakan dan pemborosan aset sekolah melalui pemantauan kondisi barang secara disiplin.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-slate-50/60 p-4 rounded-2xl border border-slate-200">
                    <span className="bg-slate-700 text-white w-7 h-7 rounded-lg font-bold flex items-center justify-center shrink-0">16</span>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wide">Kelembagaan yang Tangguh (SDG 16)</h4>
                      <p className="text-xs text-slate-950/70 mt-1 leading-relaxed">Meningkatkan tertib administrasi, akuntabilitas, dan pengelolaan tata pamong lembaga pendidikan banten.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 5. ADAPTABILITAS */}
          {activeTab === 'adaptabilitas' && (
            <div className="space-y-6 transition duration-200">
              <div className="border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2 text-indigo-600 text-sm font-bold uppercase tracking-wide">
                  <Globe className="w-4 h-4" />
                  Bagian V
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">Adaptabilitas & Replikasi</h1>
              </div>

              {/* Kemudahan Replikasi */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-slate-800">A. Mengapa SIPINTAR+ Sangat Mudah Direplikasi?</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Banyak aplikasi teknologi inovatif terhenti di panggung penghargaan karena biaya langganan yang mahal atau ketidakmampuan sekolah lain menyewa server hosting. <strong>SIPINTAR+ memecahkan siklus kegagalan adopsi tersebut</strong> dengan strategi:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-3">
                  <div className="bg-slate-50 p-4 rounded-2xl text-center">
                    <span className="text-2xl">📱</span>
                    <h4 className="font-bold text-slate-800 text-xs mt-2 uppercase">Gunakan HP Biasa</h4>
                    <p className="text-[11px] text-slate-500 mt-1">Dapat dijalankan di Android spesifikasi rendah milik guru/staf.</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl text-center">
                    <span className="text-2xl">🔌</span>
                    <h4 className="font-bold text-slate-800 text-xs mt-2 uppercase">100% Bebas Kuota</h4>
                    <p className="text-[11px] text-slate-500 mt-1">Bekerja tanpa kuota internet maupun router WiFi eksternal.</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl text-center">
                    <span className="text-2xl">📄</span>
                    <h4 className="font-bold text-slate-800 text-xs mt-2 uppercase">Cetak QR Mandiri</h4>
                    <p className="text-[11px] text-slate-500 mt-1">QR Code di-generate gratis dan dicetak menggunakan printer kantor.</p>
                  </div>
                </div>
              </div>

              {/* Roadmap Pengembangan */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <TrendingUp className="w-4.5 h-4.5 text-indigo-500" />
                  B. Roadmap Keberlanjutan & Pengembangan Jangka Panjang
                </h3>
                
                <div className="space-y-3 relative before:absolute before:inset-y-0 before:left-3 before:w-0.5 before:bg-indigo-100 pl-8">
                  {[
                    { year: "Tahun 2026 (Fase Pengembangan)", desc: "Menyelesaikan aplikasi SIPINTAR+ versi 1.0 (Offline) dan mengimplementasikan secara penuh pada Laboratorium TJKT SMK Negeri 13 Pandeglang." },
                    { year: "Tahun 2027 (Fase Ekspansi)", desc: "Implementasi menyeluruh di seluruh unit sarpras sekolah serta penambahan modul ekspor berkas PDF dan dasbor visual Kepala Sekolah." },
                    { year: "Tahun 2028 (Fase Integrasi)", desc: "Pengembangan fitur sinkronisasi awan (cloud sync) otomatis saat mendeteksi adanya koneksi internet nirkabel." },
                    { year: "Tahun 2029 (Fase Replikasi Regional)", desc: "Menyelenggarakan sosialisasi, transfer kode sumber, dan pelatihan teknis bagi minimal lima sekolah jejaring di Kabupaten Pandeglang." },
                    { year: "Tahun 2030 (Fase Komersialisasi TeFa)", desc: "Menjadikan SIPINTAR+ sebagai model produk resmi Teaching Factory TJKT SMKN 13 Pandeglang yang siap diadopsi oleh ribuan sekolah di Provinsi Banten." },
                  ].map((road, idx) => (
                    <div key={idx} className="relative">
                      {/* Circle dot marker */}
                      <span className="absolute -left-[27px] top-1 bg-white border-2 border-indigo-600 w-3.5 h-3.5 rounded-full z-10"></span>
                      <h4 className="font-bold text-indigo-900 text-sm">{road.year}</h4>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{road.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 6. SUMBER DAYA & RAB */}
          {activeTab === 'sumberdaya' && (
            <div className="space-y-6 transition duration-200">
              <div className="border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2 text-indigo-600 text-sm font-bold uppercase tracking-wide">
                  <DollarSign className="w-4 h-4" />
                  Bagian VI
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">Sumber Daya & Estimasi Biaya (RAB)</h1>
              </div>

              {/* SDM Pelaksana */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-3">Struktur Tim Inovasi Sekolah</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <span className="font-bold text-indigo-600 block">Penanggung Jawab</span>
                    <span className="text-slate-800 font-medium block mt-0.5">Kepala Sekolah</span>
                    <span className="text-slate-500 text-[10px] mt-0.5 block">Sponsor Utama & Pengambil Kebijakan</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <span className="font-bold text-indigo-600 block">Koordinator Lapangan</span>
                    <span className="text-slate-800 font-medium block mt-0.5">Waka Sarpras</span>
                    <span className="text-slate-500 text-[10px] mt-0.5 block">Pengendali Inventarisasi Sekolah</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <span className="font-bold text-indigo-600 block">Ketua Tim Teknis</span>
                    <span className="text-slate-800 font-medium block mt-0.5">Kaprog TJKT</span>
                    <span className="text-slate-500 text-[10px] mt-0.5 block">Arsitek Aplikasi & Database</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <span className="font-bold text-indigo-600 block">Tim Pengembang</span>
                    <span className="text-slate-800 font-medium block mt-0.5">Siswa TJKT</span>
                    <span className="text-slate-500 text-[10px] mt-0.5 block">Programmer, Desainer, & Laboran</span>
                  </div>
                </div>
              </div>

              {/* Interactive RAB Calculator */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">B. Kalkulator Rencana Anggaran Biaya (RAB) Interaktif</h3>
                    <p className="text-xs text-slate-500">Anda dapat mengubah jumlah kuantitas atau harga satuan di bawah ini untuk mensimulasikan penyesuaian anggaran.</p>
                  </div>
                  <button 
                    onClick={() => setRabItems(RAB_DATA)}
                    className="self-start text-[11px] bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-lg font-bold transition cursor-pointer"
                  >
                    Reset Nilai Default
                  </button>
                </div>

                <div className="overflow-x-auto border border-slate-200 rounded-2xl shadow-sm">
                  <table className="w-full text-left border-collapse text-xs md:text-sm">
                    <thead>
                      <tr className="bg-slate-900 text-white text-[11px] font-bold uppercase tracking-wider">
                        <th className="p-3 text-center w-12">No</th>
                        <th className="p-3">Uraian Kebutuhan</th>
                        <th className="p-3 text-center w-24">Volume</th>
                        <th className="p-3 text-right w-36">Harga Satuan</th>
                        <th className="p-3 text-right w-36">Jumlah</th>
                        <th className="p-3 text-center w-28">Keterangan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {rabItems.map((item, idx) => (
                        <tr key={item.no} className="hover:bg-slate-50/50 transition">
                          <td className="p-3 text-center font-medium text-slate-500">{item.no}</td>
                          <td className="p-3 font-medium text-slate-900">{item.description}</td>
                          <td className="p-3 text-center">
                            {item.unitPrice === 0 ? (
                              <span className="text-slate-400 font-semibold italic">{item.quantity} {item.unit}</span>
                            ) : (
                              <div className="flex items-center justify-center gap-1">
                                <input 
                                  type="number" 
                                  value={item.quantity}
                                  onChange={(e) => handleQuantityChange(idx, parseInt(e.target.value) || 0)}
                                  className="w-12 text-center border border-slate-300 rounded-md py-1 bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                />
                                <span className="text-slate-500 text-[11px]">{item.unit}</span>
                              </div>
                            )}
                          </td>
                          <td className="p-3 text-right font-semibold text-slate-600">
                            {item.unitPrice === 0 ? (
                              <span>-</span>
                            ) : (
                              <div className="flex items-center justify-end gap-1">
                                <span className="text-slate-400 text-[11px]">Rp</span>
                                <input 
                                  type="number" 
                                  value={item.unitPrice}
                                  onChange={(e) => handlePriceChange(idx, parseInt(e.target.value) || 0)}
                                  className="w-20 text-right border border-slate-300 rounded-md py-1 px-1 bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                                />
                              </div>
                            )}
                          </td>
                          <td className="p-3 text-right font-bold text-slate-900 font-mono">
                            {item.totalPrice === 0 ? "Rp0" : formatRupiah(item.totalPrice)}
                          </td>
                          <td className="p-3 text-center">
                            <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                              item.unitPrice === 0 
                                ? 'bg-indigo-50 text-indigo-700' 
                                : 'bg-teal-50 text-teal-700'
                            }`}>
                              {item.notes}
                            </span>
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-slate-50/80 font-bold text-slate-900 border-t-2 border-slate-200">
                        <td colSpan={4} className="p-4 text-right text-sm uppercase tracking-wider">Total Estimasi Anggaran:</td>
                        <td className="p-4 text-right text-base font-black text-indigo-700 font-mono">{formatRupiah(grandTotal)}</td>
                        <td className="p-4 text-center text-[10px] text-indigo-500 italic">Sangat Hemat!</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 7. LAMPIRAN (SWOT, SOP, GANTT, SURVEY) */}
          {activeTab === 'lampiran' && (
            <div className="space-y-6 transition duration-200">
              <div className="border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2 text-indigo-600 text-sm font-bold uppercase tracking-wide">
                  <BookOpen className="w-4 h-4" />
                  Bagian VII
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">Lampiran & Analisis SWOT</h1>
              </div>

              {/* Bento Grid SWOT Analysis */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-slate-800">A. Analisis SWOT Inovasi</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SWOT_DATA.map((swot, idx) => {
                    const isEmerald = swot.color === 'emerald';
                    const isAmber = swot.color === 'amber';
                    const isBlue = swot.color === 'blue';
                    const bgClass = isEmerald ? 'bg-emerald-50/50 border-emerald-100 text-emerald-950' : 
                                    isAmber ? 'bg-amber-50/50 border-amber-100 text-amber-950' :
                                    isBlue ? 'bg-blue-50/50 border-blue-100 text-blue-950' : 'bg-rose-50/50 border-rose-100 text-rose-950';
                    const titleColor = isEmerald ? 'text-emerald-800' :
                                       isAmber ? 'text-amber-800' :
                                       isBlue ? 'text-blue-800' : 'text-rose-800';
                    const bulletColor = isEmerald ? 'text-emerald-600' :
                                        isAmber ? 'text-amber-600' :
                                        isBlue ? 'text-blue-600' : 'text-rose-600';
                    return (
                      <div key={idx} className={`p-5 rounded-2xl border ${bgClass} shadow-sm transition hover:scale-[1.01]`}>
                        <h4 className={`font-black text-sm uppercase tracking-wide mb-3 ${titleColor}`}>{swot.title}</h4>
                        <ul className="space-y-2 text-xs leading-relaxed">
                          {swot.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className={`font-bold text-sm ${bulletColor}`}>•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* SOP PENGGUNAAN */}
              <div className="space-y-3 mt-4">
                <h3 className="text-lg font-bold text-slate-800">B. Prosedur Operasional Standar (SOP)</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                    <h4 className="font-bold text-slate-800 uppercase tracking-wide mb-2.5 pb-1 border-b border-slate-100 flex items-center justify-between">
                      <span>1. SOP Peminjaman</span>
                      <span className="text-indigo-600 text-[10px]">Petugas</span>
                    </h4>
                    <ol className="list-decimal list-inside space-y-1 text-slate-600">
                      <li>Buka aplikasi SIPINTAR+</li>
                      <li>Login / Masuk Admin</li>
                      <li>Scan QR Code barang</li>
                      <li>Pilih nama Guru/Siswa</li>
                      <li>Isi catatan/tujuan pinjam</li>
                      <li>Klik konfirmasi PINJAM</li>
                    </ol>
                  </div>

                  <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                    <h4 className="font-bold text-slate-800 uppercase tracking-wide mb-2.5 pb-1 border-b border-slate-100 flex items-center justify-between">
                      <span>2. SOP Pengembalian</span>
                      <span className="text-teal-600 text-[10px]">Laboran</span>
                    </h4>
                    <ol className="list-decimal list-inside space-y-1 text-slate-600">
                      <li>Buka scanner QR Code</li>
                      <li>Pindai label barang</li>
                      <li>Pilih opsi 'Kembalikan'</li>
                      <li>Verifikasi kondisi fisik</li>
                      <li>Klik simpan perubahan</li>
                      <li>Status menjadi Tersedia</li>
                    </ol>
                  </div>

                  <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                    <h4 className="font-bold text-slate-800 uppercase tracking-wide mb-2.5 pb-1 border-b border-slate-100 flex items-center justify-between">
                      <span>3. SOP Backup Data</span>
                      <span className="text-amber-600 text-[10px]">Keamanan</span>
                    </h4>
                    <ol className="list-decimal list-inside space-y-1 text-slate-600">
                      <li>Backup setiap akhir bulan</li>
                      <li>Export basis data SQLite</li>
                      <li>Kirim ke folder lab utama</li>
                      <li>Simpan salinan di Flashdisk</li>
                      <li>Verifikasi integritas file</li>
                    </ol>
                  </div>
                </div>
              </div>

              {/* Gantt Chart Timeline */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Calendar className="w-4.5 h-4.5 text-indigo-500" />
                  C. Gantt Chart Rencana Implementasi (Tahun 2026)
                </h3>
                <div className="overflow-x-auto border border-slate-200 rounded-2xl shadow-sm">
                  <table className="w-full text-left border-collapse text-xs md:text-sm">
                    <thead>
                      <tr className="bg-slate-900 text-white font-bold uppercase text-[11px] tracking-wider">
                        <th className="p-3 w-1/2">Nama Kegiatan</th>
                        {['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'].map((month) => (
                          <th key={month} className="p-3 text-center w-16 border-l border-slate-800">{month}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {GANTT_DATA.map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50 transition">
                          <td className="p-3 font-medium text-slate-800">{item.task}</td>
                          <td className="p-3 text-center border-l border-slate-100">
                            {item.jan && <span className="inline-block w-4 h-4 rounded-full bg-indigo-600"></span>}
                          </td>
                          <td className="p-3 text-center border-l border-slate-100">
                            {item.feb && <span className="inline-block w-4 h-4 rounded-full bg-indigo-600"></span>}
                          </td>
                          <td className="p-3 text-center border-l border-slate-100">
                            {item.mar && <span className="inline-block w-4 h-4 rounded-full bg-indigo-600"></span>}
                          </td>
                          <td className="p-3 text-center border-l border-slate-100">
                            {item.apr && <span className="inline-block w-4 h-4 rounded-full bg-indigo-600"></span>}
                          </td>
                          <td className="p-3 text-center border-l border-slate-100">
                            {item.mei && <span className="inline-block w-4 h-4 rounded-full bg-indigo-600"></span>}
                          </td>
                          <td className="p-3 text-center border-l border-slate-100">
                            {item.jun && <span className="inline-block w-4 h-4 rounded-full bg-indigo-600"></span>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* INTERACTIVE SURVEY STATS & ENTRY FORM */}
              <div className="border-t border-slate-100 pt-6 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <Star className="w-4.5 h-4.5 text-amber-500" />
                    D. Angket Kepuasan Pengguna & Validasi Lapangan (Lampiran H)
                  </h3>
                  <p className="text-xs text-slate-500">Formulir interaktif ini memungkinkan Anda mensimulasikan kepuasan guru dan staf terhadap sistem SIPINTAR+.</p>
                </div>

                {/* Aggregate Scores Visual */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Kemudahan Pakai", val: getAverage('q1') },
                    { label: "Kecepatan Catat", val: getAverage('q2') },
                    { label: "Kejelasan Laporan", val: getAverage('q6') },
                    { label: "Efektivitas Kerja", val: getAverage('q7') },
                  ].map((stat, idx) => (
                    <div key={idx} className="bg-amber-50/50 border border-amber-200 p-4 rounded-2xl text-center shadow-xs">
                      <span className="text-xs font-bold text-amber-900 block uppercase tracking-wider">{stat.label}</span>
                      <div className="flex items-center justify-center gap-1.5 mt-1">
                        <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                        <span className="text-2xl font-black text-slate-900">{stat.val}</span>
                        <span className="text-xs text-slate-400 font-semibold">/5</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Survey Submission Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Submission Form */}
                  <form onSubmit={handleSurveySubmit} className="lg:col-span-5 bg-slate-50/50 border border-slate-150 p-5 rounded-2xl space-y-4">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider pb-2 border-b border-slate-200/60">SIMULASIKAN ANGKET GURU</h4>
                    
                    {isSurveySubmitted ? (
                      <div className="py-10 text-center space-y-2 bg-teal-50 border border-teal-200 rounded-xl">
                        <span className="text-2xl">✔️</span>
                        <h5 className="font-bold text-teal-900 text-sm">Terima Kasih!</h5>
                        <p className="text-xs text-teal-700">Respons angket simulasi berhasil dimasukkan ke riwayat.</p>
                      </div>
                    ) : (
                      <>
                        <div className="space-y-3">
                          <div>
                            <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Nama Guru / Responden</label>
                            <input 
                              type="text" 
                              required
                              placeholder="Contoh: Drs. Wahyudi"
                              value={newSurveyName}
                              onChange={(e) => setNewSurveyName(e.target.value)}
                              className="w-full text-xs border border-slate-300 rounded-lg py-2 px-3 bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500 font-medium text-slate-800"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Peran / Jabatan</label>
                            <select 
                              value={newSurveyRole}
                              onChange={(e: any) => setNewSurveyRole(e.target.value)}
                              className="w-full text-xs border border-slate-300 rounded-lg py-2 px-3 bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500 font-medium text-slate-800"
                            >
                              <option value="Guru">Guru Produktif / Mapel</option>
                              <option value="Staff">Tata Usaha / Staff Sekolah</option>
                              <option value="Siswa">Siswa Pengembang / Pengurus</option>
                              <option value="Lainnya">Lainnya</option>
                            </select>
                          </div>
                        </div>

                        {/* Fast Rating Clicker */}
                        <div className="space-y-2.5">
                          <label className="block text-[11px] font-bold text-slate-700 uppercase">Beri Rating Kunci (1-5 Bintang)</label>
                          <div className="space-y-1.5 text-xs text-slate-600">
                            {[
                              { key: 'q1', label: '1. Aplikasi mudah dioperasikan' },
                              { key: 'q2', label: '2. Proses pinjam-kembali menjadi cepat' },
                              { key: 'q6', label: '3. Format laporan mudah dipahami' },
                              { key: 'q7', label: '4. Aplikasi menunjang tugas harian' },
                            ].map((ratingItem) => (
                              <div key={ratingItem.key} className="flex items-center justify-between gap-2 py-0.5">
                                <span className="font-medium text-slate-700">{ratingItem.label}</span>
                                <div className="flex gap-1">
                                  {[1, 2, 3, 4, 5].map((star) => {
                                    const currentVal = (newRatings as any)[ratingItem.key];
                                    return (
                                      <button
                                        type="button"
                                        key={star}
                                        onClick={() => handleRatingChange(ratingItem.key, star)}
                                        className="p-0.5 cursor-pointer"
                                      >
                                        <Star className={`w-4 h-4 ${star <= currentVal ? 'text-amber-500 fill-amber-500' : 'text-slate-300'}`} />
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Catatan / Komentar Balikan</label>
                          <textarea 
                            rows={2}
                            placeholder="Tulis ulasan masukan mengenai program SIPINTAR+..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            className="w-full text-xs border border-slate-300 rounded-lg py-1.5 px-3 bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 font-medium"
                          />
                        </div>

                        <button 
                          type="submit"
                          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 rounded-lg text-xs tracking-wider uppercase transition cursor-pointer"
                        >
                          Kirim Simulasi Respons
                        </button>
                      </>
                    )}
                  </form>

                  {/* Responders Feed */}
                  <div className="lg:col-span-7 space-y-3.5 max-h-[460px] overflow-y-auto pr-1">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">RIWAYAT TESTIMONI VALIDASI</h4>
                    <div className="space-y-3">
                      {surveys.map((survey) => {
                        const scoreSum = survey.q1 + survey.q2 + survey.q3 + survey.q4 + survey.q5 + survey.q6 + survey.q7 + survey.q8 + survey.q9 + survey.q10;
                        const scoreAvg = parseFloat((scoreSum / 10).toFixed(1));
                        return (
                          <div key={survey.id} className="bg-white border border-slate-150 p-4 rounded-2xl shadow-xs relative">
                            <div className="flex items-center justify-between gap-2">
                              <div>
                                <h5 className="font-bold text-slate-800 text-sm">{survey.userName}</h5>
                                <span className="inline-block px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-semibold text-slate-500 mt-0.5">{survey.userRole}</span>
                              </div>
                              <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-lg text-amber-700">
                                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                                <span className="text-xs font-extrabold">{scoreAvg}</span>
                                <span className="text-[9px] text-amber-500 font-semibold">/5.0</span>
                              </div>
                            </div>
                            {survey.comment && (
                              <p className="text-xs text-slate-600 italic bg-slate-50 p-2.5 rounded-xl border border-dashed border-slate-200 mt-2.5 leading-relaxed">
                                "{survey.comment}"
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer Navigation within Proposal */}
        <div className="border-t border-slate-100 pt-6 mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 print:hidden">
          <div className="text-xs text-slate-400 font-medium">
            Proposal KOMPETISI INOVASI PENDIDIKAN BANTEN CERDAS 2026 • SMK Negeri 13 Pandeglang
          </div>
          <button 
            onClick={onGoToApp}
            className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold py-2.5 px-5 rounded-xl text-sm transition shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            Mulai Uji Coba Aplikasi SIPINTAR+
            <ArrowLeftRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
