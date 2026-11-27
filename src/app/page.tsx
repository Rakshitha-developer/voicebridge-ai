"use client";

import React, { useState } from "react";
import { Globe, Volume2, Square, FileSearch, Mic } from "lucide-react";
import { LANGUAGES, LangCode } from "@/lib/languages";
import DocumentAnalyzer from "@/components/DocumentAnalyzer";
import VoiceFormFiller from "@/components/VoiceFormFiller";

export default function HomePage() {
  const [selectedLang, setSelectedLang] = useState<LangCode>("en");
  const [activeTab, setActiveTab] = useState<"scan" | "form">("scan");
  const [isSpeaking, setIsSpeaking] = useState(false);

  const lang = LANGUAGES[selectedLang];

  const handleSpeak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang.speechLocale;
    utterance.rate = 0.92;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleStopSpeak = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-extrabold uppercase tracking-wider mb-2">
            Pillar 1 • AI Language & Digital Inclusion
          </div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">
            Voice<span className="text-amber-400">Bridge</span> AI
          </h1>
          <p className="text-slate-300 text-base md:text-lg mt-1">
            Your friendly voice & camera guide for everyday documents and online forms.
          </p>
        </div>

        <button
          onClick={() => (isSpeaking ? handleStopSpeak() : handleSpeak(lang.greeting))}
          className="self-start md:self-center flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 border-2 border-amber-400/50 text-amber-300 font-extrabold text-base transition"
        >
          {isSpeaking ? <Square className="w-5 h-5 fill-current" /> : <Volume2 className="w-5 h-5" />}
          {isSpeaking ? lang.stopBtn : lang.speakBtn}
        </button>
      </header>

      <section className="space-y-3">
        <div className="flex items-center gap-2 text-slate-300 font-bold text-sm uppercase tracking-wider">
          <Globe className="w-4 h-4 text-amber-400" />
          Choose Your Spoken Language
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {(Object.keys(LANGUAGES) as LangCode[]).map((code) => {
            const item = LANGUAGES[code];
            const active = selectedLang === code;
            return (
              <button
                key={code}
                onClick={() => {
                  setSelectedLang(code);
                  handleStopSpeak();
                }}
                className={`p-4 rounded-2xl border-2 text-center transition ${
                  active
                    ? "bg-amber-400 border-amber-300 text-slate-950 shadow-lg scale-[1.02]"
                    : "bg-slate-900 border-slate-700 text-white hover:border-slate-500"
                }`}
              >
                <div className="text-xl font-black">{item.nativeLabel}</div>
                <div className={`text-xs font-bold mt-0.5 ${active ? "text-slate-900" : "text-slate-400"}`}>
                  {item.label}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => setActiveTab("scan")}
          className={`p-5 rounded-2xl border-2 flex items-center gap-4 text-left transition ${
            activeTab === "scan"
              ? "bg-sky-400 border-sky-300 text-slate-950 shadow-xl"
              : "bg-slate-900 border-slate-700 text-white hover:border-slate-500"
          }`}
        >
          <FileSearch className="w-9 h-9 shrink-0" />
          <div>
            <div className="text-xl font-black">{lang.scanTab}</div>
            <div className={`text-sm font-semibold ${activeTab === "scan" ? "text-slate-900" : "text-slate-400"}`}>
              Prescriptions, bills, letters & scam detection
            </div>
          </div>
        </button>

        <button
          onClick={() => setActiveTab("form")}
          className={`p-5 rounded-2xl border-2 flex items-center gap-4 text-left transition ${
            activeTab === "form"
              ? "bg-emerald-400 border-emerald-300 text-slate-950 shadow-xl"
              : "bg-slate-900 border-slate-700 text-white hover:border-slate-500"
          }`}
        >
          <Mic className="w-9 h-9 shrink-0" />
          <div>
            <div className="text-xl font-black">{lang.formTab}</div>
            <div className={`text-sm font-semibold ${activeTab === "form" ? "text-slate-900" : "text-slate-400"}`}>
              Answer simple questions aloud to fill portals
            </div>
          </div>
        </button>
      </section>

      <section>
        {activeTab === "scan" ? (
          <DocumentAnalyzer
            lang={lang}
            onSpeak={handleSpeak}
            onStopSpeak={handleStopSpeak}
            isSpeaking={isSpeaking}
          />
        ) : (
          <VoiceFormFiller lang={lang} onSpeak={handleSpeak} />
        )}
      </section>
    </main>
  );
}
