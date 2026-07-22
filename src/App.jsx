import React, { useState } from 'react';

export default function App() {
  // State untuk mengontrol modal mana yang sedang terbuka
  const [activeModal, setActiveModal] = useState(null);

  // Database Konten Modal
  const modalData = {
    quest: {
      title: '🎯 MAIN QUEST',
      content: (
        <ul className="space-y-2 list-disc list-inside text-lg">
          <li>Menguasai struktur data & algoritma logika.</li>
          <li>Mampu merancang & mengolah data otomatis.</li>
          <li>Merakit prototipe physical computing (IoT Dasar).</li>
        </ul>
      ),
      actionText: null,
    },
    rules: {
      title: '📜 SERVER RULES',
      content: (
        <div className="space-y-4 text-lg">
          <p>
            <span className="text-red-400">[1]</span> Satu bicara, semua
            mendengar.
          </p>
          <p>
            <span className="text-red-400">[2]</span> Bebas bertanya, dilarang
            takut salah.
          </p>
          <p>
            <span className="text-red-400">[3]</span> Buka tab di luar instruksi
            = Game Over.
          </p>
        </div>
      ),
      actionText: null,
    },
    prosem: {
      title: '🗺️ MASTER SCROLL',
      content: (
        <p className="text-lg">
          Akses Peta Perjalanan (Prosem) untuk melihat target pembelajaran kita
          selama satu semester ke depan.
        </p>
      ),
      actionText: 'Buka Dokumen',
      actionUrl: 'LINK_MICROSOFT_WORD_ONLINE_DISINI',
      isExternal: true,
    },
    stage1: {
      title: 'STAGE 1: STRUKTUR DATA',
      content: (
        <p className="text-lg">
          Misi: Membuat Formulir Bercabang. Kita akan belajar cara mesin pencari
          mengelompokkan data menggunakan struktur Tree/Graph.
        </p>
      ),
      actionText: 'ENTER STAGE 1',
      actionUrl: 'URL_CANVAS_MODULE_1',
      isExternal: false,
    },
    stage2: {
      title: 'STAGE 2: VISUALISASI DATA',
      content: (
        <p className="text-lg">
          Misi: Membersihkan data mentah (Data Cleaning) dan menyulapnya menjadi
          Dashboard interaktif menggunakan fungsi VLOOKUP.
        </p>
      ),
      actionText: 'ENTER STAGE 2',
      actionUrl: 'URL_CANVAS_MODULE_2',
      isExternal: false,
    },
    stage3: {
      title: 'STAGE 3: IoT & HARDWARE',
      content: (
        <p className="text-lg">
          Misi: Merakit kendali digital. Kita akan menggunakan Tinkercad untuk
          memahami sinyal Input-Output pada sistem komputer.
        </p>
      ),
      actionText: 'ENTER STAGE 3',
      actionUrl: 'URL_CANVAS_MODULE_3',
      isExternal: false,
    },
  };

  // Gaya UI Reusable
  const rpgBoxStyle =
    'bg-blue-950 border-4 border-slate-200 shadow-[6px_6px_0_0_rgba(0,0,0,1)] p-6 text-slate-100 font-pixel';
  const rpgButtonStyle =
    'w-full text-center bg-slate-800 text-slate-100 border-4 border-slate-400 hover:border-yellow-400 hover:text-yellow-400 shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] transition-all cursor-pointer p-4 font-pixel text-xl';

  // Fungsi menutup modal
  const closeModal = () => setActiveModal(null);

  return (
    <div className="min-h-screen bg-slate-900 p-6 flex flex-col items-center relative font-pixel">
      {/* HEADER / HERO */}
      <div
        className={`${rpgBoxStyle} w-full max-w-4xl mb-8 flex items-center space-x-6`}
      >
        <div className="w-20 h-20 bg-slate-700 border-2 border-white flex-shrink-0">
          <img
            src="/avatar-chibi.png"
            alt="Avatar"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h1 className="text-3xl text-yellow-300">
            INFORMATICS - SERVER ALFA CENTAURI
          </h1>
          <p className="text-lg text-slate-300 mt-1">
            Status: Online | Level: VIII
          </p>
        </div>
      </div>

      {/* MAIN MENU GRID */}
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Info Menu */}
        <div className="space-y-4">
          <h2 className="text-yellow-400 text-2xl border-b-2 border-slate-600 pb-2 mb-4">
            &gt; SYSTEM INFO
          </h2>
          <button
            onClick={() => setActiveModal('quest')}
            className={rpgButtonStyle}
          >
            Mission Objectives
          </button>
          <button
            onClick={() => setActiveModal('rules')}
            className={rpgButtonStyle}
          >
            Developer Rules
          </button>
          <button
            onClick={() => setActiveModal('prosem')}
            className={rpgButtonStyle}
          >
            Master Scroll (Prosem)
          </button>
        </div>

        {/* Stage Menu */}
        <div className="space-y-4">
          <h2 className="text-emerald-400 text-2xl border-b-2 border-slate-600 pb-2 mb-4">
            &gt; SELECT STAGE
          </h2>
          <button
            onClick={() => setActiveModal('stage1')}
            className={rpgButtonStyle}
          >
            Stage 1: Struktur Data
          </button>
          <button
            onClick={() => setActiveModal('stage2')}
            className={rpgButtonStyle}
          >
            Stage 2: Visualisasi
          </button>
          <button
            onClick={() => setActiveModal('stage3')}
            className={rpgButtonStyle}
          >
            Stage 3: IoT Dasar
          </button>
        </div>
      </div>

      {/* OVERLAY & MODAL POP-UP */}
      {activeModal && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={closeModal} // Klik background untuk tutup
        >
          {/* Box Modal */}
          <div
            className={`${rpgBoxStyle} w-full max-w-2xl relative animate-fade-in`}
            onClick={(e) => e.stopPropagation()} // Mencegah modal tertutup saat box-nya diklik
          >
            {/* Tombol Close 'X' */}
            <button
              onClick={closeModal}
              className="absolute -top-4 -right-4 bg-red-600 text-white border-4 border-white w-12 h-12 flex items-center justify-center text-2xl hover:bg-red-500 shadow-[4px_4px_0_0_rgba(0,0,0,1)]"
            >
              X
            </button>

            {/* Konten Modal */}
            <h2 className="text-3xl text-yellow-400 border-b-2 border-slate-500 pb-2 mb-4">
              {modalData[activeModal].title}
            </h2>

            <div className="mb-8 text-slate-200 leading-relaxed">
              {modalData[activeModal].content}
            </div>

            {/* Tombol Aksi (Jika ada) */}
            {modalData[activeModal].actionText && (
              <a
                href={modalData[activeModal].actionUrl}
                target={
                  modalData[activeModal].isExternal ? '_blank' : '_parent'
                }
                rel={
                  modalData[activeModal].isExternal ? 'noopener noreferrer' : ''
                }
                className="block w-full text-center bg-emerald-700 text-white border-4 border-white p-4 text-2xl hover:bg-emerald-600 transition-colors shadow-[4px_4px_0_0_rgba(0,0,0,1)]"
              >
                &gt; {modalData[activeModal].actionText} &lt;
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
