# VoiceBridge AI — Multilingual Voice & Document Companion

Built for **PTI AILYMPICS 2026/2027 (Pillar 1: AI Language & Digital Inclusion)** by **Team Infinite Loopers**.

## Features
1. **Multilingual Voice-First Interface**: Supports English, Tamil (தமிழ்), Malay (Bahasa Melayu), Mandarin (中文), and Hindi (हिन्दी) with oversized high-contrast controls and natural Text-to-Speech readout.
2. **Document & Scam Analyzer**: Snap or upload photos of hospital discharge slips, prescriptions, utility bills, or suspicious SMS notices. Powered by `gemini-4-hydrogen` (with built-in smart fallback demo mode when running without an API key) to simplify jargon, extract deadlines, and warn against phishing/scams.
3. **Guided Voice-to-Form Auto-Filler**: Step-by-step spoken Q&A that listens in the user's native language and auto-fills official portal fields live.

## Quick Start
```bash
npm install
cp .env.local.example .env.local
# Add your Gemini API key from https://aistudio.google.com/
npm run dev
```
Open `http://localhost:3000` in Google Chrome.
