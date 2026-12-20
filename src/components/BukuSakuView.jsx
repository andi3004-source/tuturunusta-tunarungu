import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, ExternalLink, Film, Gauge, Image as ImageIcon, Pause, Play, Square, Video, Volume2 } from 'lucide-react';
import senamData from '../data/buku-saku-senam.json';
import mandiriData from '../data/buku-saku-mandiri.json';
import AnimatedExerciseSvg from './AnimatedExerciseSvg.jsx';
import MandiriAnimatedStage from './MandiriAnimatedStage.jsx';
import BukuSakuStepVisual from './BukuSakuStepVisual.jsx';
import { speakText, stopSpeech } from '../utils/speech.js';

function getRealImageUrl(book, number) {
  const pad = String(number).padStart(2, '0');
  if (book === 'senam') {
    return `/images/buku-saku/buku-saku-senam-dasar/${pad}.jpg`;
  }
  return `/images/buku-saku/real/m${pad}.jpg`;
}

const REAL_PHOTO_PINS = {
  m01: [
    { top: '34%', left: '50%', text: '↑ Bulu Sikat ke Atas' },
    { top: '52%', left: '34%', text: '✋ Telunjuk Patokan' },
    { top: '36%', left: '58%', text: '● Odol Seukuran Biji Jagung' },
  ],
  m02: [
    { top: '28%', left: '52%', text: '🟠 Karet Gelang di Leher = Sampo' },
    { top: '60%', left: '30%', text: 'Kiri: Sabun Polos · Kanan: Sampo' },
  ],
  m03: [
    { top: '35%', left: '48%', text: '💧 Cek Air Dingin Dulu' },
    { top: '62%', left: '52%', text: '✋ Tes Pakai Punggung Tangan' },
  ],
  m05: [
    { top: '26%', left: '62%', text: '✋ Telunjuk 2 cm di Bibir Gelas' },
    { top: '48%', left: '38%', text: '🛑 Berhenti Saat Air Sentuh Jari' },
  ],
  m06: [
    { top: '16%', left: '50%', text: '12 · Lauk' },
    { top: '76%', left: '50%', text: '6 · Nasi' },
    { top: '46%', left: '18%', text: '9 · Sayur' },
    { top: '46%', left: '82%', text: '3 · Sayur' },
    { top: '18%', left: '84%', text: '2 · Gelas' },
  ],
  m08: [
    { top: '34%', left: '50%', text: '☝️ Air = 1 Ruas Jari Telunjuk' },
    { top: '68%', left: '66%', text: '🔘 Tekan COOK (Tangan Kering)' },
  ],
  m09: [
    { top: '22%', left: '50%', text: '🏷️ Raba Label Belakang Kerah' },
    { top: '56%', left: '50%', text: '🔘 Kancing Berurutan' },
  ],
  m12: [
    { top: '24%', left: '22%', text: '✋ Raba Garis Timbul Tepi' },
    { top: '56%', left: '72%', text: '📏 Bandingkan Panjang Uang' },
  ],
  m14: [
    { top: '38%', left: '46%', text: '✋ Pegang Susuran Tangga' },
    { top: '64%', left: '32%', text: '👣 Cek Tepi Tangga & Hitung' },
  ],
  m15: [
    { top: '28%', left: '36%', text: '☀️ Pagi · Siang · Malam' },
    { top: '62%', left: '62%', text: '✋ Tuang ke Telapak Tangan' },
  ],
};

