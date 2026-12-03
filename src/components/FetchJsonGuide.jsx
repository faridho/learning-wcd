import React, { useState } from 'react';
import {
  Globe,
  Braces,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
  ArrowRight
} from 'lucide-react';
import { FETCH_JSON_MODULES, MOCK_API_PRELUDE } from '../data/fetchJsonData';
import JsPlayground from './JsPlayground';

const MODULE_ICONS = {
  'mod-01': Globe,
  'mod-02': Braces,
  'mod-03': RefreshCw,
  'mod-04': Rocket,
  'mod-05': ShieldCheck
};

const ACCENT_CLASSES = {
  blue: 'text-blue-700',
  green: 'text-emerald-700',
  amber: 'text-amber-700',
  rose: 'text-rose-700'
};

export default function FetchJsonGuide() {
  const [selectedModuleId, setSelectedModuleId] = useState('mod-01');

  const currentIndex = FETCH_JSON_MODULES.findIndex((m) => m.id === selectedModuleId);
  const currentModule = FETCH_JSON_MODULES[currentIndex] || FETCH_JSON_MODULES[0];

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelectedModuleId(FETCH_JSON_MODULES[currentIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (currentIndex < FETCH_JSON_MODULES.length - 1) {
      setSelectedModuleId(FETCH_JSON_MODULES[currentIndex + 1].id);
    }
  };

  return (
    <div className="w-full space-y-6 sm:space-y-8 animate-fadeIn">
      {/* Hero Banner (Matches Slide 1: Request-Response, JSON, AJAX & Fetch API) */}
      <div className="w-full relative overflow-hidden rounded-3xl bg-slate-900 text-white border border-slate-800 p-6 sm:p-8 shadow-lg">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-orange-500/15 text-orange-400 border border-orange-500/30 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Modern Web Architecture • 5 Modules</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Request-Response, JSON, AJAX &amp; Fetch API
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-3xl leading-relaxed">
            Asynchronous client-server communication and dynamic HTML data rendering — lengkap dengan Mock REST API sandbox untuk menjalankan contoh <code className="text-blue-300">fetch()</code>, <code className="text-amber-300">JSON</code>, dan <code className="text-emerald-300">XMLHttpRequest</code> secara langsung.
          </p>

          {/* 5 Module Selector Grid */}
          <div className="mt-6 pt-6 border-t border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Pilih Modul Pembelajaran (Module 01 – 05):
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {currentModule.moduleNum} / 05
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {FETCH_JSON_MODULES.map((mod) => {
                const Icon = MODULE_ICONS[mod.id] || Globe;
                const isActive = mod.id === currentModule.id;
                return (
                  <button
                    key={mod.id}
                    onClick={() => setSelectedModuleId(mod.id)}
                    className={`text-left p-3.5 rounded-2xl border transition-all ${
                      isActive
                        ? 'bg-white text-slate-900 border-white shadow-md'
                        : 'bg-slate-800/70 text-slate-200 border-slate-700 hover:bg-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className={`text-[10px] font-bold tracking-wider uppercase ${
                          isActive ? 'text-blue-600' : 'text-blue-400'
                        }`}
                      >
                        {mod.moduleNum}
                      </span>
                      <Icon
                        className={`w-4 h-4 ${
                          isActive ? 'text-blue-600' : 'text-slate-400'
                        }`}
                      />
                    </div>
                    <div className="text-xs sm:text-sm font-bold leading-snug">
                      {mod.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Active Module Content Card */}
      <div className="w-full bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-block text-[11px] font-bold tracking-wider uppercase text-blue-600 mb-1">
              {currentModule.moduleNum}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {currentModule.title}
            </h2>
            <div className="w-10 h-1 bg-orange-500 rounded-full my-2.5" />
            <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
              {currentModule.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex === FETCH_JSON_MODULES.length - 1}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Visual Blocks */}
        <div className="space-y-6">
          {currentModule.visualBlocks.map((block, bIdx) => (
            <div key={bIdx}>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-3">
                {block.heading}
              </h3>

              {block.type === 'cards' && (
                <div
                  className={`grid grid-cols-1 gap-4 ${
                    block.items.length === 2
                      ? 'md:grid-cols-2'
                      : block.items.length === 4
                      ? 'sm:grid-cols-2 lg:grid-cols-4'
                      : 'md:grid-cols-3'
                  }`}
                >
                  {block.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 sm:p-5 rounded-2xl bg-slate-50/70 border border-slate-200 shadow-sm"
                    >
                      <h4
                        className={`font-bold text-sm sm:text-base mb-1.5 ${
                          ACCENT_CLASSES[item.accent] || 'text-blue-700'
                        }`}
                      >
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {block.type === 'checklist' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {block.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200"
                    >
                      <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div className="text-xs sm:text-sm">
                        <span className="font-bold text-blue-800">{item.label}: </span>
                        <span className="text-slate-700">{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {block.type === 'workflow' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {block.items.map((w, idx) => (
                    <div
                      key={idx}
                      className="relative p-4 rounded-2xl bg-slate-50 border border-slate-200"
                    >
                      <div className="text-xs font-extrabold text-blue-600 font-mono mb-1">
                        {w.step}
                      </div>
                      <div className="font-bold text-sm text-slate-900 mb-1 flex items-center justify-between">
                        <span>{w.title}</span>
                        {idx < block.items.length - 1 && (
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 hidden lg:inline" />
                        )}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{w.desc}</p>
                    </div>
                  ))}
                </div>
              )}

              {block.type === 'table' && (
                <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                      <tr>
                        {block.headers.map((header, hIdx) => (
                          <th key={hIdx} className="px-5 py-3">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {block.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50">
                          <td className="px-5 py-3 font-mono font-semibold text-blue-600">
                            {row[0]}
                          </td>
                          <td className="px-5 py-3 text-slate-800 font-medium">{row[1]}</td>
                          <td className="px-5 py-3 text-slate-600">{row[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {block.type === 'bars' && (
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  {block.items.map((bar, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                        <span className="text-slate-800">{bar.label}</span>
                        <span className="font-mono text-slate-700">{bar.value}</span>
                      </div>
                      <div className="w-full h-3.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${bar.percent}%` }}
                          className={`h-full rounded-full ${bar.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Concept Box + Interactive Fetch/JSON Playground */}
        <div className="pt-4 border-t border-slate-100">
          <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 flex items-start gap-3">
            <BookOpen className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm">
              <div className="font-bold text-blue-950">{currentModule.conceptTitle}</div>
              <ul className="list-disc list-inside text-slate-700 space-y-0.5">
                {currentModule.conceptPoints.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>

          <JsPlayground
            key={currentModule.id}
            chapterId={currentModule.id}
            initialJs={currentModule.initialJs}
            initialHtml={currentModule.initialHtml || ''}
            hasDomPreview={currentModule.hasDomPreview}
            domPreviewHeight="h-44"
            presets={currentModule.presets || []}
            preludeJs={MOCK_API_PRELUDE}
          />
        </div>

        {/* Bottom Pagination */}
        <div className="pt-5 border-t border-slate-200 flex items-center justify-between text-xs sm:text-sm">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>
              {currentIndex > 0
                ? `${FETCH_JSON_MODULES[currentIndex - 1].moduleNum}: ${FETCH_JSON_MODULES[currentIndex - 1].title}`
                : 'Awal Materi'}
            </span>
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex === FETCH_JSON_MODULES.length - 1}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold bg-slate-900 hover:bg-slate-800 text-white disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            <span>
              {currentIndex < FETCH_JSON_MODULES.length - 1
                ? `${FETCH_JSON_MODULES[currentIndex + 1].moduleNum}: ${FETCH_JSON_MODULES[currentIndex + 1].title}`
                : 'Materi Selesai'}
            </span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
