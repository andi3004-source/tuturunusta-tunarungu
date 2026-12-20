import React, { useMemo, useState } from 'react';
import { CheckCircle2, Gauge, Pause, Play, RotateCcw, Send, Shuffle, Sparkles, AlertCircle, Volume2 } from 'lucide-react';
import conversationData from '../data/conversations.json';
import AnimatedSignAvatar, { detectSignGesture } from './AnimatedSignAvatar.jsx';
import TopicIllustration, { detectVisualFromText } from './TopicIllustration.jsx';
import { speakText } from '../utils/speech.js';

function AiAvatar({ mood = 'happy' }) {
  const face = mood === 'celebrate' ? '🥳' : mood === 'curious' ? '🤔' : '😊';
  return (
    <div
      className="w-11 h-11 rounded-2xl bg-orange/15 border-2 border-navy flex items-center justify-center text-2xl shrink-0"
      aria-hidden="true"
    >
      {face}
    </div>
  );
}

export default function ConversationView({ ui, uiLang, voiceEnabled }) {
  const { scenarios, conversations } = conversationData;
  const [scenarioFilter, setScenarioFilter] = useState('all');
  const [targetLang, setTargetLang] = useState('zh'); // 'zh' | 'en'
  const [activeId, setActiveId] = useState(conversations[0].id);
  const [stepIdx, setStepIdx] = useState(0);
  const [history, setHistory] = useState([]);
  const [wrongFeedback, setWrongFeedback] = useState(null);
  const [customInput, setCustomInput] = useState('');
  const [completedIds, setCompletedIds] = useState([]);
  const [signPaused, setSignPaused] = useState(false);
  const [signSlow, setSignSlow] = useState(false);
  const [signPracticed, setSignPracticed] = useState(false);
  const [hoveredOpt, setHoveredOpt] = useState(null);

  const pool = useMemo(
    () => (scenarioFilter === 'all' ? conversations : conversations.filter((c) => c.scenario === scenarioFilter)),
    [scenarioFilter, conversations]
  );

  const activeConv = useMemo(
    () => conversations.find((c) => c.id === activeId) || pool[0] || conversations[0],
    [activeId, conversations, pool]
  );

  const activeScenario = useMemo(
    () => scenarios.find((s) => s.key === activeConv.scenario) || scenarios[0],
    [activeConv, scenarios]
  );

  const isDone = stepIdx >= activeConv.steps.length;
  const currentStep = !isDone ? activeConv.steps[stepIdx] : null;
  const activePromptText = hoveredOpt
    ? `${hoveredOpt.id} ${hoveredOpt.en}`
    : currentStep
    ? `${currentStep.ai.id} ${currentStep.ai.en}`
    : '';
  const activeGesture = isDone
    ? 'hebat'
    : wrongFeedback
    ? 'coba_lagi'
    : detectSignGesture(activePromptText, activeConv.scenario);
  const activeWordLabel = useMemo(() => {
    const raw = hoveredOpt ? hoveredOpt.id : currentStep ? currentStep.ai.id : activeConv.title.id;
    const words = String(raw || '')
      .replace(/[^a-zA-Z\s]/g, ' ')
      .trim()
      .split(/\s+/)
      .filter((w) => w.length >= 3);
    return words[words.length - 1] || words[0] || '';
  }, [hoveredOpt, currentStep, activeConv.title.id]);

  const startConversation = (conv) => {
    setActiveId(conv.id);
    setStepIdx(0);
    setHistory([]);
    setWrongFeedback(null);
    setCustomInput('');
    setSignPracticed(false);
    setHoveredOpt(null);
  };

  const pickRandom = (customPool = pool) => {
    const candidates = customPool.filter((c) => c.id !== activeConv.id);
    const list = candidates.length > 0 ? candidates : customPool;
    const next = list[Math.floor(Math.random() * list.length)];
    if (next) startConversation(next);
  };

  const handleSelectFilter = (key) => {
    setScenarioFilter(key);
    const nextPool = key === 'all' ? conversations : conversations.filter((c) => c.scenario === key);
    if (nextPool.length > 0 && !nextPool.some((c) => c.id === activeId)) {
      startConversation(nextPool[0]);
    }
  };

  const handleOptionClick = (opt) => {
    if (!opt.correct) {
      setWrongFeedback(opt.feedback[uiLang] || opt.feedback.id);
      if (voiceEnabled) speakText(opt.feedback[uiLang] || opt.feedback.id, uiLang);
      return;
    }

    if (voiceEnabled) {
      speakText(targetLang === 'zh' ? opt.zh : opt.en, targetLang);
    }

    setWrongFeedback(null);
    const nextHistory = [
      ...history,
      { role: 'ai', data: currentStep.ai },
      { role: 'user', data: opt, feedback: opt.feedback },
    ];
    setHistory(nextHistory);

    const nextStep = stepIdx + 1;
    setStepIdx(nextStep);
    setSignPracticed(false);
    setHoveredOpt(null);
    if (nextStep >= activeConv.steps.length && !completedIds.includes(activeConv.id)) {
      setCompletedIds((prev) => [...prev, activeConv.id]);
    }
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    const text = customInput.trim();
    if (!text || isDone) return;
    setWrongFeedback(null);
    const nextHistory = [
      ...history,
      { role: 'ai', data: currentStep.ai },
      {
        role: 'user',
        data: { id: text, en: text, zh: text, pinyin: '' },
        feedback: {
          id: 'Bagus! Kamu berani menulis jawaban sendiri.',
          en: 'Great job typing your own reply!',
          zh: '真棒！你勇敢地写出了自己的回答！',
        },
      },
    ];
    setHistory(nextHistory);
    setCustomInput('');
    const nextStep = stepIdx + 1;
    setStepIdx(nextStep);
    setSignPracticed(false);
    setHoveredOpt(null);
    if (nextStep >= activeConv.steps.length && !completedIds.includes(activeConv.id)) {
      setCompletedIds((prev) => [...prev, activeConv.id]);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 sm:py-8">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy">{ui.chatTitle}</h1>
          <p className="text-sm text-secondary mt-1">
            Obrolan #{activeConv.number} / 50 · Selesai: <strong className="text-navy">{completedIds.length}</strong>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border-2 border-navy p-1 bg-white">
            <button
              type="button"
              onClick={() => setTargetLang('zh')}
              className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition ${
                targetLang === 'zh' ? 'bg-navy text-white' : 'text-navy hover:bg-surface'
              }`}
            >
              中文 Mandarin
            </button>
            <button
              type="button"
              onClick={() => setTargetLang('en')}
              className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition ${
                targetLang === 'en' ? 'bg-navy text-white' : 'text-navy hover:bg-surface'
              }`}
            >
              EN English
            </button>
          </div>
          <button
            type="button"
            onClick={() => pickRandom()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-orange text-white font-bold text-sm border-2 border-navy hover:opacity-95 transition"
          >
            <Shuffle className="w-4 h-4" />
            {ui.chatRandom}
          </button>
        </div>
      </div>

      {/* Scenario Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Pilih situasi">
        <button
          type="button"
          onClick={() => handleSelectFilter('all')}
          className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition ${
            scenarioFilter === 'all'
              ? 'bg-navy text-white border-navy'
              : 'bg-white text-navy border-navy/25 hover:border-navy'
          }`}
        >
          ✨ {ui.chatAllScenarios}
        </button>
        {scenarios.map((sc) => (
          <button
            key={sc.key}
            type="button"
            onClick={() => handleSelectFilter(sc.key)}
            className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition ${
              scenarioFilter === sc.key
                ? 'bg-navy text-white border-navy'
                : 'bg-white text-navy border-navy/25 hover:border-navy'
            }`}
          >
            {sc.emoji} {sc.label[uiLang] || sc.label.id}
          </button>
        ))}
      </div>

      {/* Active Dialogue Card + Animated Sign Language Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left/Top: Animated Deaf Hand-Sign Character */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-3xl border-2 border-navy bg-white p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-navy">
              👋 Gerakan Isyarat
            </span>
            <span className="text-[11px] font-semibold text-orange bg-cream border border-orange/30 rounded-full px-2.5 py-0.5">
              {activeScenario.emoji} {activeScenario.label[uiLang] || activeScenario.label.id}
            </span>
          </div>
          <AnimatedSignAvatar
            gesture={activeGesture}
            uiLang={uiLang}
            paused={signPaused}
            slow={signSlow}
            wordLabel={activeWordLabel}
            defaultMode="kata"
          />
          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setSignPaused((p) => !p)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-navy text-white text-xs font-bold hover:opacity-95 transition"
            >
              {signPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              {signPaused ? ui.bukuPlay : ui.bukuPause}
            </button>
            <button
              type="button"
              onClick={() => setSignSlow((s) => !s)}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full border-2 text-xs font-bold transition ${
                signSlow ? 'bg-orange text-white border-navy' : 'bg-white text-navy border-navy'
              }`}
            >
              <Gauge className="w-3.5 h-3.5" />
              {signSlow ? ui.bukuSlow : ui.bukuNormal}
            </button>
          </div>
          <button
            type="button"
            onClick={() => setSignPracticed((p) => !p)}
            className={`w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-2xl border-2 text-xs font-bold transition ${
              signPracticed
                ? 'bg-emerald-600 text-white border-emerald-700'
                : 'bg-cream text-navy border-navy/25 hover:border-navy'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {signPracticed ? 'Sudah Tirukan Isyarat Ini!' : 'Tandai Sudah Tirukan Isyarat'}
          </button>
          <p className="text-[11px] text-secondary text-center leading-snug">
            Arahkan kursor ke pilihan jawaban di kanan untuk melihat gerakan tangan isyaratnya di sini.
          </p>
        </aside>

        {/* Right: Active Dialogue Card */}
        <div className="lg:col-span-8 rounded-3xl border-2 border-navy bg-white overflow-hidden shadow-sm">
        {/* Scene Banner */}
        <div className="bg-navy text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center text-2xl">
              {activeScenario.emoji}
            </span>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-orange">
                {activeScenario.label[uiLang] || activeScenario.label.id} · #{activeConv.number}
              </span>
              <h2 className="text-lg sm:text-xl font-bold leading-snug">
                {activeConv.title[uiLang] || activeConv.title.id}
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {activeConv.steps.map((_, idx) => (
              <span
                key={idx}
                className={`h-3 w-8 rounded-full transition ${
                  idx < stepIdx ? 'bg-emerald-400' : idx === stepIdx ? 'bg-orange' : 'bg-white/25'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Chat Log */}
        <div className="p-5 sm:p-6 space-y-4 bg-surface/60 min-h-[260px]">
          {history.map((item, idx) =>
            item.role === 'ai' ? (
              <div key={idx} className="flex items-start gap-3">
                <AiAvatar mood={item.data.mood} />
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm border-2 border-navy bg-white px-4 py-3">
                  <p className="text-base sm:text-lg font-bold text-navy">
                    {targetLang === 'zh' ? item.data.zh : item.data.en}
                  </p>
                  {targetLang === 'zh' && item.data.pinyin && (
                    <p className="text-xs font-medium text-orange mt-0.5">{item.data.pinyin}</p>
                  )}
                  <p className="text-sm text-secondary mt-2 pt-2 border-t border-slate-100">
                    🇮🇩 {item.data.id}
                  </p>
                </div>
              </div>
            ) : (
              <div key={idx} className="flex flex-col items-end gap-1.5">
                <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-navy text-white px-4 py-3 flex items-center gap-3">
                  <TopicIllustration
                    visual={detectVisualFromText(`${item.data.id} ${item.data.en}`, activeConv.scenario)}
                    size="sm"
                    className="bg-white"
                  />
                  <div>
                    <p className="text-base font-semibold">
                      {targetLang === 'zh' ? item.data.zh : item.data.en}
                    </p>
                    {targetLang === 'zh' && item.data.pinyin && (
                      <p className="text-xs text-orange-200 mt-0.5">{item.data.pinyin}</p>
                    )}
                    <p className="text-xs text-white/80 mt-1.5">🇮🇩 {item.data.id}</p>
                  </div>
                </div>
                {item.feedback && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {item.feedback[uiLang] || item.feedback.id}
                  </span>
                )}
              </div>
            )
          )}

          {/* Current AI Prompt */}
          {currentStep && (
            <div className="flex items-start gap-3">
              <AiAvatar mood={currentStep.ai.mood} />
              <div className="max-w-[88%] rounded-2xl rounded-tl-sm border-2 border-navy bg-white px-4 py-3.5 shadow-sm">
                <div className="flex items-start gap-3">
                  <TopicIllustration
                    visual={detectVisualFromText(`${currentStep.ai.id} ${currentStep.ai.en}`, activeConv.scenario)}
                    size="sm"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-orange">
                        Teman Visual
                      </span>
                      <button
                        type="button"
                        onClick={() => speakText(targetLang === 'zh' ? currentStep.ai.zh : currentStep.ai.en, targetLang)}
                        className="inline-flex items-center gap-1 rounded-full bg-surface border border-navy/20 px-2.5 py-0.5 text-xs font-bold text-navy hover:bg-cream"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-orange" />
                        Dengar
                      </button>
                    </div>
                    <p className="text-lg sm:text-xl font-bold text-navy leading-snug">
                      {targetLang === 'zh' ? currentStep.ai.zh : currentStep.ai.en}
                    </p>
                    {targetLang === 'zh' && currentStep.ai.pinyin && (
                      <p className="text-sm font-medium text-orange mt-1">{currentStep.ai.pinyin}</p>
                    )}
                  </div>
                </div>
                <div className="mt-2.5 rounded-xl border-l-4 border-orange bg-surface px-3 py-2 text-sm text-ink flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-navy block">{ui.translationLabel}</span>
                    {currentStep.ai.id}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(currentStep.ai.id, 'id')}
                    aria-label="Dengar terjemahan Indonesia"
                    className="p-1.5 rounded-full hover:bg-white text-navy shrink-0"
                  >
                    <Volume2 className="w-4 h-4 text-navy" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Completed Celebration Card */}
          {isDone && (
            <div className="rounded-2xl border-2 border-emerald-600 bg-emerald-50 p-5 text-center space-y-3">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-600 text-white mx-auto">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-emerald-950">{ui.chatDoneTitle}</h3>
              <p className="text-sm text-emerald-900">{ui.chatDoneDesc}</p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => pickRandom()}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-navy text-white font-bold text-sm hover:opacity-95 transition"
                >
                  <Shuffle className="w-4 h-4" />
                  {ui.chatNextRandom}
                </button>
                <button
                  type="button"
                  onClick={() => startConversation(activeConv)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-navy border-2 border-navy font-bold text-sm hover:bg-surface transition"
                >
                  <RotateCcw className="w-4 h-4" />
                  {ui.chatRestart}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Interactive Reply Area */}
        {currentStep && (
          <div className="p-5 sm:p-6 border-t-2 border-navy/10 bg-white space-y-4">
            {/* Hand-Sign Instructor Sync Indicator */}
            <div
              className={`rounded-2xl border-2 px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-bold transition ${
                signPracticed
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                  : 'border-navy/15 bg-cream/60 text-navy'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                {signPracticed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <span className="w-2.5 h-2.5 rounded-full bg-orange animate-pulse shrink-0" />
                )}
                {signPracticed
                  ? 'Hebat! Kamu sudah menirukan gerakan tangan penuntun di kiri — silakan pilih jawaban.'
                  : 'Ikuti gerakan tangan instruktur di kiri sambil memilih balasan percakapan.'}
              </span>
            </div>

            {wrongFeedback && (
              <div className="flex items-center gap-2.5 rounded-xl border-2 border-amber-400 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-950">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                <span>{wrongFeedback}</span>
              </div>
            )}

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-navy mb-2.5">{ui.chatChooseReply}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentStep.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onMouseEnter={() => setHoveredOpt(opt)}
                    onMouseLeave={() => setHoveredOpt(null)}
                    onFocus={() => setHoveredOpt(opt)}
                    onClick={() => handleOptionClick(opt)}
                    className="text-left rounded-2xl border-2 border-navy/25 hover:border-navy hover:bg-cream/60 bg-surface px-3.5 py-3 transition flex items-center gap-3"
                  >
                    <TopicIllustration
                      visual={detectVisualFromText(`${opt.id} ${opt.en}`, activeConv.scenario)}
                      size="sm"
                    />
                    <span className="flex-1 min-w-0">
                      <span className="block text-base font-bold text-navy">
                        {targetLang === 'zh' ? opt.zh : opt.en}
                      </span>
                      {targetLang === 'zh' && opt.pinyin && (
                        <span className="block text-xs font-medium text-orange mt-0.5">{opt.pinyin}</span>
                      )}
                      <span className="block text-sm text-secondary mt-1">🇮🇩 {opt.id}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleCustomSubmit} className="flex gap-2 pt-2 border-t border-slate-100">
              <input
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder={ui.chatCustomPlaceholder}
                className="flex-1 rounded-xl border-2 border-navy/30 focus:border-navy focus:outline-none px-4 py-3 text-sm bg-white"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-navy text-white font-bold text-sm hover:opacity-95 transition"
              >
                <Send className="w-4 h-4" />
                {ui.chatSend}
              </button>
            </form>
          </div>
        )}
      </div>
      </div>

      {/* Quick Number Picker (1 - 50) */}
      <div className="mt-6 rounded-2xl border border-navy/15 bg-white p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-secondary mb-2.5">
          Pilih Langsung ({pool.length} Obrolan Tersedia)
        </p>
        <div className="flex flex-wrap gap-1.5">
          {pool.map((c) => {
            const done = completedIds.includes(c.id);
            const active = c.id === activeConv.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => startConversation(c)}
                title={c.title[uiLang] || c.title.id}
                className={`w-9 h-9 rounded-xl text-xs font-bold border-2 transition ${
                  active
                    ? 'bg-navy text-white border-navy'
                    : done
                    ? 'bg-emerald-100 text-emerald-900 border-emerald-500'
                    : 'bg-surface text-navy border-navy/15 hover:border-navy'
                }`}
              >
                {c.number}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
