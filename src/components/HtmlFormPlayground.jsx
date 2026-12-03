import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  RotateCcw,
  Copy,
  Check,
  Code2,
  Eye,
  Send,
  Sparkles
} from 'lucide-react';

export default function HtmlFormPlayground({
  partId,
  initialHtml,
  presets = []
}) {
  const [htmlCode, setHtmlCode] = useState(initialHtml);
  const [copied, setCopied] = useState(false);
  const [submissionLog, setSubmissionLog] = useState(null);
  const runIdRef = useRef(0);

  useEffect(() => {
    setHtmlCode(initialHtml);
    setCopied(false);
    setSubmissionLog(null);
    runIdRef.current += 1;
  }, [partId, initialHtml]);

  useEffect(() => {
    const handleMessage = (event) => {
      const data = event.data;
      if (!data || data.source !== 'html-form-sandbox') return;
      if (data.runId !== runIdRef.current) return;
      setSubmissionLog(data.payload);
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const srcDoc = useMemo(() => {
    const currentRunId = runIdRef.current;
    return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        padding: 16px;
        font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 14px;
        color: #0f172a;
        background: #ffffff;
      }
      input[type="text"],
      input[type="email"],
      input[type="password"],
      input[type="number"],
      input[type="url"],
      input[type="tel"],
      input[type="search"],
      input[type="date"],
      input[type="time"],
      input[type="month"],
      input:not([type]),
      select,
      textarea {
        padding: 7px 10px;
        border: 1px solid #cbd5e1;
        border-radius: 6px;
        font-size: 13px;
        margin-top: 4px;
        max-width: 100%;
      }
      input[readonly] {
        background: #f1f5f9;
        color: #475569;
      }
      input[disabled] {
        background: #e2e8f0;
        color: #94a3b8;
        cursor: not-allowed;
      }
      input[type="submit"],
      input[type="reset"],
      button[type="submit"] {
        padding: 8px 16px;
        border-radius: 6px;
        border: none;
        font-weight: 600;
        font-size: 13px;
        cursor: pointer;
      }
      input[type="submit"],
      button[type="submit"] {
        background: #0d9488;
        color: #ffffff;
      }
      input[type="reset"] {
        background: #e2e8f0;
        color: #334155;
        margin-left: 6px;
      }
      fieldset {
        border: 1px solid #cbd5e1;
        border-radius: 8px;
        padding: 12px 16px;
      }
      legend {
        font-weight: 700;
        padding: 0 6px;
        color: #0f172a;
      }
    </style>
  </head>
  <body>
    ${htmlCode}
    <script>
      (function() {
        const RUN_ID = ${currentRunId};
        document.addEventListener('submit', function(e) {
          e.preventDefault();
          const form = e.target;
          const submitter = e.submitter;
          const method = (submitter && submitter.getAttribute('formmethod')) || form.getAttribute('method') || 'get';
          const action = (submitter && submitter.getAttribute('formaction')) || form.getAttribute('action') || '(current page)';
          const target = (submitter && submitter.getAttribute('formtarget')) || form.getAttribute('target') || '_self';
          const fd = new FormData(form);
          const entries = [];
          for (const [k, v] of fd.entries()) {
            entries.push(k + '=' + (v instanceof File ? (v.name || '(no file)') : v));
          }
          window.parent.postMessage({
            source: 'html-form-sandbox',
            runId: RUN_ID,
            payload: {
              method: method.toUpperCase(),
              action: action,
              target: target,
              entries: entries
            }
          }, '*');
        });
      })();
    </script>
  </body>
</html>`;
  }, [htmlCode]);

  const handleCopy = () => {
    navigator.clipboard.writeText(htmlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setHtmlCode(initialHtml);
    setSubmissionLog(null);
  };

  const applyPreset = (preset) => {
    setHtmlCode(preset.html);
    setSubmissionLog(null);
  };

  return (
    <div className="mt-6 space-y-4">
      {presets.length > 0 && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mr-1">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>Skenario Cepat:</span>
          </div>
          {presets.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => applyPreset(preset)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition shadow-sm border ${htmlCode === preset.html
                  ? 'bg-teal-600 text-white border-teal-600'
                  : 'bg-white hover:bg-teal-50 text-slate-700 hover:text-teal-800 border-slate-300'
                }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: HTML Editor */}
        <div className="lg:col-span-6 flex flex-col rounded-2xl border border-slate-300 bg-slate-900 overflow-hidden shadow-sm">
          <div className="flex items-center justify-between px-4 py-2.5 bg-slate-800 border-b border-slate-700">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-300">
              <Code2 className="w-3.5 h-3.5" />
              <span>form.html (Editable)</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-700 transition"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Tersalin' : 'Salin'}</span>
              </button>
              <button
                onClick={handleReset}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-700 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <textarea
            value={htmlCode}
            onChange={(e) => setHtmlCode(e.target.value)}
            spellCheck={false}
            aria-label="HTML Form Code Editor"
            className="w-full h-72 sm:h-80 p-4 bg-slate-900 text-slate-100 font-mono text-xs sm:text-sm leading-relaxed resize-y focus:outline-none selection:bg-teal-500/30"
          />
        </div>

        {/* Right: Rendered Output Preview & HTTP Submission Inspector */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          <div className="rounded-2xl border border-slate-300 bg-white overflow-hidden shadow-sm flex-1 flex flex-col">
            <div className="flex items-center justify-between px-4 py-2 bg-slate-100 border-b border-slate-200">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                <Eye className="w-3.5 h-3.5 text-teal-600" />
                <span>Rendered Output Preview</span>
              </div>
              <span className="text-[11px] text-slate-500">Interaktif</span>
            </div>
            <iframe
              key={`${partId}-${htmlCode.length}`}
              title="HTML Form Preview"
              sandbox="allow-scripts"
              srcDoc={srcDoc}
              className="w-full flex-1 min-h-[210px] border-0 bg-white"
            />
          </div>

          {/* HTTP Execution Result */}
          <div className="rounded-2xl border border-slate-300 bg-slate-950 text-slate-100 p-3.5 font-mono text-xs shadow-sm">
            <div className="flex items-center gap-2 text-teal-400 font-bold mb-1.5">
              <Send className="w-3.5 h-3.5" />
              <span>HTTP Execution Result (Form Submit Inspector)</span>
            </div>
            {!submissionLog ? (
              <p className="text-slate-400 italic">
                Klik tombol Submit pada preview untuk melihat Method, Action URL, dan FormData payload...
              </p>
            ) : (
              <div className="space-y-1">
                <div>
                  <span className="text-slate-400">Request: </span>
                  <span className="text-amber-300 font-bold">{submissionLog.method}</span>{' '}
                  <span className="text-teal-300">{submissionLog.action}</span>{' '}
                  <span className="text-slate-500">(target: {submissionLog.target})</span>
                </div>
                <div>
                  <span className="text-slate-400">Payload: </span>
                  <span className="text-emerald-300">
                    {submissionLog.entries.length > 0
                      ? submissionLog.entries.join('&')
                      : '(kosong / tidak ada input dengan atribut name)'}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
