import React, { useMemo, useState } from 'react';
import { CheckCircle2, Gauge, Mic, MicOff, Pause, Play, Search, Shuffle, Volume2 } from 'lucide-react';
import vocabData from '../data/vocab-visuals.json';
import TopicIllustration from './TopicIllustration.jsx';
import AnimatedSignAvatar, { detectSignGesture } from './AnimatedSignAvatar.jsx';
import { speakText } from '../utils/speech.js';

const CATEGORY_TABS = [
  { key: 'all', label: 'Semua' },
  { key: 'pilihan', label: 'Bergambar Pilihan' },
  { key: 'benda', label: 'Benda Sehari-hari' },
  { key: 'hsk1', label: 'HSK 1' },
  { key: 'hsk2', label: 'HSK 2' },
  { key: 'hsk3', label: 'HSK 3' },
  { key: 'english', label: 'English' },
];

const PAGE_SIZE = 24;

export default function VocabPracticeView({ uiLang, voiceEnabled }) {
  const [selectedId, setSelectedId] = useState(vocabData[0].id);
  const [practiceLang, setPracticeLang] = useState('id'); // 'id' | 'en' | 'zh'
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [listening, setListening] = useState(false);
  const [heardText, setHeardText] = useState('');
  const [matched, setMatched] = useState(null); // true | false | null
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [signPaused, setSignPaused] = useState(false);
  const [signSlow, setSignSlow] = useState(false);

  const filteredVocab = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return vocabData.filter((v) => {
      const catOk =
        categoryFilter === 'all'
          ? true
          : categoryFilter === 'pilihan'
          ? v.source === 'pilihan'
          : v.category === categoryFilter;
      if (!catOk) return false;
      if (!q) return true;
      return (
        v.idWord.toLowerCase().includes(q) ||
        v.enWord.toLowerCase().includes(q) ||
        (v.zhWord || '').toLowerCase().includes(q) ||
        (v.pinyin || '').toLowerCase().includes(q) ||
        (v.category || '').toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, searchQuery]);

  const item = vocabData.find((v) => v.id === selectedId) || filteredVocab[0] || vocabData[0];

  const targetWord =
    practiceLang === 'en' ? item.enWord : practiceLang === 'zh' ? item.zhWord : item.idWord;
  const targetSyllables =
    practiceLang === 'en' ? item.enSyllables : practiceLang === 'zh' ? item.pinyin : item.idSyllables;

  const handleSelect = (v) => {
    setSelectedId(v.id);
    setHeardText('');
    setMatched(null);
    if (voiceEnabled) {
      const w = practiceLang === 'en' ? v.enWord : practiceLang === 'zh' ? v.zhWord : v.idWord;
      speakText(w, practiceLang);
    }
  };

  const handleRandomWord = () => {
    const pool = filteredVocab.length > 0 ? filteredVocab : vocabData;
    const next = pool[Math.floor(Math.random() * pool.length)];
    if (next) handleSelect(next);
  };

  const handleSpeak = (slow = false) => {
    setSignPaused(false);
    setSignSlow(slow);
    speakText(targetWord, practiceLang, {
      slow,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  };

  const handleSpeakSentence = () => {
    setSignPaused(false);
    const s = item.sentence[practiceLang] || item.sentence.id;
    speakText(s, practiceLang, {
      slow: false,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  };

  const handleMicPractice = () => {
    const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SR) {
      setHeardText('Browser ini belum mendukung cek mikrofon (coba Chrome / Edge).');
      setMatched(null);
      return;
    }

    const rec = new SR();
    rec.lang = practiceLang === 'en' ? 'en-US' : practiceLang === 'zh' ? 'zh-CN' : 'id-ID';
    rec.interimResults = false;
    rec.maxAlternatives = 3;

    setListening(true);
    setHeardText('');
    setMatched(null);

    rec.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript || '';
      setHeardText(transcript);
      const normHeard = transcript.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]/g, '');
      const normTarget = targetWord.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]/g, '');
      const isOk = normHeard.includes(normTarget) || normTarget.includes(normHeard);
      setMatched(isOk);
      if (isOk && voiceEnabled) {
        speakText(practiceLang === 'en' ? 'Great job!' : practiceLang === 'zh' ? '太棒了！' : 'Hebat! Tepat sekali!', practiceLang);
      }
      setListening(false);
    };
    rec.onerror = () => {
      setListening(false);
      setHeardText('Suara belum terdengar jelas, coba lagi ya!');
    };
    rec.onend = () => setListening(false);
    rec.start();
  };

  const visibleItems = filteredVocab.slice(0, visibleCount);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy">Latihan Kata &amp; Ucapan Visual</h1>
          <p className="text-sm text-secondary mt-1">
            Total <strong className="text-navy">{vocabData.length} kosakata</strong> dari paket JSON Tuturnusa (Benda, HSK 1–3, &amp; English) lengkap dengan gerakan isyarat &amp; suara penuntun.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRandomWord}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-orange text-white font-bold text-xs border-2 border-navy hover:opacity-95 transition"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Acak Kata
          </button>
          <div className="inline-flex rounded-full border-2 border-navy p-1 bg-white gap-1">
            {[
              { key: 'id', label: '🇮🇩 Indonesia' },
              { key: 'en', label: '🇬🇧 English' },
              { key: 'zh', label: '🇨🇳 中文' },
            ].map((l) => (
              <button
                key={l.key}
                type="button"
                onClick={() => {
                  setPracticeLang(l.key);
                  setMatched(null);
                  setHeardText('');
                }}
                className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold transition ${
                  practiceLang === l.key ? 'bg-navy text-white' : 'text-navy hover:bg-surface'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Spotlight Card */}
      <div className="rounded-3xl border-2 border-navy bg-white p-5 sm:p-7 mb-6 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Picture + Animated Hand Sign */}
          <div className="lg:col-span-5 flex flex-col items-center gap-4">
            <TopicIllustration
              visual={item.visual}
              label={item.zhWord || item.idWord}
              badge={item.hskLevel ? `HSK ${item.hskLevel}` : item.category}
              size="lg"
              className="shadow-sm"
            />
            <div className="w-full max-w-[270px] space-y-2">
              <AnimatedSignAvatar
                gesture={
                  matched === true
                    ? 'hebat'
                    : detectSignGesture(`${item.idWord} ${item.enWord} ${item.zhWord}`, item.gesture)
                }
                uiLang={uiLang}
                paused={signPaused}
                slow={signSlow}
                speaking={isSpeaking}
                wordLabel={practiceLang === 'en' ? item.enWord : item.idWord}
                defaultMode="ejaan"
              />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSignPaused((p) => !p)}
                  className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full bg-navy text-white text-xs font-bold"
                >
                  {signPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  {signPaused ? 'Putar' : 'Jeda'}
                </button>
                <button
                  type="button"
                  onClick={() => setSignSlow((s) => !s)}
                  className={`flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full border-2 text-xs font-bold ${
                    signSlow ? 'bg-orange text-white border-navy' : 'bg-white text-navy border-navy'
                  }`}
                >
                  <Gauge className="w-3.5 h-3.5" />
                  {signSlow ? 'Pelan' : 'Normal'}
                </button>
              </div>
            </div>
          </div>

          {/* Word, Syllables, Voice Guidance & Mic Check */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-block rounded-full bg-cream border border-orange/40 text-navy text-xs font-bold px-3 py-1 uppercase">
                  {item.category}
                </span>
                {item.subCategory && (
                  <span className="inline-block rounded-full bg-surface border border-navy/15 text-secondary text-xs font-semibold px-3 py-1">
                    {item.subCategory}
                  </span>
                )}
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-navy tracking-tight">
                {targetWord}
              </h2>
              <p className="text-xl font-bold text-orange mt-1">{targetSyllables}</p>
            </div>

            {/* 3-Language Mini Table */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl border border-navy/15 bg-surface p-3 text-center">
                <span className="text-[11px] font-bold text-secondary block">🇮🇩 Indonesia</span>
                <span className="text-sm sm:text-base font-bold text-navy">{item.idWord}</span>
              </div>
              <div className="rounded-2xl border border-navy/15 bg-surface p-3 text-center">
                <span className="text-[11px] font-bold text-secondary block">🇬🇧 English</span>
                <span className="text-sm sm:text-base font-bold text-navy">{item.enWord}</span>
              </div>
              <div className="rounded-2xl border border-navy/15 bg-surface p-3 text-center">
                <span className="text-[11px] font-bold text-secondary block">🇨🇳 Mandarin</span>
                <span className="text-sm sm:text-base font-bold text-navy">{item.zhWord}</span>
                <span className="block text-[11px] text-orange">{item.pinyin}</span>
              </div>
            </div>

            {/* Voice Guidance Controls */}
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => handleSpeak(false)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-navy text-white font-bold text-sm hover:opacity-95 transition"
              >
                <Volume2 className="w-4 h-4 text-orange" />
                Dengar Suara
              </button>
              <button
                type="button"
                onClick={() => handleSpeak(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-navy border-2 border-navy font-bold text-sm hover:bg-surface transition"
              >
                <Volume2 className="w-4 h-4 text-orange" />
                Dengar Pelan
              </button>
              <button
                type="button"
                onClick={handleMicPractice}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-full font-bold text-sm border-2 transition ${
                  listening
                    ? 'bg-red-600 text-white border-red-700 animate-pulse'
                    : 'bg-orange text-white border-navy hover:opacity-95'
                }`}
              >
                {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                {listening ? 'Mendengarkan...' : 'Coba Ucapkan'}
              </button>
            </div>

            {/* Speech Result Feedback */}
            {heardText && (
              <div
                className={`rounded-2xl border-2 px-4 py-3 text-sm font-semibold flex items-center gap-2.5 ${
                  matched === true
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                    : matched === false
                    ? 'border-amber-400 bg-amber-50 text-amber-950'
                    : 'border-navy/20 bg-surface text-navy'
                }`}
              >
                {matched === true && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                <span>
                  Terdengar: <strong>&ldquo;{heardText}&rdquo;</strong>
                  {matched === true && ' — Hebat! Pengucapanmu tepat!'}
                  {matched === false && ' — Hampir pas! Coba dengar pelan lalu ulangi ya.'}
                </span>
              </div>
            )}

            {/* Example Sentence with Voice */}
            <div className="rounded-2xl border-l-4 border-orange bg-cream/60 px-4 py-3.5 flex items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-navy block">Contoh Kalimat</span>
                <p className="text-base font-semibold text-navy mt-0.5">
                  {item.sentence[practiceLang] || item.sentence.id}
                </p>
                {practiceLang !== 'id' && (
                  <p className="text-xs text-secondary mt-1">🇮🇩 {item.sentence.id}</p>
                )}
              </div>
              <button
                type="button"
                onClick={handleSpeakSentence}
                aria-label="Dengar contoh kalimat"
                className="w-11 h-11 rounded-full bg-navy text-white flex items-center justify-center shrink-0 hover:opacity-90"
              >
                <Volume2 className="w-5 h-5 text-orange" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter + Search Bar */}
      <div className="rounded-2xl border-2 border-navy/15 bg-white p-4 mb-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORY_TABS.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => {
                  setCategoryFilter(cat.key);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border-2 transition ${
                  categoryFilter === cat.key
                    ? 'bg-navy text-white border-navy'
                    : 'bg-surface text-navy border-navy/15 hover:border-navy'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Cari kata ID / EN / 中文..."
              className="w-full pl-9 pr-3 py-2 rounded-full border-2 border-navy/25 focus:border-navy focus:outline-none text-xs bg-surface"
            />
          </div>
        </div>
        <p className="text-xs text-secondary">
          Menampilkan <strong className="text-navy">{visibleItems.length}</strong> dari <strong className="text-navy">{filteredVocab.length}</strong> kosakata
        </p>
      </div>

      {/* Visual Word Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {visibleItems.map((v) => {
          const active = v.id === item.id;
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => handleSelect(v)}
              className={`rounded-2xl border-2 p-3 flex flex-col items-center text-center transition ${
                active
                  ? 'border-navy bg-cream/70 shadow-sm'
                  : 'border-navy/15 bg-white hover:border-navy'
              }`}
            >
              <TopicIllustration
                visual={v.visual}
                label={v.zhWord || v.idWord}
                size="sm"
              />
              <span className="mt-2 font-bold text-sm text-navy line-clamp-1">{v.idWord}</span>
              <span className="text-xs text-secondary line-clamp-1">
                {v.enWord} · {v.zhWord}
              </span>
            </button>
          );
        })}
      </div>

      {visibleCount < filteredVocab.length && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="px-6 py-3 rounded-full bg-navy text-white font-bold text-sm hover:opacity-95 transition"
          >
            Tampilkan Lebih Banyak ({filteredVocab.length - visibleCount} lagi)
          </button>
        </div>
      )}
    </div>
  );
}
