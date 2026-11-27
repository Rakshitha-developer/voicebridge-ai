"use client";

import React, { useState } from "react";
import { Mic, MicOff, Volume2, CheckCircle2, ArrowRight, RotateCcw } from "lucide-react";
import { LanguageConfig } from "@/lib/languages";

interface FormStep {
  key: string;
  label: string;
  question: string;
  placeholder: string;
}

const HOSPITAL_FORM_STEPS: FormStep[] = [
  {
    key: "fullName",
    label: "Patient Full Name",
    question: "What is your full name?",
    placeholder: "e.g., Meenakshi Sundaram",
  },
  {
    key: "idNumber",
    label: "National ID / Senior Card Number",
    question: "Please say your ID number or phone number.",
    placeholder: "e.g., 9876543210",
  },
  {
    key: "department",
    label: "Clinic / Service Needed",
    question: "Which doctor or service do you need? For example, Blood Test, Eye Clinic, or General Checkup.",
    placeholder: "e.g., Diabetes & BP Follow-up",
  },
  {
    key: "preferredDate",
    label: "Preferred Day & Time",
    question: "Which day and time would you like to visit? For example, Monday morning.",
    placeholder: "e.g., Monday 9:30 AM",
  },
];

export default function VoiceFormFiller({
  lang,
  onSpeak,
}: {
  lang: LanguageConfig;
  onSpeak: (text: string) => void;
}) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isListening, setIsListening] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const step = HOSPITAL_FORM_STEPS[currentStep];

  const startVoiceInput = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        start: () => void;
        onresult: ((event: { results: { [key: number]: { [key: number]: { transcript: string } } } }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        start: () => void;
        onresult: ((event: { results: { [key: number]: { [key: number]: { transcript: string } } } }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
      };
    };

    const SpeechRecognition = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition. Please use Google Chrome or type directly.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = lang.speechLocale;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setIsListening(true);
    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setFormData((prev) => ({ ...prev, [step.key]: transcript }));
      setIsListening(false);
      onSpeak(`Got it: ${transcript}`);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };
  };

  const handleNext = () => {
    if (currentStep < HOSPITAL_FORM_STEPS.length - 1) {
      const nextIdx = currentStep + 1;
      setCurrentStep(nextIdx);
      onSpeak(HOSPITAL_FORM_STEPS[nextIdx].question);
    } else {
      setSubmitted(true);
      onSpeak("All details are filled! Please review and tap Confirm Booking.");
    }
  };

  const handleReset = () => {
    setFormData({});
    setCurrentStep(0);
    setSubmitted(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-slate-900 border-2 border-amber-400/60 rounded-2xl p-6 flex flex-col justify-between space-y-6">
        {!submitted ? (
          <>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 font-bold text-sm">
                  Step {currentStep + 1} of {HOSPITAL_FORM_STEPS.length}
                </span>
                <button
                  onClick={() => onSpeak(step.question)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-sm"
                >
                  <Volume2 className="w-4 h-4" />
                  Repeat Question
                </button>
              </div>

              <h2 className="text-2xl md:text-3xl font-black text-white leading-snug">
                {step.question}
              </h2>

              <p className="text-slate-300 text-base">
                Tap the big microphone button and speak naturally in <strong>{lang.nativeLabel}</strong>.
              </p>
            </div>

            <div className="flex flex-col items-center py-4 space-y-4">
              <button
                onClick={startVoiceInput}
                className={`w-28 h-28 rounded-full flex items-center justify-center shadow-2xl transition transform active:scale-95 ${
                  isListening
                    ? "bg-red-500 animate-pulse text-white ring-8 ring-red-500/30"
                    : "bg-amber-400 hover:bg-amber-300 text-slate-950"
                }`}
              >
                {isListening ? <MicOff className="w-12 h-12" /> : <Mic className="w-12 h-12" />}
              </button>
              <span className="font-extrabold text-lg text-white">
                {isListening ? "Listening... Speak now" : "Tap Microphone to Answer"}
              </span>
            </div>

            <div className="space-y-4">
              <input
                type="text"
                value={formData[step.key] || ""}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, [step.key]: e.target.value }))
                }
                placeholder={step.placeholder}
                className="w-full rounded-xl bg-slate-950 border-2 border-slate-700 focus:border-amber-400 p-4 text-xl text-white outline-none"
              />

              <button
                onClick={handleNext}
                className="w-full py-4 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xl flex items-center justify-center gap-2 transition"
              >
                {currentStep === HOSPITAL_FORM_STEPS.length - 1 ? "Review Completed Form" : "Next Question"}
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-8 space-y-5">
            <CheckCircle2 className="w-20 h-20 text-emerald-400 mx-auto" />
            <h3 className="text-3xl font-black text-white">Form Ready & Confirmed!</h3>
            <p className="text-lg text-slate-300">
              Your spoken answers have been automatically mapped into the official portal fields on the right.
            </p>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold"
            >
              <RotateCcw className="w-5 h-5" />
              Start Another Form
            </button>
          </div>
        )}
      </div>

      <div className="bg-white text-slate-900 rounded-2xl p-6 shadow-xl border-4 border-slate-300 space-y-5">
        <div className="border-b-2 border-slate-200 pb-3 flex items-center justify-between">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700 bg-sky-100 px-2.5 py-1 rounded">
              Live Auto-Fill Target Portal
            </span>
            <h3 className="text-xl font-black text-slate-900 mt-1">
              Outpatient Clinic Appointment Form
            </h3>
          </div>
        </div>

        <div className="space-y-4">
          {HOSPITAL_FORM_STEPS.map((field, index) => {
            const filledValue = formData[field.key];
            const isActive = !submitted && index === currentStep;
            return (
              <div
                key={field.key}
                className={`p-3.5 rounded-xl border-2 transition ${
                  isActive
                    ? "border-amber-500 bg-amber-50"
                    : filledValue
                    ? "border-emerald-500 bg-emerald-50/60"
                    : "border-slate-200 bg-slate-50"
                }`}
              >
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                  {field.label}
                </label>
                <div className="text-lg font-bold text-slate-900 min-h-[28px]">
                  {filledValue || <span className="text-slate-400 font-normal">Waiting for voice input...</span>}
                </div>
              </div>
            );
          })}
        </div>

        {submitted && (
          <div className="p-4 rounded-xl bg-emerald-600 text-white font-extrabold text-center text-lg shadow">
            Appointment Reference #VB-2026-8841 Generated
          </div>
        )}
      </div>
    </div>
  );
}
