import React, { useState } from 'react';
import {
  FileInput,
  Check,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
  ArrowRight
} from 'lucide-react';
import { HTML_FORMS_PARTS } from '../data/htmlFormsData';
import HtmlFormPlayground from './HtmlFormPlayground';

export default function HtmlFormGuide() {
  const [selectedPartId, setSelectedPartId] = useState('part-01');

  const currentIndex = HTML_FORMS_PARTS.findIndex((p) => p.id === selectedPartId);
  const currentPart = HTML_FORMS_PARTS[currentIndex] || HTML_FORMS_PARTS[0];

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelectedPartId(HTML_FORMS_PARTS[currentIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (currentIndex < HTML_FORMS_PARTS.length - 1) {
      setSelectedPartId(HTML_FORMS_PARTS[currentIndex + 1].id);
    }
  };

  return (
    <div className="w-full space-y-6 sm:space-y-8 animate-fadeIn">
      {/* Hero Banner (Matches Slide 1: Complete Guide to HTML Forms) */}
      <div className="w-full relative overflow-hidden rounded-3xl bg-slate-900 text-white border border-slate-800 p-6 sm:p-8 shadow-lg">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-teal-500/15 text-teal-400 border border-teal-500/30 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Web Development Module • 9 Parts</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Complete Guide to HTML Forms
            </h1>
            <div className="w-12 h-1 bg-orange-500 rounded-full my-3" />
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Core concepts, attributes, input elements, validation, and progress indicators with code examples and rendered previews.
            </p>
          </div>

          <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-2xl max-w-sm">
            <div className="flex items-center gap-2 text-xs font-bold text-teal-400 uppercase tracking-wider mb-1.5">
              <FileInput className="w-4 h-4" />
              <span>Interactive Form Sandbox</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Uji setiap elemen form secara langsung dan lihat simulasi <strong>HTTP Execution Result</strong> (Method, Action URL, &amp; Payload) saat form disubmit.
            </p>
          </div>
        </div>
      </div>

      {/* Part Selector Pills */}
      <div className="w-full">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500">
            Pilih Bagian Materi (Part 01 – 09):
          </h3>
          <div className="flex items-center gap-1.5">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex === HTML_FORMS_PARTS.length - 1}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {HTML_FORMS_PARTS.map((part) => {
            const isSelected = part.id === currentPart.id;
            return (
              <button
                key={part.id}
                onClick={() => setSelectedPartId(part.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 shadow-sm'
                }`}
              >
                <span
                  className={`font-mono text-[11px] px-1.5 py-0.5 rounded ${
                    isSelected ? 'bg-teal-500 text-white font-bold' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {part.partNum.replace('PART ', '')}
                </span>
                <span>{part.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Part Content Card */}
      <div className="w-full bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        {/* Part Header */}
        <div className="border-b border-slate-100 pb-5">
          <div className="inline-block text-[11px] font-bold tracking-wider uppercase text-teal-600 mb-1">
            {currentPart.partNum}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {currentPart.title}
          </h2>
          <div className="w-10 h-1 bg-orange-500 rounded-full my-2.5" />
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
            {currentPart.subtitle}
          </p>
        </div>

        {/* Visual Blocks from Slides */}
        <div className="space-y-6">
          {currentPart.visualBlocks.map((block, bIdx) => (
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
                  {block.items.map((card, cIdx) => (
                    <div
                      key={cIdx}
                      className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200 shadow-sm"
                    >
                      <h4
                        className={`font-bold text-sm sm:text-base mb-1.5 ${
                          card.accent === 'orange' ? 'text-orange-600' : 'text-teal-600'
                        }`}
                      >
                        {card.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {block.type === 'checklist' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {block.items.map((item, iIdx) => (
                    <div
                      key={iIdx}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200"
                    >
                      <div className="w-5 h-5 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div className="text-xs sm:text-sm">
                        <span className="font-bold text-teal-700">{item.label}: </span>
                        <span className="text-slate-700">{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {block.type === 'workflow' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {block.items.map((wf, wIdx) => (
                    <div
                      key={wIdx}
                      className="relative p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-lg font-extrabold text-teal-600 font-mono">
                            {wf.step}
                          </span>
                          {wIdx < block.items.length - 1 && (
                            <ArrowRight className="w-4 h-4 text-slate-400 hidden lg:block" />
                          )}
                        </div>
                        <div className="font-bold text-sm text-slate-900">{wf.title}</div>
                        <p className="text-xs text-slate-600 mt-1">{wf.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {block.type === 'table' && (
                <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-900 text-white font-bold">
                      <tr>
                        {block.headers.map((h, hIdx) => (
                          <th key={hIdx} className="px-5 py-3">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {block.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50">
                          <td className="px-5 py-3 font-mono font-semibold text-teal-600">
                            {row[0]}
                          </td>
                          <td className="px-5 py-3 font-mono text-slate-700">{row[1]}</td>
                          <td className="px-5 py-3 text-slate-600">{row[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Concept Box + Interactive HTML Form Playground */}
        <div className="pt-4 border-t border-slate-100">
          <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200 flex items-start gap-3">
            <BookOpen className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm">
              <div className="font-bold text-teal-950">{currentPart.conceptTitle}</div>
              <ul className="list-disc list-inside text-slate-700 space-y-0.5">
                {currentPart.conceptPoints.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>

          <HtmlFormPlayground
            key={currentPart.id}
            partId={currentPart.id}
            initialHtml={currentPart.initialHtml}
            presets={currentPart.presets || []}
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
                ? `${HTML_FORMS_PARTS[currentIndex - 1].partNum}: ${HTML_FORMS_PARTS[currentIndex - 1].title}`
                : 'Awal Materi'}
            </span>
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex === HTML_FORMS_PARTS.length - 1}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold bg-slate-900 hover:bg-slate-800 text-white disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            <span>
              {currentIndex < HTML_FORMS_PARTS.length - 1
                ? `${HTML_FORMS_PARTS[currentIndex + 1].partNum}: ${HTML_FORMS_PARTS[currentIndex + 1].title}`
                : 'Materi Selesai'}
            </span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
