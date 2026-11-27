"use client";

import React, { useState, useRef } from "react";
import {
  Camera,
  FileText,
  Volume2,
  Square,
  ShieldAlert,
  ShieldCheck,
  CalendarClock,
  Sparkles,
} from "lucide-react";
import { LanguageConfig, SAMPLE_DOCUMENTS } from "@/lib/languages";

interface AnalysisResult {
  documentType: string;
  safetyStatus: "SAFE" | "CAUTION" | "DANGER";
  plainSummary: string;
  dueDateOrDeadline: string;
  actionSteps: string[];
  scamWarning: string | null;
}

export default function DocumentAnalyzer({
  lang,
  onSpeak,
  onStopSpeak,
  isSpeaking,
}: {
  lang: LanguageConfig;
  onSpeak: (text: string) => void;
  onStopSpeak: () => void;
  isSpeaking: boolean;
}) {
  const [docText, setDocText] = useState(SAMPLE_DOCUMENTS[0].text);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      setImagePreview(dataUrl);
      setMimeType(file.type);
      const base64 = dataUrl.split(",")[1];
      setImageBase64(base64);
      setDocText("");
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!docText.trim() && !imageBase64) return;
    setLoading(true);
    setResult(null);
    onStopSpeak();

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: docText,
          imageBase64,
          mimeType,
          languageName: lang.label,
        }),
      });
      const data = await res.json();
      setResult(data);

      const speechText = `${data.documentType}. ${
        data.scamWarning ? data.scamWarning + ". " : ""
      }${data.plainSummary}`;
      onSpeak(speechText);
    } catch {
      alert("Something went wrong analyzing the document.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-5">
        <p className="text-sm font-semibold uppercase tracking-wider text-amber-400 mb-3">
          Quick Demo Samples (Tap to Load)
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {SAMPLE_DOCUMENTS.map((sample) => (
            <button
              key={sample.id}
              onClick={() => {
                setImagePreview(null);
                setImageBase64(null);
                setDocText(sample.text);
                setResult(null);
              }}
              className="text-left p-4 rounded-xl bg-slate-800 hover:bg-slate-700 border-2 border-slate-600 hover:border-amber-400 transition"
            >
              <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-300 mb-1.5">
                {sample.badge}
              </span>
              <div className="font-bold text-white text-base">{sample.title}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-slate-900 border-2 border-slate-700 rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-amber-400" />
            Snap a Photo or Paste Any Letter / SMS
          </h2>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleImageUpload}
            className="hidden"
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-base shadow-lg transition"
          >
            <Camera className="w-5 h-5" />
            Snap / Upload Document Photo
          </button>
        </div>

        {imagePreview && (
          <div className="relative rounded-xl overflow-hidden border-2 border-sky-400 bg-slate-950 p-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img
                src={imagePreview}
                alt="Uploaded document"
                className="h-24 w-24 object-cover rounded-lg"
              />
              <div>
                <p className="font-bold text-sky-300">Document Image Ready</p>
                <p className="text-sm text-slate-300">
                  AI Vision will read all text and translate it into {lang.nativeLabel}.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setImagePreview(null);
                setImageBase64(null);
              }}
              className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-sm"
            >
              Remove
            </button>
          </div>
        )}

        <textarea
          rows={4}
          value={docText}
          onChange={(e) => setDocText(e.target.value)}
          placeholder="Or paste any confusing medical prescription, utility bill, government notice, or SMS message here..."
          className="w-full rounded-xl bg-slate-950 border-2 border-slate-700 focus:border-amber-400 p-4 text-lg text-white placeholder-slate-500 outline-none"
        />

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="w-full py-4 px-6 rounded-2xl bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-slate-950 font-black text-xl flex items-center justify-center gap-3 shadow-xl transition"
        >
          <Sparkles className="w-6 h-6" />
          {loading ? "Reading & Simplifying..." : `${lang.analyzeBtn} (${lang.nativeLabel})`}
        </button>
      </div>

      {result && (
        <div
          className={`rounded-2xl border-4 p-6 space-y-5 shadow-2xl ${
            result.safetyStatus === "DANGER"
              ? "bg-red-950/60 border-red-500"
              : result.safetyStatus === "CAUTION"
              ? "bg-amber-950/50 border-amber-500"
              : "bg-emerald-950/50 border-emerald-500"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
            <div className="flex items-center gap-3">
              {result.safetyStatus === "DANGER" ? (
                <ShieldAlert className="w-9 h-9 text-red-400 shrink-0" />
              ) : (
                <ShieldCheck className="w-9 h-9 text-emerald-400 shrink-0" />
              )}
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded bg-white/15 text-white">
                  {result.safetyStatus === "DANGER" ? "SCAM ALERT" : "VERIFIED & SIMPLIFIED"}
                </span>
                <h3 className="text-2xl font-black text-white mt-1">{result.documentType}</h3>
              </div>
            </div>

            <button
              onClick={() =>
                isSpeaking
                  ? onStopSpeak()
                  : onSpeak(`${result.documentType}. ${result.plainSummary}`)
              }
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-slate-950 font-extrabold text-base hover:bg-slate-200 transition"
            >
              {isSpeaking ? (
                <>
                  <Square className="w-5 h-5 fill-current" />
                  {lang.stopBtn}
                </>
              ) : (
                <>
                  <Volume2 className="w-5 h-5" />
                  {lang.speakBtn}
                </>
              )}
            </button>
          </div>

          {result.scamWarning && (
            <div className="p-4 rounded-xl bg-red-600/30 border-2 border-red-400 text-red-100 font-bold text-lg">
              {result.scamWarning}
            </div>
          )}

          <div className="bg-slate-950/70 rounded-xl p-5 border border-white/10">
            <p className="text-sm uppercase tracking-wider text-amber-300 font-bold mb-2">
              Simple Meaning ({lang.nativeLabel})
            </p>
            <p className="text-xl leading-relaxed text-white font-medium">{result.plainSummary}</p>
          </div>

          <div className="flex items-center gap-3 bg-slate-950/70 rounded-xl p-4 border border-white/10">
            <CalendarClock className="w-7 h-7 text-sky-400 shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-wider text-sky-300 font-bold">
                Important Date / Amount
              </p>
              <p className="text-lg font-extrabold text-white">{result.dueDateOrDeadline}</p>
            </div>
          </div>

          <div className="bg-slate-950/70 rounded-xl p-5 border border-white/10">
            <p className="text-sm uppercase tracking-wider text-emerald-300 font-bold mb-3">
              What You Should Do Next
            </p>
            <ol className="space-y-3">
              {result.actionSteps?.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3 text-lg text-white">
                  <span className="w-7 h-7 rounded-full bg-emerald-400 text-slate-950 font-black flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
