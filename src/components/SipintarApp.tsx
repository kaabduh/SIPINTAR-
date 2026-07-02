/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  QRCodeSVG 
} from 'qrcode.react';
import { 
  LayoutDashboard, Scan, Laptop, ClipboardList, FileSpreadsheet, 
  Plus, Edit2, Trash2, CheckCircle2, AlertTriangle, HelpCircle, 
  RotateCcw, Download, Upload, Search, Calendar, User, FileText, 
  X, Camera, CameraOff, Sparkles, Filter, ShieldCheck, Printer, Check
} from 'lucide-react';
import { INITIAL_INVENTORY, INITIAL_BORROW_LOGS } from '../data/initialData';
import { InventoryItem, BorrowLog } from '../types';

export default function SipintarApp() {
  // State from LocalStorage or default
  const [inventory, setInventory] = useState<InventoryItem[]>(() => {
    const saved = localStorage.getItem('sipintar_inventory');
    return saved ? JSON.parse(saved) : INITIAL_INVENTORY;
  });

  const [borrowLogs, setBorrowLogs] = useState<BorrowLog[]>(() => {
    const saved = localStorage.getItem('sipintar_borrow_logs');
    return saved ? JSON.parse(saved) : INITIAL_BORROW_LOGS;
  });

  // Persist states
  useEffect(() => {
    localStorage.setItem('sipintar_inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('sipintar_borrow_logs', JSON.stringify(borrowLogs));
  }, [borrowLogs]);

  // UI Tabs & Views
  const [activeAdminTab, setActiveAdminTab] = useState<'dashboard' | 'inventaris' | 'riwayat' | 'laporan' | 'backup'>('dashboard');
  
  // Selection states
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Semua');
  const [statusFilter, setStatusFilter] = useState('Semua');

  // Modal / Form States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  // Inventory Form Fields
  const [formId, setFormId] = useState('');
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('Laptop');
  const [formLocation, setFormLocation] = useState('Laboratorium TJKT');
  const [formCondition, setFormCondition] = useState<'Baik' | 'Rusak Ringan' | 'Rusak Berat'>('Baik');
  const [formYear, setFormYear] = useState<number>(2026);
  const [formNotes, setFormNotes] = useState('');

  // Mobile App Simulated States
  const [mobileScreen, setMobileScreen] = useState<'home' | 'scanner' | 'form-pinjam' | 'form-kembali' | 'success'>('home');
  const [scannedItem, setScannedItem] = useState<InventoryItem | null>(null);
  const [laserActive, setLaserActive] = useState(false);
  
  // Mobile Form Fields
  const [mobileBorrowerName, setMobileBorrowerName] = useState('');
  const [mobileBorrowerRole, setMobileBorrowerRole] = useState<'Guru' | 'Siswa' | 'Staff' | 'Laboran' | 'Lainnya'>('Guru');
  const [mobileExpectedReturn, setMobileExpectedReturn] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3); // Default 3 days loan
    return d.toISOString().split('T')[0];
  });
  const [mobileNotes, setMobileNotes] = useState('');
  const [mobileReturnCondition, setMobileReturnCondition] = useState<'Baik' | 'Rusak Ringan' | 'Rusak Berat'>('Baik');

  // Camera stream for real scanner
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);

  // File Import Ref
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Notification Banner
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'info' | 'error' } | null>(null);
  const showToast = (text: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Turn on/off physical webcam for visual effect
  useEffect(() => {
    let stream: MediaStream | null = null;
    if (cameraActive && videoRef.current) {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
        .then((s) => {
          stream = s;
          if (videoRef.current) {
            videoRef.current.srcObject = s;
          }
          setCameraError(null);
        })
        .catch((err) => {
          console.error(err);
          setCameraError("Akses kamera ditolak atau tidak tersedia di iframe.");
          setCameraActive(false);
        });
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [cameraActive]);

  // Form Pre-fills
  const openEditModal = (item: InventoryItem) => {
    setSelectedItem(item);
    setFormId(item.id);
    setFormName(item.name);
    setFormCategory(item.category);
    setFormLocation(item.location);
    setFormCondition(item.condition);
    setFormYear(item.year);
    setFormNotes(item.notes || '');
    setIsEditModalOpen(true);
  };

  const handleSaveAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formId.trim() || !formName.trim()) {
      showToast("Harap isi ID Inventaris dan Nama Barang!", "error");
      return;
    }

    if (inventory.some(i => i.id.toUpperCase() === formId.toUpperCase())) {
      showToast(`ID Inventaris ${formId} sudah digunakan!`, "error");
      return;
    }

    const newItem: InventoryItem = {
      id: formId.trim().toUpperCase(),
      name: formName.trim(),
      category: formCategory,
      location: formLocation,
      condition: formCondition,
      status: 'Tersedia',
      year: formYear,
      notes: formNotes.trim()
    };

    setInventory([...inventory, newItem]);
    setIsAddModalOpen(false);
    showToast(`Barang ${newItem.name} berhasil ditambahkan!`);
    resetForm();
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !selectedItem) return;

    const updated = inventory.map(item => {
      if (item.id === selectedItem.id) {
        return {
          ...item,
          name: formName.trim(),
          category: formCategory,
          location: formLocation,
          condition: formCondition,
          year: formYear,
          notes: formNotes.trim()
        };
      }
      return item;
    });

    setInventory(updated);
    setIsEditModalOpen(false);
    showToast(`Data ${formName} berhasil diperbarui!`);
    resetForm();
  };

  const handleDeleteItem = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus barang ini dari sistem?")) {
      const updated = inventory.filter(item => item.id !== id);
      setInventory(updated);
      showToast("Barang berhasil dihapus!", "info");
      if (selectedItem?.id === id) {
        setSelectedItem(null);
      }
    }
  };

  const resetForm = () => {
    setFormId('');
    setFormName('');
    setFormCategory('Laptop');
    setFormLocation('Laboratorium TJKT');
    setFormCondition('Baik');
    setFormYear(2026);
    setFormNotes('');
    setSelectedItem(null);
  };

  // Interactive Mobile App Functions
  const handleSimulateScan = (item: InventoryItem) => {
    setLaserActive(true);
    // Animate a quick scan
    setTimeout(() => {
      setLaserActive(false);
      setScannedItem(item);
      if (item.status === 'Tersedia') {
        setMobileScreen('form-pinjam');
      } else {
        // Pre-fill return info
        const activeBorrow = borrowLogs.find(log => log.itemId === item.id && log.returnDate === null);
        if (activeBorrow) {
          setMobileBorrowerName(activeBorrow.borrowerName);
          setMobileBorrowerRole(activeBorrow.borrowerRole);
        }
        setMobileReturnCondition(item.condition);
        setMobileScreen('form-kembali');
      }
      showToast(`Berhasil memindai QR: ${item.name}`, "success");
    }, 1200);
  };

  const executeMobileBorrow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scannedItem || !mobileBorrowerName.trim()) {
      showToast("Nama Peminjam wajib diisi!", "error");
      return;
    }

    const newLog: BorrowLog = {
      id: `TRX-${Date.now().toString().slice(-4)}`,
      itemId: scannedItem.id,
      itemName: scannedItem.name,
      borrowerName: mobileBorrowerName.trim(),
      borrowerRole: mobileBorrowerRole,
      borrowDate: new Date().toISOString().split('T')[0],
      expectedReturnDate: mobileExpectedReturn,
      returnDate: null,
      notes: mobileNotes.trim() || 'Peminjaman alat kelas',
      conditionOnReturn: null
    };

    // Update DB
    const updatedInventory = inventory.map(item => {
      if (item.id === scannedItem.id) {
        return { ...item, status: 'Dipinjam' as const };
      }
      return item;
    });

    setInventory(updatedInventory);
    setBorrowLogs([newLog, ...borrowLogs]);
    setMobileScreen('success');
    showToast(`Peminjaman ${scannedItem.name} terdaftar!`);
  };

  const executeMobileReturn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scannedItem) return;

    // Find active log to close
    const updatedLogs = borrowLogs.map(log => {
      if (log.itemId === scannedItem.id && log.returnDate === null) {
        return {
          ...log,
          returnDate: new Date().toISOString().split('T')[0],
          conditionOnReturn: mobileReturnCondition
        };
      }
      return log;
    });

    // Update Item status
    const updatedInventory = inventory.map(item => {
      if (item.id === scannedItem.id) {
        return { 
          ...item, 
          status: 'Tersedia' as const,
          condition: mobileReturnCondition
        };
      }
      return item;
    });

    setInventory(updatedInventory);
    setBorrowLogs(updatedLogs);
    setMobileScreen('success');
    showToast(`Pengembalian ${scannedItem.name} terdaftar!`);
  };

  const resetMobileFlow = () => {
    setScannedItem(null);
    setMobileBorrowerName('');
    setMobileBorrowerRole('Guru');
    setMobileNotes('');
    setMobileScreen('home');
  };

  // Backup SQLite simulation (JSON Export/Import)
  const handleExportBackup = () => {
    const backupData = {
      app: "SIPINTAR+",
      timestamp: new Date().toISOString(),
      inventory,
      borrowLogs
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backupData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `sipintar_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast("Basis data SQLite berhasil diekspor ke format JSON!");
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    const files = e.target.files;
    if (!files || files.length === 0) return;

    fileReader.readAsText(files[0], "UTF-8");
    fileReader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed.app === "SIPINTAR+" && Array.isArray(parsed.inventory) && Array.isArray(parsed.borrowLogs)) {
          setInventory(parsed.inventory);
          setBorrowLogs(parsed.borrowLogs);
          showToast("Database berhasil dipulihkan (Restore Sukses)!", "success");
        } else {
          showToast("Format file backup tidak valid untuk SIPINTAR+!", "error");
        }
      } catch (err) {
        showToast("Gagal membaca file backup, periksa format berkas JSON!", "error");
      }
    };
  };

  const handleResetToDefault = () => {
    if (confirm("PENTING: Seluruh perubahan inventaris dan riwayat pinjam saat ini akan dihapus dan dikembalikan ke bawaan pabrik TJKT. Lanjutkan?")) {
      localStorage.removeItem('sipintar_inventory');
      localStorage.removeItem('sipintar_borrow_logs');
      setInventory(INITIAL_INVENTORY);
      setBorrowLogs(INITIAL_BORROW_LOGS);
      showToast("Sistem berhasil di-reset ke data bawaan!", "info");
    }
  };

  // Filtered Assets list
  const filteredInventory = inventory.filter(item => {
    const matchesKeyword = item.id.toLowerCase().includes(searchKeyword.toLowerCase()) || 
                           item.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                           item.location.toLowerCase().includes(searchKeyword.toLowerCase());
    const matchesCategory = categoryFilter === 'Semua' || item.category === categoryFilter;
    const matchesStatus = statusFilter === 'Semua' || item.status === statusFilter;
    return matchesKeyword && matchesCategory && matchesStatus;
  });

  // Basic KPI calculations
  const totalAssets = inventory.length;
  const borrowedCount = inventory.filter(i => i.status === 'Dipinjam').length;
  const availableCount = totalAssets - borrowedCount;
  const brokenCount = inventory.filter(i => i.condition !== 'Baik').length;

  // Render Charts (Simple pure SVG for transaction count over months)
  // Let's draw a beautiful monthly bar chart
  const categoriesList = Array.from(new Set(inventory.map(i => i.category)));

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 p-4 md:p-6 bg-slate-900 min-h-screen text-slate-100 font-sans">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl shadow-2xl border transition duration-300 animate-bounce ${
          toastMessage.type === 'success' ? 'bg-teal-950 border-teal-500 text-teal-300' :
          toastMessage.type === 'error' ? 'bg-rose-950 border-rose-500 text-rose-300' : 'bg-indigo-950 border-indigo-500 text-indigo-300'
        }`}>
          {toastMessage.type === 'success' && <CheckCircle2 className="w-5 h-5 text-teal-400" />}
          {toastMessage.type === 'error' && <AlertTriangle className="w-5 h-5 text-rose-400" />}
          {toastMessage.type === 'info' && <Sparkles className="w-5 h-5 text-indigo-400" />}
          <span className="text-xs font-semibold">{toastMessage.text}</span>
        </div>
      )}

      {/* LEFT AREA: Admin Desktop Computer Platform (8 cols) */}
      <div className="xl:col-span-8 bg-slate-950/40 rounded-3xl border border-slate-800 p-5 md:p-6 flex flex-col justify-between shadow-2xl print:col-span-12 print:border-none print:shadow-none print:p-0">
        
        <div>
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-5 print:hidden">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-500/20">PC Terminal Aktif (Offline)</span>
              </div>
              <h1 id="main-title" className="text-2xl font-black text-white tracking-tight mt-1">SIPINTAR+ Admin Dashboard</h1>
              <p className="text-xs text-slate-400 mt-0.5">Sistem Tata Kelola Inventaris Terintegrasi QR Code • SMKN 13 Pandeglang</p>
            </div>
            
            {/* Nav Tabs */}
            <div className="flex flex-wrap gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
              {[
                { id: 'dashboard', label: 'Dasbor', icon: LayoutDashboard },
                { id: 'inventaris', label: 'Aset', icon: Laptop },
                { id: 'riwayat', label: 'Log Transaksi', icon: ClipboardList },
                { id: 'laporan', label: 'Laporan', icon: FileSpreadsheet },
                { id: 'backup', label: 'Utilitas', icon: RotateCcw },
              ].map((tab) => {
                const TabIcon = tab.icon;
                const isSelected = activeAdminTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveAdminTab(tab.id as any)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition duration-150 cursor-pointer ${
                      isSelected 
                        ? 'bg-slate-800 text-teal-400 shadow-sm border border-slate-700' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                    }`}
                  >
                    <TabIcon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* TAB CONTENT: 1. DASHBOARD OVERVIEW */}
          {activeAdminTab === 'dashboard' && (
            <div className="space-y-6 transition">
              
              {/* Quick KPIs Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "Total Inventaris", val: totalAssets, color: "border-slate-800 text-white bg-slate-900/40" },
                  { label: "Barang Tersedia", val: availableCount, color: "border-teal-900/60 text-teal-400 bg-teal-950/20" },
                  { label: "Sedang Dipinjam", val: borrowedCount, color: "border-indigo-900/60 text-indigo-400 bg-indigo-950/20" },
                  { label: "Rusak / Perbaikan", val: brokenCount, color: "border-amber-950 text-amber-500 bg-amber-950/20" },
                ].map((kpi, i) => (
                  <div key={i} className={`p-4 rounded-2xl border text-center ${kpi.color}`}>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">{kpi.label}</span>
                    <span className="text-3xl font-black block mt-1">{kpi.val}</span>
                  </div>
                ))}
              </div>

              {/* Middle Section: Trends & Mini Alert */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                
                {/* Simulated Chart Container */}
                <div className="md:col-span-7 bg-slate-900/30 border border-slate-800 rounded-2xl p-4">
                  <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4 flex items-center justify-between">
                    <span>Statistik Frekuensi Peminjaman Alutsista</span>
                    <span className="text-[10px] text-teal-400">TJKT Lab Teraktif</span>
                  </h3>
                  
                  {/* SVG Custom Visual Chart representing items in category */}
                  <div className="h-44 flex items-end justify-between gap-3 pt-4 px-2">
                    {categoriesList.map((cat) => {
                      const count = inventory.filter(i => i.category === cat).length;
                      const max = Math.max(...categoriesList.map(c => inventory.filter(i => i.category === c).length), 1);
                      const heightPct = Math.max(15, (count / max) * 100);
                      return (
                        <div key={cat} className="flex-1 flex flex-col items-center gap-2 group">
                          <div className="w-full bg-slate-800 rounded-lg relative overflow-hidden h-32 flex items-end">
                            <div 
                              style={{ height: `${heightPct}%` }}
                              className="w-full bg-gradient-to-t from-teal-500 to-indigo-500 group-hover:from-teal-400 group-hover:to-indigo-400 rounded-b-lg transition-all duration-500"
                            ></div>
                            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-mono font-bold text-white bg-slate-950 px-1 rounded-sm shadow border border-slate-800">{count}</span>
                          </div>
                          <span className="text-[9px] font-bold text-slate-400 group-hover:text-teal-400 truncate w-full text-center tracking-wider">{cat}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Overdue Items Alert Panel */}
                <div className="md:col-span-5 bg-indigo-950/15 border border-indigo-900/30 rounded-2xl p-4 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-indigo-400 animate-pulse" />
                      Peringatan Batas Waktu Pinjam
                    </h3>
                    <p className="text-[11px] text-slate-400 mb-3">Berikut adalah peminjaman aktif yang mendekati atau melewati tanggal pengembalian wajib:</p>
                    
                    <div className="space-y-2 max-h-24 overflow-y-auto pr-1">
                      {borrowLogs.filter(log => log.returnDate === null).map((log) => {
                        const isOverdue = new Date(log.expectedReturnDate) < new Date('2026-07-02');
                        return (
                          <div key={log.id} className={`flex items-center justify-between p-2 rounded-lg text-[11px] ${
                            isOverdue ? 'bg-indigo-950/50 border border-indigo-800 text-indigo-300' : 'bg-slate-900 border border-slate-800 text-slate-300'
                          }`}>
                            <div className="truncate pr-2">
                              <span className="font-bold">{log.borrowerName}</span>
                              <span className="block text-[9px] text-slate-400 truncate">{log.itemName}</span>
                            </div>
                            <span className={`font-mono px-1.5 py-0.5 rounded shrink-0 font-bold ${isOverdue ? 'bg-indigo-900 text-white' : 'bg-slate-800 text-slate-400'}`}>
                              {log.expectedReturnDate}
                            </span>
                          </div>
                        );
                      })}
                      {borrowLogs.filter(log => log.returnDate === null).length === 0 && (
                        <div className="text-center py-4 text-xs text-slate-500 italic">Tidak ada peminjaman aktif saat ini. Semua barang di rak!</div>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-slate-800/80 pt-3 mt-3 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 font-medium">Batas default: 3 Hari</span>
                    <button 
                      onClick={() => setActiveAdminTab('riwayat')}
                      className="text-teal-400 hover:text-teal-300 font-bold uppercase hover:underline cursor-pointer"
                    >
                      Selidiki Semua →
                    </button>
                  </div>
                </div>

              </div>

              {/* Recent History Table */}
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-4">
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Transaksi Pinjam-Kembali Terkini</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-500 font-semibold uppercase text-[10px] tracking-wider">
                        <th className="py-2.5">ID TRX</th>
                        <th className="py-2.5">Nama Barang</th>
                        <th className="py-2.5">Peminjam</th>
                        <th className="py-2.5">Tgl Pinjam</th>
                        <th className="py-2.5">Tgl Kembali</th>
                        <th className="py-2.5 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900 text-slate-300">
                      {borrowLogs.slice(0, 4).map((log) => (
                        <tr key={log.id} className="hover:bg-slate-900/20 transition">
                          <td className="py-2.5 font-mono text-[11px] font-bold text-teal-400">{log.id}</td>
                          <td className="py-2.5 font-bold text-white">{log.itemName}</td>
                          <td className="py-2.5">
                            <div>{log.borrowerName}</div>
                            <span className="text-[9px] text-slate-500 uppercase">{log.borrowerRole}</span>
                          </td>
                          <td className="py-2.5 text-slate-400 font-mono">{log.borrowDate}</td>
                          <td className="py-2.5 text-slate-400 font-mono">{log.returnDate || <span className="text-indigo-400">Berjalan</span>}</td>
                          <td className="py-2.5 text-center">
                            <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold ${
                              log.returnDate 
                                ? 'bg-teal-950 text-teal-400 border border-teal-500/10' 
                                : 'bg-indigo-950 text-indigo-400 border border-indigo-500/10'
                            }`}>
                              {log.returnDate ? 'Kembali' : 'Dipinjam'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* TAB CONTENT: 2. INVENTORY DATABASE */}
          {activeAdminTab === 'inventaris' && (
            <div className="space-y-4 transition">
              
              {/* Filter controls */}
              <div className="flex flex-col md:flex-row gap-3 items-center justify-between bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Cari ID, Nama, atau Lokasi..."
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    className="w-full text-xs pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 text-slate-300"
                  />
                </div>

                <div className="flex flex-wrap gap-2 w-full md:w-auto">
                  <select 
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="text-xs bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-teal-500 text-slate-300"
                  >
                    <option value="Semua">Semua Kategori</option>
                    <option value="Laptop">Laptop</option>
                    <option value="Perangkat Jaringan">Perangkat Jaringan</option>
                    <option value="Kamera">Kamera</option>
                    <option value="Proyektor">Proyektor</option>
                    <option value="Perkakas">Perkakas</option>
                    <option value="Printer">Printer</option>
                  </select>

                  <select 
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="text-xs bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-teal-500 text-slate-300"
                  >
                    <option value="Semua">Semua Status</option>
                    <option value="Tersedia">Tersedia di Rak</option>
                    <option value="Dipinjam">Dipinjam</option>
                  </select>

                  <button 
                    onClick={() => { resetForm(); setIsAddModalOpen(true); }}
                    className="ml-auto md:ml-0 bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 shadow transition cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Tambah Alat
                  </button>
                </div>
              </div>

              {/* Main Inventories List grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[460px] overflow-y-auto pr-1">
                {filteredInventory.map((item) => (
                  <div 
                    key={item.id} 
                    onClick={() => setSelectedItem(item)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      selectedItem?.id === item.id 
                        ? 'border-teal-500 bg-slate-900/60' 
                        : 'border-slate-800 bg-slate-950/20 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <span className="font-mono text-[10px] font-bold text-slate-500 block">{item.id}</span>
                        <h4 className="font-bold text-white text-sm mt-0.5 line-clamp-1">{item.name}</h4>
                        <div className="flex flex-wrap gap-1.5 mt-2 text-[10px] font-semibold">
                          <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">{item.category}</span>
                          <span className={`px-2 py-0.5 rounded-full ${
                            item.status === 'Tersedia' ? 'bg-teal-950 text-teal-400' : 'bg-indigo-950 text-indigo-400'
                          }`}>{item.status}</span>
                          <span className={`px-2 py-0.5 rounded-full ${
                            item.condition === 'Baik' ? 'bg-slate-800 text-slate-400' : 'bg-amber-950 text-amber-500'
                          }`}>Kondisi: {item.condition}</span>
                        </div>
                      </div>

                      {/* Micro QR indicator */}
                      <div className="bg-white p-1 rounded-lg shrink-0 shadow-inner">
                        <QRCodeSVG value={item.id} size={38} level="M" />
                      </div>
                    </div>

                    <p className="text-[10px] text-slate-500 mt-2.5 line-clamp-1 italic">{item.notes || 'Tidak ada catatan tambahan.'}</p>

                    {/* Controls */}
                    <div className="flex justify-end gap-1.5 border-t border-slate-900/60 pt-2.5 mt-2.5">
                      <button 
                        onClick={(e) => { e.stopPropagation(); openEditModal(item); }}
                        className="text-[10px] bg-slate-900 hover:bg-slate-800 text-slate-300 px-2 py-1 rounded-md border border-slate-800 font-bold transition cursor-pointer"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleDeleteItem(item.id); }}
                        className="text-[10px] bg-rose-950 hover:bg-rose-900 text-rose-300 px-2 py-1 rounded-md border border-rose-900/10 font-bold transition cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
                
                {filteredInventory.length === 0 && (
                  <div className="col-span-2 text-center py-12 text-xs text-slate-500 italic">Tidak menemukan barang dengan filter pencarian tersebut.</div>
                )}
              </div>

              {/* Bottom Drawer: Item Details & Printable Card */}
              {selectedItem && (
                <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl flex flex-col md:flex-row justify-between gap-5 items-center">
                  <div className="space-y-2 text-xs text-left w-full md:w-3/4">
                    <div className="flex items-center gap-2">
                      <span className="text-teal-400 font-mono font-bold">{selectedItem.id}</span>
                      <span className="text-slate-500">•</span>
                      <span className="text-slate-400 font-medium">Pengadaan {selectedItem.year}</span>
                    </div>
                    <h3 className="text-base font-black text-white">{selectedItem.name}</h3>
                    <p className="text-slate-400 text-xs">{selectedItem.notes || 'Tidak ada deskripsi detail tambahan.'}</p>
                    <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] text-slate-500">
                      <div>🏢 <strong>Lokasi:</strong> {selectedItem.location}</div>
                      <div>🏷️ <strong>Kategori:</strong> {selectedItem.category}</div>
                    </div>
                  </div>

                  {/* High Quality Generate QR Display */}
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center flex flex-col items-center gap-2 shrink-0 w-44">
                    <div className="bg-white p-2 rounded-xl shadow-lg inline-block">
                      <QRCodeSVG value={selectedItem.id} size={100} level="H" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono text-slate-500 mt-1 uppercase">Cetak QR Label</span>
                      <button 
                        onClick={() => window.print()}
                        className="text-[10px] bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 border border-teal-500/30 px-2.5 py-1 rounded-lg mt-1 font-bold transition cursor-pointer"
                      >
                        Print Label
                      </button>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB CONTENT: 3. HISTORY LOGS */}
          {activeAdminTab === 'riwayat' && (
            <div className="space-y-4 transition">
              <div className="bg-slate-900/40 p-3.5 rounded-xl border border-slate-800 flex justify-between items-center gap-3">
                <p className="text-xs text-slate-400">Total riwayat mutasi: <strong>{borrowLogs.length} transaksi</strong></p>
                <div className="text-xs text-slate-500">Mencakup peminjaman guru, staff, dan siswa laboratorium TJKT.</div>
              </div>

              <div className="overflow-x-auto border border-slate-800 rounded-2xl bg-slate-950/20 max-h-[420px] overflow-y-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-900 text-slate-400 font-bold uppercase text-[10px] tracking-wider border-b border-slate-800">
                      <th className="p-3">ID TRX</th>
                      <th className="p-3">Alat Inventaris</th>
                      <th className="p-3">Peminjam</th>
                      <th className="p-3">Waktu Pinjam</th>
                      <th className="p-3">Waktu Kembali</th>
                      <th className="p-3">Catatan</th>
                      <th className="p-3 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900 text-slate-300">
                    {borrowLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-900/10 transition">
                        <td className="p-3 font-mono text-teal-400 font-bold">{log.id}</td>
                        <td className="p-3">
                          <div className="font-bold text-white">{log.itemName}</div>
                          <span className="text-[10px] text-slate-500 font-mono">{log.itemId}</span>
                        </td>
                        <td className="p-3">
                          <div className="font-semibold text-slate-200">{log.borrowerName}</div>
                          <span className="text-[9px] bg-slate-900 px-1 rounded text-slate-400 uppercase tracking-wide">{log.borrowerRole}</span>
                        </td>
                        <td className="p-3 font-mono text-slate-400">
                          {log.borrowDate}
                          <span className="block text-[9px] text-slate-500">Target: {log.expectedReturnDate}</span>
                        </td>
                        <td className="p-3 font-mono text-slate-400">
                          {log.returnDate ? (
                            <div>
                              <span>{log.returnDate}</span>
                              <span className="block text-[9px] text-teal-500">Kondisi: {log.conditionOnReturn}</span>
                            </div>
                          ) : (
                            <span className="text-indigo-400 font-bold animate-pulse">Sedang Pinjam</span>
                          )}
                        </td>
                        <td className="p-3 text-slate-400 max-w-[150px] truncate" title={log.notes}>{log.notes}</td>
                        <td className="p-3 text-center">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase ${
                            log.returnDate 
                              ? 'bg-teal-950 text-teal-400' 
                              : 'bg-indigo-950 text-indigo-400'
                          }`}>
                            {log.returnDate ? 'KEMBALI' : 'AKTIF'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB CONTENT: 4. PDF REPORT GENERATOR */}
          {activeAdminTab === 'laporan' && (
            <div className="space-y-4 transition">
              <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">Eksportir Laporan Resmi Sarpras</h3>
                  <p className="text-[11px] text-slate-400">Mencetak format laporan peminjaman bulanan untuk arsip Dinas atau Kepala Sekolah.</p>
                </div>
                <button 
                  onClick={() => window.print()}
                  className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs py-2 px-4 rounded-xl flex items-center gap-1.5 shadow transition cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  Cetak Dokumen Laporan
                </button>
              </div>

              {/* Printable Area Layout Preview */}
              <div className="bg-white text-slate-900 p-6 rounded-2xl border border-slate-300 shadow-sm max-h-[380px] overflow-y-auto">
                <div className="text-center border-b border-slate-800 pb-4 mb-4">
                  <h2 className="text-base font-bold uppercase tracking-tight">Laporan Mutasi Barang Inventaris Laboratorium TJKT</h2>
                  <p className="text-[10px] text-slate-500 uppercase font-semibold">SMK Negeri 13 Pandeglang • Tanggal: {new Date().toISOString().split('T')[0]}</p>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs mb-4">
                  <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                    <span className="block font-bold text-slate-500 text-[9px] uppercase">Aset Terdaftar</span>
                    <span className="text-lg font-black text-slate-900">{totalAssets}</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                    <span className="block font-bold text-slate-500 text-[9px] uppercase">Peminjaman Berjalan</span>
                    <span className="text-lg font-black text-slate-900">{borrowedCount}</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                    <span className="block font-bold text-slate-500 text-[9px] uppercase">Rasio Ketersediaan</span>
                    <span className="text-lg font-black text-slate-900">{Math.round((availableCount/totalAssets)*100)}%</span>
                  </div>
                </div>

                <table className="w-full text-left border-collapse text-[10px] border border-slate-300">
                  <thead>
                    <tr className="bg-slate-100 text-slate-800 font-bold uppercase border-b border-slate-300">
                      <th className="p-2 border border-slate-300">No</th>
                      <th className="p-2 border border-slate-300">Nama Barang</th>
                      <th className="p-2 border border-slate-300">Tgl Pinjam</th>
                      <th className="p-2 border border-slate-300">Peminjam</th>
                      <th className="p-2 border border-slate-300">Peran</th>
                      <th className="p-2 border border-slate-300">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {borrowLogs.map((log, i) => (
                      <tr key={log.id} className="border-b border-slate-200">
                        <td className="p-2 border border-slate-300 text-center font-semibold text-slate-500">{i + 1}</td>
                        <td className="p-2 border border-slate-300 font-bold">{log.itemName}</td>
                        <td className="p-2 border border-slate-300 font-mono">{log.borrowDate}</td>
                        <td className="p-2 border border-slate-300 font-medium">{log.borrowerName}</td>
                        <td className="p-2 border border-slate-300 uppercase font-semibold text-slate-500">{log.borrowerRole}</td>
                        <td className="p-2 border border-slate-300">
                          <span className="font-bold">{log.returnDate ? 'Dikembalikan' : 'Sedang Dipinjam'}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Signature Block */}
                <div className="grid grid-cols-2 gap-4 text-[10px] text-center mt-6">
                  <div></div>
                  <div className="space-y-12">
                    <p>Mengetahui,<br /><strong>Kepala Program Keahlian TJKT</strong></p>
                    <p className="underline font-bold">SMK Negeri 13 Pandeglang</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB CONTENT: 5. LOCAL BACKUP UTILITY */}
          {activeAdminTab === 'backup' && (
            <div className="space-y-5 transition">
              <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800 space-y-4">
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider pb-2 border-b border-slate-800">Manajemen Database SQLite Lokal (SOP Backup)</h3>
                
                <p className="text-xs text-slate-400 leading-relaxed">
                  Berdasarkan <strong>SOP Keberlanjutan SIPINTAR+</strong>, data disimpan secara offline pada browser lokal Anda. Supaya terhindar dari kehilangan data jika browser dibersihkan, lakukan pencadangan bulanan berikut:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
                    <h4 className="text-xs font-bold text-teal-400 uppercase">Ekspor Data (Pencadangan)</h4>
                    <p className="text-[11px] text-slate-400">Unduh seluruh tabel inventaris, transaksi, dan riwayat dalam berkas terenkripsi JSON.</p>
                    <button 
                      onClick={handleExportBackup}
                      className="w-full bg-slate-800 hover:bg-slate-700 text-teal-400 border border-teal-500/10 hover:border-teal-500/30 text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download Backup File
                    </button>
                  </div>

                  <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
                    <h4 className="text-xs font-bold text-indigo-400 uppercase">Impor Data (Pemulihan)</h4>
                    <p className="text-[11px] text-slate-400">Pulihkan kondisi inventaris dan transaksi dari berkas backup JSON yang disimpan sebelumnya.</p>
                    
                    <input 
                      type="file" 
                      ref={fileInputRef}
                      onChange={handleImportBackup}
                      accept=".json"
                      className="hidden"
                    />
                    
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full bg-slate-800 hover:bg-slate-700 text-indigo-400 border border-indigo-500/10 hover:border-indigo-500/30 text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Restore Backup File
                    </button>
                  </div>
                </div>
              </div>

              {/* Reset Control Danger Zone */}
              <div className="border border-red-950 bg-red-950/10 p-4 rounded-xl flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold text-red-400 uppercase">Zona Bahaya (Factory Reset)</h4>
                  <p className="text-[11px] text-slate-400">Kembalikan seluruh database ke setelan awal pabrik TJKT.</p>
                </div>
                <button 
                  onClick={handleResetToDefault}
                  className="bg-red-900 hover:bg-red-800 text-white font-bold text-xs py-2 px-4 rounded-lg transition shrink-0 cursor-pointer"
                >
                  Reset Pabrik
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Outer Footer */}
        <div className="border-t border-slate-900/80 pt-4 mt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-slate-500 font-medium">
          <span>SIPINTAR+ PC Administrasi Terintegrasi SQLite v1.0</span>
          <span>SMK Negeri 13 Pandeglang • Provinsi Banten 2026</span>
        </div>

      </div>

      {/* RIGHT AREA: Android Mobile Phone Simulator Frame (4 cols) */}
      <div className="xl:col-span-4 flex justify-center items-center">
        
        {/* Smartphone Wrapper */}
        <div className="w-full max-w-[340px] h-[640px] bg-slate-950 rounded-[40px] p-3.5 border-4 border-slate-800 shadow-2xl relative flex flex-col justify-between overflow-hidden">
          
          {/* Speaker ear piece, notch */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-4.5 bg-slate-950 rounded-full flex items-center justify-center gap-1.5 z-40">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-800"></span>
            <span className="w-10 h-1 bg-slate-800 rounded-full"></span>
          </div>

          {/* Phone Screen Container */}
          <div className="w-full h-full bg-slate-900 rounded-[30px] overflow-hidden flex flex-col justify-between relative pt-5 pb-3">
            
            {/* Phone Screen Status Bar */}
            <div className="flex items-center justify-between px-5 py-1 text-[10px] text-slate-400 font-bold z-30">
              <span>08:45</span>
              <div className="flex items-center gap-1 bg-teal-950 px-1.5 py-0.5 rounded border border-teal-500/20 text-[8px] text-teal-400 font-bold shrink-0">
                📶 OFFLINE MODE
              </div>
            </div>

            {/* SCREEN VIEW: 1. MOBILE HOME */}
            {mobileScreen === 'home' && (
              <div className="flex-1 flex flex-col justify-between p-4 z-20 overflow-y-auto">
                <div className="space-y-4">
                  
                  {/* Small Brand Header */}
                  <div className="text-center">
                    <span className="text-3xl">📦</span>
                    <h2 className="text-base font-black text-white mt-1">SIPINTAR+ Mobile</h2>
                    <p className="text-[10px] text-slate-400">SMK Negeri 13 Pandeglang</p>
                  </div>

                  {/* Quick stats cards inside phone */}
                  <div className="grid grid-cols-2 gap-2 text-center">
                    <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800">
                      <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider block">Tersedia</span>
                      <span className="text-xl font-black text-teal-400 block mt-0.5">{availableCount}</span>
                    </div>
                    <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800">
                      <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider block">Dipinjam</span>
                      <span className="text-xl font-black text-indigo-400 block mt-0.5">{borrowedCount}</span>
                    </div>
                  </div>

                  {/* Simulator Instructions */}
                  <div className="bg-indigo-950/20 p-3 rounded-2xl border border-indigo-900/30 text-[10px] text-slate-400 leading-relaxed text-center space-y-1">
                    <p className="font-bold text-indigo-300">💡 SIMULATOR SCAN QR</p>
                    <p>Klik tombol di bawah untuk membuka kamera pemindai, lalu gunakan tombol simulasi instan.</p>
                  </div>

                </div>

                {/* Scan Button Action */}
                <button 
                  onClick={() => setMobileScreen('scanner')}
                  className="w-full bg-teal-500 hover:bg-teal-400 active:bg-teal-600 text-slate-950 font-black py-3 rounded-2xl text-xs tracking-wider uppercase transition shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Scan className="w-4 h-4" />
                  Pindai QR Code
                </button>
              </div>
            )}

            {/* SCREEN VIEW: 2. MOBILE SCANNER */}
            {mobileScreen === 'scanner' && (
              <div className="flex-1 flex flex-col justify-between p-4 z-20 relative">
                
                {/* Viewfinder Header */}
                <div className="flex justify-between items-center bg-slate-950/80 px-3 py-2 rounded-xl z-20">
                  <span className="text-[10px] font-bold text-white uppercase tracking-wider">Arahkan Kamera ke QR</span>
                  <button onClick={resetMobileFlow} className="p-0.5 text-slate-400 hover:text-white cursor-pointer">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Visual Viewfinder Camera Feed */}
                <div className="absolute inset-0 m-4 bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 flex flex-col items-center justify-center">
                  
                  {cameraActive ? (
                    <video 
                      ref={videoRef} 
                      autoPlay 
                      playsInline 
                      className="absolute inset-0 w-full h-full object-cover opacity-80"
                    />
                  ) : (
                    <div className="text-center p-4 space-y-2 text-slate-500 z-10">
                      <CameraOff className="w-8 h-8 mx-auto text-slate-600 animate-pulse" />
                      <p className="text-[9px] leading-relaxed">Aktivitas kamera fisik non-aktif atau diblokir iframe.</p>
                      <button 
                        onClick={() => setCameraActive(true)}
                        className="text-[9px] bg-slate-800 hover:bg-slate-700 text-teal-400 border border-slate-700 px-2 py-1 rounded-md transition cursor-pointer"
                      >
                        Aktifkan Kamera Fisik
                      </button>
                    </div>
                  )}

                  {/* Laser effect overlay */}
                  <div className={`absolute left-0 right-0 h-0.5 bg-teal-400 shadow-lg shadow-teal-500/50 z-20 ${
                    laserActive ? 'animate-bounce top-1/2' : 'top-1/4'
                  }`}></div>

                  {/* Scanned target borders */}
                  <div className="border-2 border-dashed border-teal-500 w-36 h-36 rounded-2xl animate-pulse relative z-10 flex items-center justify-center">
                    <span className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-teal-400"></span>
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 border-teal-400"></span>
                    <span className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 border-teal-400"></span>
                    <span className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-teal-400"></span>
                    <span className="text-[8px] font-bold text-teal-500 uppercase tracking-widest bg-slate-950/80 px-2 py-0.5 rounded">QR Target</span>
                  </div>

                  {/* Camera Error Info */}
                  {cameraError && (
                    <div className="absolute bottom-12 left-2 right-2 bg-rose-950/90 border border-rose-800 p-2 rounded-lg text-center text-[8px] text-rose-300 z-20">
                      {cameraError}
                    </div>
                  )}
                </div>

                {/* Simulate Scans Clickable Assets Trigger (Scrollable in phone) */}
                <div className="z-20 bg-slate-950/95 border border-slate-800 rounded-2xl p-2.5 max-h-[160px] overflow-y-auto mt-auto space-y-2">
                  <span className="block text-[8px] font-bold text-slate-500 uppercase tracking-widest text-center">👇 PILIH ALAT UNTUK DISIMULASIKAN</span>
                  <div className="grid grid-cols-1 gap-1">
                    {inventory.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => handleSimulateScan(item)}
                        className={`text-[9px] font-semibold p-1.5 rounded-lg border text-left flex justify-between items-center transition cursor-pointer ${
                          item.status === 'Tersedia' 
                            ? 'bg-teal-950/30 border-teal-900 text-teal-300 hover:bg-teal-950/50' 
                            : 'bg-indigo-950/30 border-indigo-900 text-indigo-300 hover:bg-indigo-950/50'
                        }`}
                      >
                        <span className="truncate">{item.name}</span>
                        <span className="shrink-0 font-mono text-[8px] bg-slate-900 px-1 rounded text-slate-400 uppercase">
                          {item.status}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* SCREEN VIEW: 3. MOBILE FORM BORROW */}
            {mobileScreen === 'form-pinjam' && scannedItem && (
              <form onSubmit={executeMobileBorrow} className="flex-1 flex flex-col justify-between p-4 z-20 overflow-y-auto">
                <div className="space-y-3">
                  
                  {/* Item card scanned */}
                  <div className="bg-slate-950 p-3 rounded-2xl border border-teal-900">
                    <span className="text-[8px] font-mono font-bold text-teal-400 bg-teal-950 border border-teal-500/20 px-2 py-0.5 rounded-full">{scannedItem.id}</span>
                    <h3 className="font-bold text-white text-xs mt-1.5">{scannedItem.name}</h3>
                    <p className="text-[9px] text-slate-400 mt-0.5">Kondisi fisik: <strong className="text-teal-400">{scannedItem.condition}</strong></p>
                  </div>

                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Formulir Peminjaman</h4>

                  <div className="space-y-2 text-xs">
                    <div>
                      <label className="block text-[8px] font-bold text-slate-500 uppercase mb-0.5">Nama Guru / Peminjam</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Ketik nama lengkap..."
                        value={mobileBorrowerName}
                        onChange={(e) => setMobileBorrowerName(e.target.value)}
                        className="w-full text-xs border border-slate-800 bg-slate-950 text-white rounded-xl py-1.5 px-3 focus:outline-none focus:ring-1 focus:ring-teal-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[8px] font-bold text-slate-500 uppercase mb-0.5">Jabatan / Peran</label>
                      <select 
                        value={mobileBorrowerRole}
                        onChange={(e: any) => setMobileBorrowerRole(e.target.value)}
                        className="w-full text-xs border border-slate-800 bg-slate-950 text-white rounded-xl py-1.5 px-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                      >
                        <option value="Guru">Guru Produktif / Mapel</option>
                        <option value="Siswa">Siswa Kelas Praktik</option>
                        <option value="Staff">Tata Usaha / Staff Sekolah</option>
                        <option value="Laboran">Laboran TJKT</option>
                        <option value="Lainnya">Lainnya</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[8px] font-bold text-slate-500 uppercase mb-0.5">Batas Pengembalian</label>
                      <input 
                        type="date" 
                        required
                        value={mobileExpectedReturn}
                        onChange={(e) => setMobileExpectedReturn(e.target.value)}
                        className="w-full text-xs border border-slate-800 bg-slate-950 text-white rounded-xl py-1.5 px-3 focus:outline-none focus:ring-1 focus:ring-teal-500 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[8px] font-bold text-slate-500 uppercase mb-0.5">Keperluan / Keterangan</label>
                      <textarea 
                        rows={2}
                        placeholder="Contoh: Praktik perakitan switch lab..."
                        value={mobileNotes}
                        onChange={(e) => setMobileNotes(e.target.value)}
                        className="w-full text-xs border border-slate-800 bg-slate-950 text-white rounded-xl py-1 px-3 focus:outline-none focus:ring-1 focus:ring-teal-500"
                      />
                    </div>
                  </div>

                </div>

                <div className="flex gap-2 mt-4 shrink-0">
                  <button 
                    type="button"
                    onClick={resetMobileFlow}
                    className="flex-1 bg-slate-800 hover:bg-slate-750 text-slate-300 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer"
                  >
                    Batal
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-teal-500 hover:bg-teal-400 text-slate-950 py-2.5 rounded-xl text-xs font-black tracking-wide uppercase transition cursor-pointer"
                  >
                    Setujui Pinjam
                  </button>
                </div>
              </form>
            )}

            {/* SCREEN VIEW: 4. MOBILE FORM RETURN */}
            {mobileScreen === 'form-kembali' && scannedItem && (
              <form onSubmit={executeMobileReturn} className="flex-1 flex flex-col justify-between p-4 z-20 overflow-y-auto">
                <div className="space-y-3">
                  
                  {/* Item card scanned */}
                  <div className="bg-slate-950 p-3 rounded-2xl border border-indigo-900">
                    <span className="text-[8px] font-mono font-bold text-indigo-400 bg-indigo-950 border border-indigo-500/20 px-2 py-0.5 rounded-full">{scannedItem.id}</span>
                    <h3 className="font-bold text-white text-xs mt-1.5">{scannedItem.name}</h3>
                    <p className="text-[9px] text-slate-400 mt-0.5">Status: <strong className="text-indigo-400">Sedang Dipinjam</strong></p>
                  </div>

                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Formulir Pengembalian</h4>

                  <div className="space-y-3 text-xs">
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px]">
                      <span className="text-slate-500 block uppercase text-[8px]">Aktif Dipinjam Oleh:</span>
                      <strong className="text-white block mt-0.5">{mobileBorrowerName || "Peminjam Terdaftar"}</strong>
                      <span className="text-[9px] text-slate-400 uppercase block mt-0.5">{mobileBorrowerRole}</span>
                    </div>

                    <div>
                      <label className="block text-[8px] font-bold text-slate-500 uppercase mb-1">Kondisi Fisik Saat Kembali</label>
                      <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
                        {[
                          { id: 'Baik', emoji: '🟢' },
                          { id: 'Rusak Ringan', emoji: '🟡' },
                          { id: 'Rusak Berat', emoji: '🔴' },
                        ].map((cond) => (
                          <button
                            type="button"
                            key={cond.id}
                            onClick={() => setMobileReturnCondition(cond.id as any)}
                            className={`p-2 rounded-xl border font-bold flex flex-col items-center gap-1 transition cursor-pointer ${
                              mobileReturnCondition === cond.id 
                                ? 'bg-indigo-950 border-indigo-500 text-indigo-400' 
                                : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                            }`}
                          >
                            <span>{cond.emoji}</span>
                            <span>{cond.id}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>

                <div className="flex gap-2 mt-4 shrink-0">
                  <button 
                    type="button"
                    onClick={resetMobileFlow}
                    className="flex-1 bg-slate-800 hover:bg-slate-750 text-slate-300 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer"
                  >
                    Batal
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-indigo-500 hover:bg-indigo-400 text-white py-2.5 rounded-xl text-xs font-black tracking-wide uppercase transition cursor-pointer"
                  >
                    Selesai Kembali
                  </button>
                </div>
              </form>
            )}

            {/* SCREEN VIEW: 5. MOBILE SUCCESS SCREEN */}
            {mobileScreen === 'success' && (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center z-20 space-y-4">
                <div className="w-16 h-16 bg-teal-950 rounded-full border border-teal-500/20 flex items-center justify-center text-3xl animate-pulse">
                  🎉
                </div>
                <div>
                  <h3 className="text-base font-black text-white">Transaksi Berhasil!</h3>
                  <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">Status basis data SQLite ter-update secara realtime ke terminal PC Utama.</p>
                </div>
                <button 
                  onClick={resetMobileFlow}
                  className="bg-slate-800 hover:bg-slate-750 text-teal-400 border border-slate-700 font-bold px-4 py-2 rounded-xl text-xs tracking-wide uppercase transition cursor-pointer"
                >
                  Kembali ke Menu
                </button>
              </div>
            )}

            {/* Simulated smartphone home gesture line at bottom */}
            <div className="w-24 h-1 bg-slate-700 rounded-full mx-auto mt-auto shrink-0 z-30"></div>
          </div>
        </div>

      </div>

      {/* ========================================================== */}
      {/* INVENTARIS MODAL: ADD NEW ITEM */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4 relative">
            <button 
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="text-base font-black text-white flex items-center gap-1.5">
              <Plus className="w-5 h-5 text-teal-400" />
              Tambah Alat Baru ke Database
            </h3>

            <form onSubmit={handleSaveAdd} className="space-y-3.5 text-xs text-left">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">ID Inventaris (Unik/QR Code)</label>
                <input 
                  type="text" 
                  required
                  placeholder="Contoh: TJKT-2026-011"
                  value={formId}
                  onChange={(e) => setFormId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-teal-500 text-xs font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Nama Barang / Seri Spesifikasi</label>
                <input 
                  type="text" 
                  required
                  placeholder="Contoh: Routerboard MikroTik CCR2004"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-teal-500 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Kategori Alat</label>
                  <select 
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-teal-500 text-xs"
                  >
                    <option value="Laptop">Laptop</option>
                    <option value="Perangkat Jaringan">Perangkat Jaringan</option>
                    <option value="Kamera">Kamera</option>
                    <option value="Proyektor">Proyektor</option>
                    <option value="Perkakas">Perkakas</option>
                    <option value="Printer">Printer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Tahun Pengadaan</label>
                  <input 
                    type="number" 
                    required
                    value={formYear}
                    onChange={(e) => setFormYear(parseInt(e.target.value) || 2026)}
                    className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-teal-500 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Lokasi Penyimpanan</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Contoh: Lemari Alat TJKT"
                    value={formLocation}
                    onChange={(e) => setFormLocation(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-teal-500 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Kondisi Awal</label>
                  <select 
                    value={formCondition}
                    onChange={(e: any) => setFormCondition(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-teal-500 text-xs"
                  >
                    <option value="Baik">Baik</option>
                    <option value="Rusak Ringan">Rusak Ringan</option>
                    <option value="Rusak Berat">Rusak Berat</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Keterangan / Deskripsi</label>
                <textarea 
                  rows={2}
                  placeholder="Catatan tambahan spesifikasi hardware, port, kelengkapan..."
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-teal-500 text-xs"
                />
              </div>

              <div className="flex gap-2.5 pt-2">
                <button 
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 bg-slate-800 hover:bg-slate-750 text-slate-300 font-bold py-2.5 rounded-xl transition cursor-pointer"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-2.5 rounded-xl transition cursor-pointer"
                >
                  Daftarkan Alat
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* INVENTARIS MODAL: EDIT ITEM */}
      {isEditModalOpen && selectedItem && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4 relative">
            <button 
              onClick={() => setIsEditModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="text-base font-black text-white flex items-center gap-1.5">
              <Edit2 className="w-5 h-5 text-indigo-400" />
              Edit Data Inventaris Alat
            </h3>

            <form onSubmit={handleSaveEdit} className="space-y-3.5 text-xs text-left">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">ID Inventaris (Tidak dapat diubah)</label>
                <input 
                  type="text" 
                  disabled
                  value={formId}
                  className="w-full bg-slate-950/50 border border-slate-800 text-slate-500 rounded-xl py-2 px-3 focus:outline-none text-xs font-mono select-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Nama Barang / Seri Spesifikasi</label>
                <input 
                  type="text" 
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-teal-500 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Kategori Alat</label>
                  <select 
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-teal-500 text-xs"
                  >
                    <option value="Laptop">Laptop</option>
                    <option value="Perangkat Jaringan">Perangkat Jaringan</option>
                    <option value="Kamera">Kamera</option>
                    <option value="Proyektor">Proyektor</option>
                    <option value="Perkakas">Perkakas</option>
                    <option value="Printer">Printer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Tahun Pengadaan</label>
                  <input 
                    type="number" 
                    required
                    value={formYear}
                    onChange={(e) => setFormYear(parseInt(e.target.value) || 2026)}
                    className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-teal-500 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Lokasi Penyimpanan</label>
                  <input 
                    type="text" 
                    required
                    value={formLocation}
                    onChange={(e) => setFormLocation(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-teal-500 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Kondisi Alat</label>
                  <select 
                    value={formCondition}
                    onChange={(e: any) => setFormCondition(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-teal-500 text-xs"
                  >
                    <option value="Baik">Baik</option>
                    <option value="Rusak Ringan">Rusak Ringan</option>
                    <option value="Rusak Berat">Rusak Berat</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Keterangan / Deskripsi</label>
                <textarea 
                  rows={2}
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-teal-500 text-xs"
                />
              </div>

              <div className="flex gap-2.5 pt-2">
                <button 
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="flex-1 bg-slate-800 hover:bg-slate-750 text-slate-300 font-bold py-2.5 rounded-xl transition cursor-pointer"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 rounded-xl transition cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
