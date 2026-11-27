export type LangCode = "en" | "ta" | "ms" | "zh" | "hi";

export interface LanguageConfig {
  code: LangCode;
  label: string;
  nativeLabel: string;
  speechLocale: string;
  greeting: string;
  scanTab: string;
  formTab: string;
  speakBtn: string;
  stopBtn: string;
  analyzeBtn: string;
}

export const LANGUAGES: Record<LangCode, LanguageConfig> = {
  en: {
    code: "en",
    label: "English",
    nativeLabel: "English",
    speechLocale: "en-US",
    greeting: "Hello! Choose a task below. I will read everything aloud and guide you step by step.",
    scanTab: "1. Read & Check Document",
    formTab: "2. Fill Form by Voice",
    speakBtn: "Listen Aloud",
    stopBtn: "Stop Audio",
    analyzeBtn: "Explain in Simple Words",
  },
  ta: {
    code: "ta",
    label: "Tamil",
    nativeLabel: "தமிழ்",
    speechLocale: "ta-IN",
    greeting: "வணக்கம்! கீழே உள்ள சேவையைத் தேர்ந்தெடுக்கவும். நான் உங்களுக்கு எளிமையாகப் படித்துக் காட்டுவேன்.",
    scanTab: "1. ஆவணம் & மோசடி சரிபார்ப்பு",
    formTab: "2. குரல் மூலம் படிவம் நிரப்புக",
    speakBtn: "சத்தமாகக் கேளுங்கள்",
    stopBtn: "நிறுத்து",
    analyzeBtn: "எளிய தமிழில் விளக்குக",
  },
  ms: {
    code: "ms",
    label: "Malay",
    nativeLabel: "Bahasa Melayu",
    speechLocale: "ms-MY",
    greeting: "Selamat sejahtera! Pilih tugasan di bawah. Saya akan bacakan dan bantu anda langkah demi langkah.",
    scanTab: "1. Baca & Semak Dokumen",
    formTab: "2. Isi Borang Guna Suara",
    speakBtn: "Dengar Kuat",
    stopBtn: "Berhenti",
    analyzeBtn: "Terangkan Secara Mudah",
  },
  zh: {
    code: "zh",
    label: "Mandarin",
    nativeLabel: "中文 (普通话)",
    speechLocale: "zh-CN",
    greeting: "您好！请选择下方功能，我会用简单的语言为您朗读并一步步指导您。",
    scanTab: "1. 阅读与防诈骗检查",
    formTab: "2. 语音自动填写表格",
    speakBtn: "大声朗读",
    stopBtn: "停止播放",
    analyzeBtn: "用简单语言解释",
  },
  hi: {
    code: "hi",
    label: "Hindi",
    nativeLabel: "हिन्दी",
    speechLocale: "hi-IN",
    greeting: "नमस्ते! नीचे दिया गया विकल्प चुनें। मैं सब कुछ बोलकर समझाऊँगा और कदम-दर-कदम मदद करूँगा।",
    scanTab: "1. दस्तावेज़ और धोखाधड़ी जाँच",
    formTab: "2. बोलकर फ़ॉर्म भरें",
    speakBtn: "बोलकर सुनें",
    stopBtn: "रोकें",
    analyzeBtn: "सरल भाषा में समझाएँ",
  },
};

export const SAMPLE_DOCUMENTS = [
  {
    id: "medical",
    title: "Hospital Discharge & Prescription",
    badge: "Healthcare",
    text: "DISCHARGE SUMMARY - Dept of Internal Medicine. Diagnosis: Acute Uncomplicated Hypertension & Type 2 Diabetes Mellitus. Rx: 1) Tab. Amlodipine 5mg OD morning after food x 30 days. 2) Tab. Metformin 500mg BD after breakfast and dinner. Follow-up OPD review on 14/12/2026 at 9:30 AM with fasting blood glucose report. Seek immediate ER care if BP > 180/110 or dizziness occurs.",
  },
  {
    id: "utility",
    title: "Electricity Disconnection Notice",
    badge: "Utility Bill",
    text: "FINAL REMINDER NOTICE - Account #8849201. Outstanding Arrears: RM 248.60 / INR 4,650. Due Date: 05 Dec 2026. Failure to settle the overdue balance prior to the stipulated due date will result in automatic supply disconnection without further intimation and a reconnection surcharge of RM 50.00.",
  },
  {
    id: "scam",
    title: "Suspicious Bank KYC SMS",
    badge: "Scam Check",
    text: "URGENT ALERT: Your National Bank account will be SUSPENDED in 2 hours due to incomplete e-KYC verification! Click immediately http://bit.ly/bank-kyc-update99 and enter your ATM PIN & OTP to avoid permanent freeze.",
  },
];
