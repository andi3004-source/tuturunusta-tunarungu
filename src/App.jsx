import React, { useState } from 'react';
import { BookOpen, Eye, Home, MessageCircle, Mic, Sparkles, Volume2, VolumeX } from 'lucide-react';
import uiData from './data/ui.json';
import ConversationView from './components/ConversationView.jsx';
import BukuSakuView from './components/BukuSakuView.jsx';
import VocabPracticeView from './components/VocabPracticeView.jsx';
import AnimatedExerciseSvg from './components/AnimatedExerciseSvg.jsx';
import TopicIllustration from './components/TopicIllustration.jsx';
import { stopSpeech } from './utils/speech.js';

export default function App() {
  const [tab, setTab] = useState('home'); // 'home' | 'chat' | 'vocab' | 'buku'
  const [uiLang, setUiLang] = useState('id'); // 'id' | 'en' | 'zh'
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const ui = uiData[uiLang] || uiData.id;

  const toggleVoice = () => {
    setVoiceEnabled((prev) => {
      if (prev) stopSpeech();
      return !prev;
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-ink">
      {/* Top Visual Navigation */}
      <header className="sticky top-0 z-20 bg-white border-b-2 border-navy px-4 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setTab('home')}
            className="inline-flex items-center gap-2.5 text-left"
          >
            <span className="w-10 h-10 rounded-xl bg-navy text-white flex items-center justify-center">
              <Eye className="w-6 h-6 text-orange" />
            </span>
            <span>
              <span className="block font-extrabold text-lg text-navy leading-none">{ui.appName}</span>
              <span className="block text-[11px] font-medium text-secondary mt-0.5">{ui.tagline}</span>
            </span>
          </button>

          <nav className="flex flex-wrap items-center gap-1.5" aria-label="Menu utama">
            {[
              { id: 'home', label: ui.navHome, icon: Home },
              { id: 'chat', label: ui.navChat, icon: MessageCircle },
              { id: 'vocab', label: uiLang === 'en' ? 'Word & Speech' : uiLang === 'zh' ? '看图学词' : 'Latihan Kata', icon: Mic },
              { id: 'buku', label: ui.navBuku, icon: BookOpen },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-bold border-2 transition ${
                    active
                      ? 'bg-navy text-white border-navy'
                      : 'bg-white text-navy border-transparent hover:border-navy/25'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Voice Guidance Toggle + Global Language Switcher */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleVoice}
              aria-pressed={voiceEnabled}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border-2 transition ${
                voiceEnabled ? 'bg-cream text-navy border-navy' : 'bg-white text-secondary border-navy/25'
              }`}
            >
              {voiceEnabled ? <Volume2 className="w-4 h-4 text-orange" /> : <VolumeX className="w-4 h-4" />}
              <span>{voiceEnabled ? 'Suara: Nyala' : 'Suara: Mati'}</span>
            </button>
            <div className="inline-flex rounded-full border-2 border-navy p-0.5 bg-surface">
              {[
                { key: 'id', label: 'ID' },
                { key: 'en', label: 'EN' },
                { key: 'zh', label: '中文' },
              ].map((l) => (
                <button
                  key={l.key}
                  type="button"
                  onClick={() => setUiLang(l.key)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold transition ${
                    uiLang === l.key ? 'bg-orange text-white' : 'text-navy hover:bg-white'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {tab === 'home' && (
          <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12">
            {/* Hero */}
            <div className="rounded-3xl border-2 border-navy bg-white p-6 sm:p-10 mb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-sm">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cream border border-orange/40 text-navy text-xs font-bold px-3.5 py-1.5">
                  <Sparkles className="w-4 h-4 text-orange" />
                  50 Obrolan · 700+ Kosakata · 27 Panduan Visual · ID / EN / 中文
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-navy leading-tight">
                  {ui.heroTitle}
                </h1>
                <p className="text-base sm:text-lg text-secondary leading-relaxed">
                  {ui.heroSubtitle}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setTab('chat')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-navy text-white font-bold text-base hover:opacity-95 transition"
                  >
                    <MessageCircle className="w-5 h-5 text-orange" />
                    {ui.cardChatBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('buku')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-navy border-2 border-navy font-bold text-base hover:bg-surface transition"
                  >
                    <BookOpen className="w-5 h-5 text-orange" />
                    {ui.cardBukuBtn}
                  </button>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="rounded-2xl border-2 border-navy/15 overflow-hidden bg-surface p-2">
                  <AnimatedExerciseSvg animKey="s03" alt="Animasi senam visual" />
                </div>
              </div>
            </div>

            {/* 3 Big Visual Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <button
                type="button"
                onClick={() => setTab('chat')}
                className="text-left rounded-3xl border-2 border-navy bg-white p-6 flex flex-col hover:-translate-y-1 hover:shadow-md transition"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-12 h-12 rounded-2xl bg-orange text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-6 h-6" />
                  </span>
                  <h2 className="text-xl font-bold text-navy">{ui.cardChatTitle}</h2>
                </div>
                <p className="text-sm sm:text-base text-secondary flex-1">{ui.cardChatDesc}</p>
                <span className="mt-5 font-bold text-navy inline-flex items-center gap-1">
                  {ui.cardChatBtn} →
                </span>
              </button>

              <button
                type="button"
                onClick={() => setTab('vocab')}
                className="text-left rounded-3xl border-2 border-navy bg-white p-6 flex flex-col hover:-translate-y-1 hover:shadow-md transition"
              >
                <div className="flex items-center gap-3 mb-3">
                  <TopicIllustration visual="apel" size="sm" />
                  <h2 className="text-xl font-bold text-navy">Latihan Kata &amp; Ucapan</h2>
                </div>
                <p className="text-sm sm:text-base text-secondary flex-1">
                  Belajar kata bergambar (Apel, Biru, Nasi, dll.) lengkap dengan gerakan tangan isyarat &amp; suara penuntun.
                </p>
                <span className="mt-5 font-bold text-navy inline-flex items-center gap-1">
                  Mulai Latihan →
                </span>
              </button>

              <button
                type="button"
                onClick={() => setTab('buku')}
                className="text-left rounded-3xl border-2 border-navy bg-white p-6 flex flex-col hover:-translate-y-1 hover:shadow-md transition"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-12 h-12 rounded-2xl bg-navy text-white flex items-center justify-center shrink-0">
                    <BookOpen className="w-6 h-6 text-orange" />
                  </span>
                  <h2 className="text-xl font-bold text-navy">{ui.cardBukuTitle}</h2>
                </div>
                <p className="text-sm sm:text-base text-secondary flex-1">{ui.cardBukuDesc}</p>
                <span className="mt-5 font-bold text-navy inline-flex items-center gap-1">
                  {ui.cardBukuBtn} →
                </span>
              </button>
            </div>
          </div>
        )}

        {tab === 'chat' && <ConversationView ui={ui} uiLang={uiLang} voiceEnabled={voiceEnabled} />}
        {tab === 'vocab' && <VocabPracticeView uiLang={uiLang} voiceEnabled={voiceEnabled} />}
        {tab === 'buku' && <BukuSakuView ui={ui} uiLang={uiLang} />}
      </main>

      <footer className="border-t border-navy/10 bg-white py-4 px-4 text-center text-xs text-secondary">
        Tuturnusa Visual · Versi Khusus Anak Tuna Rungu · 100% Static &amp; Siap Deploy Vercel
      </footer>
    </div>
  );
}