export default function BukuSakuView({ ui, uiLang }) {
  const [book, setBook] = useState('senam'); // 'senam' | 'mandiri'
  const [selectedId, setSelectedId] = useState(null);
  const [contentLang, setContentLang] = useState(uiLang || 'id');
  const [visualMode, setVisualMode] = useState('both'); // 'anim' | 'real' | 'both'
  const [paused, setPaused] = useState(false);
  const [slow, setSlow] = useState(false);
  const [doneSteps, setDoneSteps] = useState({});
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [guiding, setGuiding] = useState(false);
  const [hasLocalVideo, setHasLocalVideo] = useState(true);
  const videoRef = useRef(null);
  const guideRunIdRef = useRef(0);

  const items = book === 'senam' ? senamData : mandiriData;
  const selected = items.find((i) => i.id === selectedId) || null;

  useEffect(() => {
    setHasLocalVideo(true);
  }, [selectedId, book]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.playbackRate = slow ? 0.55 : 1.0;
    if (paused) v.pause();
    else v.play().catch(() => {});
  }, [paused, slow, visualMode, selectedId]);

  const stopGuide = () => {
    guideRunIdRef.current += 1;
    setGuiding(false);
    stopSpeech();
  };

  useEffect(() => {
    return () => {
      guideRunIdRef.current += 1;
      stopSpeech();
    };
  }, []);

  const startGuidedInstructor = (chapter, lang, startIdx = 0) => {
    const tr = chapter.translations[lang] || chapter.translations.id;
    const steps = chapter.steps_id || [];
    const runId = ++guideRunIdRef.current;
    setGuiding(true);
    setPaused(false);
    setActiveStepIdx(startIdx);

    const speakStep = (idx) => {
      if (guideRunIdRef.current !== runId) return;
      if (idx >= steps.length) {
        setGuiding(false);
        return;
      }
      setActiveStepIdx(idx);
      const textToRead =
        lang === 'id'
          ? `Langkah ${idx + 1}. ${steps[idx]}`
          : idx === 0
          ? `${tr.judul}. ${tr.ringkasan} ${tr.petunjuk}`
          : `${tr.petunjuk}`;
      speakText(textToRead, lang, {
        slow,
        onEnd: () => {
          if (guideRunIdRef.current !== runId) return;
          if (lang !== 'id' && idx === 0) {
            setGuiding(false);
            return;
          }
          setTimeout(() => speakStep(idx + 1), 450);
        },
      });
    };

    if (startIdx === 0 && lang === 'id') {
      speakText(`${tr.judul}. ${tr.ringkasan}`, 'id', {
        slow,
        onEnd: () => {
          if (guideRunIdRef.current !== runId) return;
          setTimeout(() => speakStep(0), 400);
        },
      });
    } else {
      speakStep(startIdx);
    }
  };

  const toggleStepDone = (chapterId, stepIdx) => {
    const key = `${chapterId}_${stepIdx}`;
    setDoneSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (selected) {
    const tr = selected.translations[contentLang] || selected.translations.id;
    const alt = selected.alt[contentLang] || selected.alt.id;
    const realImgUrl = getRealImageUrl(book, selected.number);

    return (
      <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8">
        <button
          type="button"
          onClick={() => {
            stopGuide();
            setSelectedId(null);
          }}
          className="inline-flex items-center gap-2 text-navy font-bold text-sm mb-5 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          {ui.bukuBack}
        </button>

        <div className="rounded-3xl border-2 border-navy bg-white p-5 sm:p-7 space-y-6 shadow-sm">
          {/* Top Bar: Title + 3-Language Switcher */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-orange text-white text-xs font-bold px-3 py-1 mb-2">
                #{selected.number} · {selected.fokus}
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-navy leading-tight">{tr.judul}</h1>
            </div>
            <div className="inline-flex rounded-full border-2 border-navy p-1 bg-surface gap-1">
              {[
                { key: 'id', label: 'ID' },
                { key: 'en', label: 'EN' },
                { key: 'zh', label: '中文' },
              ].map((l) => (
                <button
                  key={l.key}
                  type="button"
                  onClick={() => setContentLang(l.key)}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-bold transition ${
                    contentLang === l.key ? 'bg-navy text-white' : 'text-navy hover:bg-white'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Visual Stage: Animated + Real Visual Reference */}
          <div className="rounded-2xl border-2 border-navy/15 bg-surface p-3 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-navy">
                Visual Panduan Gerakan &amp; Contoh Real
              </span>
              <div className="inline-flex rounded-full border border-navy/25 bg-white p-0.5 text-xs font-bold">
                {[
                  { key: 'both', label: 'Animasi + Real' },
                  { key: 'video', label: 'Video Orang Asli' },
                  { key: 'real', label: 'Foto Real' },
                  { key: 'anim', label: 'Animasi' },
                ].map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setVisualMode(m.key)}
                    className={`px-3 py-1 rounded-full transition ${
                      visualMode === m.key ? 'bg-navy text-white' : 'text-navy hover:bg-surface'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className={`grid gap-4 ${visualMode === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
              {visualMode === 'video' && (
                <div className="rounded-2xl border border-navy/15 bg-white p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-navy">
                      <Video className="w-4 h-4 text-orange" />
                      Video Demonstrasi Orang Asli ({selected.id}.mp4)
                    </span>
                    <a
                      href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`cara ${tr.judul} mandiri tutorial`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cream border border-navy/20 text-xs font-bold text-navy hover:bg-orange hover:text-white transition"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Tonton Contoh di YouTube
                    </a>
                  </div>
                  {hasLocalVideo ? (
                    <div className="relative rounded-xl overflow-hidden bg-black border border-navy/15">
                      <video
                        ref={videoRef}
                        src={`/videos/buku-saku/${selected.id}.mp4`}
                        autoPlay
                        loop
                        muted
                        playsInline
                        controls
                        onError={() => setHasLocalVideo(false)}
                        className="w-full max-h-[340px] object-contain mx-auto"
                      />
                    </div>
                  ) : (
                    <div className="rounded-xl border-2 border-dashed border-navy/25 bg-surface p-5 text-center space-y-2.5">
                      <p className="text-sm font-bold text-navy">
                        File video orang asli belum dipasang: <code className="bg-white px-2 py-0.5 rounded border text-orange">public/videos/buku-saku/{selected.id}.mp4</code>
                      </p>
                      <p className="text-xs text-secondary max-w-md mx-auto leading-relaxed">
                        Rekam video pendek 10–15 detik dengan HP sesuai langkah di bawah lalu simpan dengan nama <strong>{selected.id}.mp4</strong> di folder tersebut — pemutar ini otomatis memutarnya dengan mode Jeda &amp; Pelan (0.5x) sinkron dengan instruktur suara.
                      </p>
                      <div className="pt-1 flex flex-wrap justify-center gap-2">
                        <a
                          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`cara ${tr.judul} tutorial`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-navy text-white text-xs font-bold hover:opacity-95"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-orange" />
                          Buka Video Demo Orang Asli di YouTube
                        </a>
                        <button
                          type="button"
                          onClick={() => setVisualMode('both')}
                          className="px-4 py-2 rounded-full bg-white text-navy border-2 border-navy text-xs font-bold hover:bg-cream"
                        >
                          Kembali ke Animasi + Foto Real
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {(visualMode === 'both' || visualMode === 'anim') && (
                <div className="rounded-2xl border border-navy/15 bg-white p-3 flex flex-col">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-orange mb-2">
                    <Film className="w-3.5 h-3.5" />
                    {book === 'mandiri'
                      ? `Animasi Instruksi · Langkah ${activeStepIdx + 1}/${selected.steps_id?.length || 1}`
                      : 'Animasi Gerakan'}
                  </span>
                  {book === 'mandiri' ? (
                    <MandiriAnimatedStage
                      animKey={selected.animKey}
                      stepIdx={activeStepIdx}
                      stepText={selected.steps_id?.[activeStepIdx] || ''}
                      paused={paused}
                      slow={slow}
                    />
                  ) : (
                    <AnimatedExerciseSvg
                      animKey={selected.animKey}
                      alt={alt}
                      paused={paused}
                      slow={slow}
                      className="max-w-md mx-auto w-full"
                    />
                  )}
                </div>
              )}

              {(visualMode === 'both' || visualMode === 'real') && (
                <div className={`rounded-2xl border border-navy/15 bg-white p-3 flex flex-col ${paused ? 'anim-paused' : ''} ${slow ? 'anim-slow' : ''}`}>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-navy">
                      <ImageIcon className="w-3.5 h-3.5 text-orange" />
                      Visual Tata Cara Real (Bergerak)
                    </span>
                    {guiding && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-orange text-white text-[10px] font-bold px-2 py-0.5 animate-pulse">
                        Instruktur Aktif
                      </span>
                    )}
                  </div>
                  <div className="relative flex-1 flex items-center justify-center rounded-xl overflow-hidden bg-surface border border-navy/10 min-h-[240px]">
                    <img
                      src={realImgUrl}
                      alt={alt}
                      className={`w-full h-full max-h-[280px] object-cover ${
                        book === 'senam' ? 'anim-real-sway' : 'anim-real-breathe'
                      }`}
                    />
                    {/* Real-photo animated instructional callout pins */}
                    {(REAL_PHOTO_PINS[selected.id] || []).map((pin, pIdx) => (
                      <span
                        key={pIdx}
                        style={{ top: pin.top, left: pin.left }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full bg-orange/95 text-white text-[10px] font-extrabold border-2 border-white shadow-md whitespace-nowrap pointer-events-none anim-pulse-soft"
                      >
                        {pin.text}
                      </span>
                    ))}
                    {selected.steps_id?.[activeStepIdx] && (
                      <div className="absolute bottom-2 left-2 right-2 rounded-xl bg-navy/90 text-white px-3 py-2 text-[11px] leading-snug backdrop-blur-sm">
                        <span className="font-extrabold text-orange mr-1.5">
                          Langkah {activeStepIdx + 1}/{selected.steps_id.length}:
                        </span>
                        <span className="line-clamp-2">{selected.steps_id[activeStepIdx]}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Step Selector Pills so user can switch animated step directly */}
            {selected.steps_id?.length > 1 && (
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                {selected.steps_id.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`px-3 py-1 rounded-full text-xs font-bold border-2 transition ${
                      activeStepIdx === idx
                        ? 'bg-orange text-white border-navy'
                        : 'bg-white text-navy border-navy/20 hover:border-navy'
                    }`}
                  >
                    Langkah {idx + 1}
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-navy text-white font-bold text-sm hover:opacity-95 transition"
              >
                {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                {paused ? ui.bukuPlay : ui.bukuPause}
              </button>
              <button
                type="button"
                onClick={() => setSlow((s) => !s)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border-2 font-bold text-sm transition ${
                  slow ? 'bg-orange text-white border-navy' : 'bg-white text-navy border-navy'
                }`}
              >
                <Gauge className="w-4 h-4" />
                {slow ? ui.bukuSlow : ui.bukuNormal}
              </button>
              {guiding ? (
                <button
                  type="button"
                  onClick={stopGuide}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-red-600 text-white border-2 border-red-700 font-bold text-sm hover:opacity-95 transition"
                >
                  <Square className="w-4 h-4" />
                  Stop Instruktur
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => startGuidedInstructor(selected, contentLang, 0)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-orange text-white border-2 border-navy font-bold text-sm hover:opacity-95 transition"
                >
                  <Volume2 className="w-4 h-4" />
                  Ikuti Instruktur ({contentLang.toUpperCase()})
                </button>
              )}
            </div>
          </div>

          {/* 3 Visual Quick Facts */}
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl border border-navy/15 bg-surface px-4 py-3">
              <dt className="text-xs font-bold uppercase tracking-wide text-secondary">{ui.bukuPosition}</dt>
              <dd className="text-base font-bold text-navy mt-0.5">{selected.posisi}</dd>
            </div>
            <div className="rounded-2xl border border-navy/15 bg-surface px-4 py-3">
              <dt className="text-xs font-bold uppercase tracking-wide text-secondary">{ui.bukuCount}</dt>
              <dd className="text-base font-bold text-navy mt-0.5">{selected.hitungan}</dd>
            </div>
            <div className="rounded-2xl border border-navy/15 bg-surface px-4 py-3">
              <dt className="text-xs font-bold uppercase tracking-wide text-secondary">{ui.bukuFocus}</dt>
              <dd className="text-base font-bold text-navy mt-0.5">{selected.fokus}</dd>
            </div>
          </dl>

          {/* Translated Summary */}
          <div className="rounded-2xl border-l-4 border-orange bg-cream/70 px-5 py-4">
            <p className="text-base sm:text-lg font-semibold text-navy leading-relaxed">{tr.ringkasan}</p>
            <p className="text-sm font-bold text-orange mt-2">💡 {tr.petunjuk}</p>
          </div>

          {/* Numbered Steps — EVERY step has its own real visual demonstration */}
          {selected.steps_id?.length > 0 && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h2 className="text-lg font-bold text-navy">{ui.bukuSteps}</h2>
                <span className="text-xs font-semibold text-secondary">
                  Setiap tata cara dilengkapi visual langkah &amp; audio penuntun
                </span>
              </div>
              <ol className="space-y-3.5">
                {selected.steps_id.map((step, i) => {
                  const isChecked = !!doneSteps[`${selected.id}_${i}`];
                  return (
                    <li
                      key={i}
                      className={`flex flex-col sm:flex-row items-start gap-4 rounded-2xl border-2 p-4 transition ${
                        isChecked
                          ? 'border-emerald-500 bg-emerald-50/50'
                          : 'border-navy/15 bg-surface'
                      }`}
                    >
                      {/* Step-specific real visual */}
                      <BukuSakuStepVisual
                        animKey={selected.animKey}
                        stepText={step}
                        stepIndex={i}
                        paused={paused}
                        slow={slow}
                        active={activeStepIdx === i}
                      />

                      {/* Step text + controls */}
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2">
                            <span
                              className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                                isChecked ? 'bg-emerald-600 text-white' : 'bg-navy text-white'
                              }`}
                            >
                              {i + 1}
                            </span>
                            <span className="text-xs font-extrabold uppercase tracking-wider text-navy">
                              Tata Cara #{i + 1} dari {selected.steps_id.length}
                            </span>
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setActiveStepIdx(i);
                                speakText(`Langkah ${i + 1}. ${step}`, 'id', { slow });
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-navy/20 text-xs font-bold text-navy hover:bg-cream"
                            >
                              <Volume2 className="w-3.5 h-3.5 text-orange" />
                              Dengar
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleStepDone(selected.id, i)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border transition ${
                                isChecked
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'bg-white text-navy border-navy/20 hover:border-navy'
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {isChecked ? 'Selesai' : 'Tandai'}
                            </button>
                          </div>
                        </div>
                        <p className="text-sm sm:text-base text-ink leading-relaxed font-medium">
                          {step}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-navy">{ui.bukuTitle}</h1>
        <div className="inline-flex rounded-full border-2 border-navy p-1 bg-white gap-1">
          <button
            type="button"
            onClick={() => setBook('senam')}
            className={`px-4 py-2 rounded-full text-sm font-bold transition ${
              book === 'senam' ? 'bg-navy text-white' : 'text-navy hover:bg-surface'
            }`}
          >
            🤸 {ui.bukuSenam}
          </button>
          <button
            type="button"
            onClick={() => setBook('mandiri')}
            className={`px-4 py-2 rounded-full text-sm font-bold transition ${
              book === 'mandiri' ? 'bg-navy text-white' : 'text-navy hover:bg-surface'
            }`}
          >
            🌟 {ui.bukuMandiri}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => {
          const tr = item.translations[uiLang] || item.translations.id;
          const thumbUrl = getRealImageUrl(book, item.number);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setContentLang(uiLang || 'id');
                setPaused(false);
                setActiveStepIdx(0);
                setSelectedId(item.id);
              }}
              className="text-left rounded-3xl border-2 border-navy bg-white p-4 flex flex-col hover:-translate-y-0.5 hover:shadow-md transition"
            >
              <div className="relative mb-3 rounded-2xl overflow-hidden border border-navy/10 bg-surface aspect-[4/3] flex items-center justify-center">
                <img
                  src={thumbUrl}
                  alt={tr.judul}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-navy text-white text-xs font-bold">
                  #{item.number}
                </span>
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-white/95 border border-navy/15 text-[10px] font-bold text-navy">
                  {item.steps_id?.length || 0} langkah visual
                </span>
              </div>
              <h2 className="text-lg font-bold text-navy leading-snug">{tr.judul}</h2>
              <p className="text-xs font-semibold text-orange mt-1">{item.hitungan}</p>
              <p className="text-sm text-secondary mt-1.5 line-clamp-2">{tr.ringkasan}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
