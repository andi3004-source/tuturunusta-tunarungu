import React from 'react';
import MandiriAnimatedStage from './MandiriAnimatedStage.jsx';

/**
 * Renders a concrete, step-specific animated visual for every step ("tata cara")
 * in Buku Saku Senam Dasar (s01-s12) and Buku Saku Mandiri (m01-m15).
 */
export default function BukuSakuStepVisual({
  animKey = '',
  stepText = '',
  stepIndex = 0,
  paused = false,
  slow = false,
  active = false,
}) {
  const t = stepText.toLowerCase();
  const isSenam = animKey.startsWith('s');

  const getBadge = () => {
    if (/delapan|8/.test(t)) return '⏱ 8 hitungan';
    if (/sepuluh|10/.test(t)) return '⏱ 10 detik';
    if (/lima|5/.test(t)) return '⏱ 5 detik';
    if (/tiga|3/.test(t)) return '⏱ 3 detik';
    if (/dua|2/.test(t)) return '⏱ 2 detik';
    if (/kanan/.test(t) && !/kiri/.test(t)) return '➡️ Sisi Kanan';
    if (/kiri/.test(t) && !/kanan/.test(t)) return '⬅️ Sisi Kiri';
    if (/napas|hembus|tarik/.test(t)) return '🌬️ Atur Napas';
    if (/raba|sentuh|jari|telunjuk/.test(t)) return '✋ Cek dengan Jari';
    if (/tutup|kembali|simpan|letak/.test(t)) return '✅ Rapikan';
    return `Langkah ${stepIndex + 1}`;
  };

  if (!isSenam) {
    return (
      <div
        className={`w-full sm:w-48 shrink-0 rounded-2xl border-2 overflow-hidden transition ${
          active ? 'border-orange ring-2 ring-orange/40 bg-cream/40' : 'border-navy/15 bg-white'
        }`}
      >
        <MandiriAnimatedStage
          animKey={animKey}
          stepIdx={stepIndex}
          stepText={stepText}
          paused={paused}
          slow={slow}
          compact
        />
        <div className={`${active ? 'bg-orange' : 'bg-navy'} text-white text-[11px] font-bold text-center py-1 px-2 transition`}>
          {active ? `▶ ${getBadge()}` : getBadge()}
        </div>
      </div>
    );
  }

  const renderSenamScene = () => {
    if (/perut|hembus|tarik napas/.test(t) && (animKey === 's12' || /perut/.test(t))) {
      return (
        <>
          <rect width="200" height="140" rx="16" fill="#F0FDF4" />
          <circle cx="100" cy="36" r="16" fill="#E8B896" stroke="#14294D" strokeWidth="3" />
          <path d="M78 58 H122 L126 118 H74 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="3" />
          <ellipse cx="92" cy="92" rx="10" ry="7" fill="#E8B896" stroke="#14294D" strokeWidth="2.5" />
          <ellipse cx="108" cy="92" rx="10" ry="7" fill="#E8B896" stroke="#14294D" strokeWidth="2.5" />
          <path d="M40 48 Q52 40 64 48 M40 60 Q52 52 64 60" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
          <path d="M136 48 Q148 40 160 48 M136 60 Q148 52 160 60" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
          <circle cx="100" cy="92" r="22" stroke="#10B981" strokeWidth="2.5" strokeDasharray="5 4" className="anim-step-breathe" />
        </>
      );
    }

    if (animKey === 's01' || /kepala|dagu|telinga|leher/.test(t)) {
      const tilt = /tunduk|dagu/.test(t) ? 'down' : /kiri/.test(t) && !/kanan/.test(t) ? 'left' : /kanan/.test(t) ? 'right' : 'straight';
      const rot = tilt === 'right' ? 'rotate(20 100 58)' : tilt === 'left' ? 'rotate(-20 100 58)' : '';
      return (
        <>
          <rect width="200" height="140" rx="16" fill="#FFF7ED" />
          <path d="M74 78 C80 70 120 70 126 78 L130 128 H70 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="3.5" />
          <g className="anim-step-neck" transform={rot}>
            <circle cx="100" cy={tilt === 'down' ? 56 : 46} r="20" fill="#E8B896" stroke="#14294D" strokeWidth="3.5" />
            <path d={tilt === 'down' ? 'M82 48 C86 34 114 34 118 48 Z' : 'M82 40 C86 24 114 24 118 40 Z'} fill="#14294D" />
            <circle cx="93" cy={tilt === 'down' ? 58 : 46} r="2.2" fill="#14294D" />
            <circle cx="107" cy={tilt === 'down' ? 58 : 46} r="2.2" fill="#14294D" />
          </g>
          {tilt === 'right' && <path d="M126 32 Q146 42 142 62 M136 56 L142 64 L148 56" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />}
          {tilt === 'left' && <path d="M74 32 Q54 42 58 62 M52 56 L58 64 L64 56" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />}
          {tilt === 'down' && <path d="M138 38 V68 M131 61 L138 70 L145 61" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />}
          {tilt === 'straight' && <line x1="100" y1="16" x2="100" y2="124" stroke="#10B981" strokeWidth="2.5" strokeDasharray="4 4" />}
        </>
      );
    }

    if (animKey === 's02' || /bahu/.test(t)) {
      const lift = /angkat|telinga/.test(t);
      const roll = /putar|lingkaran/.test(t);
      return (
        <>
          <rect width="200" height="140" rx="16" fill="#EFF6FF" />
          <circle cx="100" cy="38" r="17" fill="#E8B896" stroke="#14294D" strokeWidth="3" />
          <g className="anim-shoulder">
            <path d={lift ? 'M68 60 H132 L126 124 H74 Z' : 'M72 70 H128 L124 124 H76 Z'} fill="#FFFFFF" stroke="#14294D" strokeWidth="3" />
            <circle cx="70" cy={lift ? 62 : 72} r="7" fill="#F97316" stroke="#14294D" strokeWidth="2.5" />
            <circle cx="130" cy={lift ? 62 : 72} r="7" fill="#F97316" stroke="#14294D" strokeWidth="2.5" />
          </g>
          {lift && (
            <>
              <path d="M52 74 V46 M46 53 L52 45 L58 53" stroke="#F97316" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M148 74 V46 M142 53 L148 45 L154 53" stroke="#F97316" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </>
          )}
          {roll && (
            <>
              <circle cx="56" cy="70" r="14" stroke="#F97316" strokeWidth="3" strokeDasharray="5 4" />
              <circle cx="144" cy="70" r="14" stroke="#F97316" strokeWidth="3" strokeDasharray="5 4" />
            </>
          )}
        </>
      );
    }

    if (animKey === 's03' || /huruf t|peluk|silangkan/.test(t)) {
      const hug = /peluk|silang/.test(t);
      return (
        <>
          <rect width="200" height="140" rx="16" fill="#FFF7ED" />
          <circle cx="100" cy="36" r="16" fill="#E8B896" stroke="#14294D" strokeWidth="3" />
          <path d="M78 60 H122 L118 124 H82 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="3" />
          {hug ? (
            <>
              <path d="M78 72 L118 88 M122 72 L82 88" stroke="#F97316" strokeWidth="9" strokeLinecap="round" />
              <path d="M78 72 L118 88 M122 72 L82 88" stroke="#14294D" strokeWidth="2.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <line x1="78" y1="74" x2="26" y2="74" stroke="#F97316" strokeWidth="10" strokeLinecap="round" />
              <line x1="122" y1="74" x2="174" y2="74" stroke="#F97316" strokeWidth="10" strokeLinecap="round" />
              <path d="M36 58 H18 M24 52 L16 58 L24 64 M164 58 H182 M176 52 L184 58 L176 64" stroke="#14294D" strokeWidth="2.5" strokeLinecap="round" />
            </>
          )}
        </>
      );
    }

    if (animKey === 's07' || /dinding/.test(t)) {
      const pushIn = /tekuk|dekat|condong/.test(t);
      return (
        <>
          <rect width="200" height="140" rx="16" fill="#F0F9FF" />
          <rect x="156" y="14" width="22" height="114" rx="4" fill="#CBD5E1" stroke="#14294D" strokeWidth="3" />
          <circle cx={pushIn ? 114 : 96} cy="38" r="14" fill="#E8B896" stroke="#14294D" strokeWidth="3" />
          <line x1={pushIn ? 106 : 90} y1="54" x2="62" y2="122" stroke="#14294D" strokeWidth="10" strokeLinecap="round" />
          <line x1={pushIn ? 104 : 90} y1="62" x2="154" y2="62" stroke="#F97316" strokeWidth="8" strokeLinecap="round" />
          <path d="M116 96 H144 M136 90 L144 96 L136 102" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
        </>
      );
    }

    if (animKey === 's04' || animKey === 's08' || animKey === 's09' || animKey === 's10' || /kursi|lutut|satu kaki/.test(t)) {
      const liftLeg = /angkat|lurus|satu kaki|lutut/.test(t);
      return (
        <>
          <rect width="200" height="140" rx="16" fill="#EEF2FF" />
          <rect x="44" y="64" width="10" height="62" rx="3" fill="#D9A773" stroke="#14294D" strokeWidth="2.5" />
          <rect x="44" y="92" width="44" height="10" rx="3" fill="#D9A773" stroke="#14294D" strokeWidth="2.5" />
          <rect x="78" y="102" width="10" height="24" rx="3" fill="#D9A773" stroke="#14294D" strokeWidth="2.5" />
          <circle cx="118" cy="34" r="14" fill="#E8B896" stroke="#14294D" strokeWidth="3" />
          <path d="M104 52 H132 L128 92 H108 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="3" />
          <line x1="104" y1="62" x2="54" y2="68" stroke="#F97316" strokeWidth="7" strokeLinecap="round" />
          <line x1="112" y1="92" x2="112" y2="124" stroke="#14294D" strokeWidth="8" strokeLinecap="round" />
          {liftLeg ? (
            <>
              <path d="M124 92 L154 96 L160 112" stroke="#F97316" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M168 96 V76 M162 82 L168 74 L174 82" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <line x1="124" y1="92" x2="128" y2="124" stroke="#14294D" strokeWidth="8" strokeLinecap="round" />
          )}
        </>
      );
    }

    const punch = animKey === 's05' || /tinju|pukul|depan/.test(t);
    return (
      <>
        <rect width="200" height="140" rx="16" fill="#FFF7ED" />
        <circle cx="96" cy="34" r="15" fill="#E8B896" stroke="#14294D" strokeWidth="3" />
        <path d="M80 54 H112 L108 98 H84 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="3" />
        <line x1="88" y1="98" x2="82" y2="126" stroke="#14294D" strokeWidth="8" strokeLinecap="round" />
        <line x1="104" y1="98" x2="112" y2="126" stroke="#14294D" strokeWidth="8" strokeLinecap="round" />
        {punch ? (
          <>
            <line x1="110" y1="66" x2="156" y2="66" stroke="#F97316" strokeWidth="9" strokeLinecap="round" />
            <circle cx="160" cy="66" r="7" fill="#E8B896" stroke="#14294D" strokeWidth="2.5" />
            <path d="M170 66 H186 M180 60 L187 66 L180 72" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M80 64 L54 78 M112 64 L138 78" stroke="#F97316" strokeWidth="8" strokeLinecap="round" />
            <path d="M40 112 H66 M134 112 H160" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
          </>
        )}
      </>
    );
  };

  return (
    <div
      className={`w-full sm:w-44 shrink-0 rounded-2xl border-2 overflow-hidden transition ${
        active ? 'border-orange ring-2 ring-orange/40 bg-cream/40' : 'border-navy/15 bg-white'
      } ${paused ? 'anim-paused' : ''} ${slow ? 'anim-slow' : ''}`}
    >
      <svg
        viewBox="0 0 200 140"
        fill="none"
        role="img"
        aria-label={`Visual langkah ${stepIndex + 1}`}
        className="w-full h-auto block"
      >
        {renderSenamScene()}
      </svg>
      <div className={`${active ? 'bg-orange' : 'bg-navy'} text-white text-[11px] font-bold text-center py-1 px-2 transition`}>
        {active ? `▶ ${getBadge()}` : getBadge()}
      </div>
    </div>
  );
}
