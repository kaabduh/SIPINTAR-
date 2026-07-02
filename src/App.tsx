/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Trophy, ArrowRight, HelpCircle, GraduationCap, CheckCircle2 } from 'lucide-react';
import ProposalViewer from './components/ProposalViewer';
import SipintarApp from './components/SipintarApp';

export default function App() {
  const [activeMode, setActiveMode] = useState<'proposal' | 'app'>('proposal');

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-between selection:bg-teal-500 selection:text-slate-950 font-sans">
      
      {/* Top Welcome Ribbon / Judge Instruction */}
      <div className="bg-gradient-to-r from-teal-950 via-indigo-950 to-teal-950 text-white border-b border-indigo-500/10 py-2.5 px-4 text-center text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 font-medium">
          <span className="flex items-center gap-1.5 bg-teal-500/10 border border-teal-500/20 text-teal-400 px-2 py-0.5 rounded-full text-[10px] font-bold">
            <Trophy className="w-3.5 h-3.5" />
            BANTEN CERDAS 2026
          </span>
          <span>Selamat datang Dewan Juri Kompetisi Inovasi Pendidikan Provinsi Banten 2026! Anda berada di Portal SIPINTAR+.</span>
          <button 
            onClick={() => setActiveMode(activeMode === 'proposal' ? 'app' : 'proposal')}
            className="text-teal-400 hover:text-teal-300 font-bold underline flex items-center gap-1 cursor-pointer"
          >
            {activeMode === 'proposal' ? 'Uji Coba Aplikasi Sekarang' : 'Baca Proposal Dokumen'} 
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Main Top Header Navigation */}
      <header className="bg-slate-950 border-b border-slate-800/80 sticky top-0 z-40 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Brand Logo Identity */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-teal-500 to-indigo-600 p-2.5 rounded-2xl shadow-lg shadow-indigo-500/10 shrink-0">
              <span className="text-xl">💡</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-black tracking-tight text-white">SIPINTAR</span>
                <span className="text-teal-400 text-lg font-black">+</span>
                <span className="text-[10px] bg-indigo-950 text-indigo-400 border border-indigo-800/20 px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider">OFFLINE v1.0</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">SMK Negeri 13 Pandeglang • Teknik Jaringan Komputer & Telekomunikasi</p>
            </div>
          </div>

          {/* Mode Switch Tabs */}
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800/80 p-1.5 rounded-2xl w-full md:w-auto">
            <button
              id="proposal-btn"
              onClick={() => setActiveMode('proposal')}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black tracking-wider uppercase transition cursor-pointer ${
                activeMode === 'proposal'
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/10 border-b border-indigo-500'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              Pusat Proposal & SWOT
            </button>

            <button
              id="app-btn"
              onClick={() => setActiveMode('app')}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black tracking-wider uppercase transition cursor-pointer ${
                activeMode === 'app'
                  ? 'bg-gradient-to-r from-teal-500 to-teal-600 text-slate-950 shadow-lg shadow-teal-500/10'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Uji Coba SIPINTAR+ (Live)
            </button>
          </div>

        </div>
      </header>

      {/* Main Container Content */}
      <main className="flex-grow">
        {activeMode === 'proposal' ? (
          <ProposalViewer onGoToApp={() => setActiveMode('app')} />
        ) : (
          <SipintarApp />
        )}
      </main>

      {/* Bottom Sticky Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-6 px-4 text-center text-slate-500 text-xs print:hidden">
        <div className="max-w-7xl mx-auto space-y-2">
          <p className="font-semibold text-slate-400">SMK Negeri 13 Pandeglang • Program Keahlian TJKT</p>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Inovasi Unggulan Pendidikan untuk Provinsi Banten Cerdas 2026 yang Adil, Inklusif, Kreatif, dan Berkelanjutan.<br />
            Seluruh hak cipta teknologi dilindungi oleh SMK Negeri 13 Pandeglang & Tim Pengembang TJKT.
          </p>
        </div>
      </footer>

    </div>
  );
}
