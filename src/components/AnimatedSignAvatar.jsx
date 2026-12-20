import React, { useEffect, useMemo, useState } from 'react';

/**
 * 26-letter A-Z finger-spelling handshape table (SIBI/ASL-inspired articulated 5-finger poses).
 * Each finger value: 1 = extended up, 0.5 = half-curved, 0 = curled/closed into palm.
 */
const LETTER_POSES = {
  A: { thumb: 0.9, index: 0, middle: 0, ring: 0, pinky: 0, tilt: 0, hint: 'Kepal 4 jari, ibu jari di samping' },
  B: { thumb: 0.2, index: 1, middle: 1, ring: 1, pinky: 1, tilt: 0, hint: '4 jari lurus rapat, ibu jari dilipat' },
  C: { thumb: 0.7, index: 0.55, middle: 0.55, ring: 0.55, pinky: 0.55, tilt: -14, hint: 'Lengkungkan jari membentuk huruf C' },
  D: { thumb: 0.4, index: 1, middle: 0, ring: 0, pinky: 0, tilt: 0, hint: 'Telunjuk lurus ke atas, jari lain bulat' },
  E: { thumb: 0.2, index: 0.4, middle: 0.4, ring: 0.4, pinky: 0.4, tilt: 4, hint: 'Tekuk semua ujung jari ke arah telapak' },
  F: { thumb: 0.45, index: 0.45, middle: 1, ring: 1, pinky: 1, tilt: 0, hint: 'Temukan ibu jari & telunjuk, 3 jari tegak' },
  G: { thumb: 0.9, index: 1, middle: 0, ring: 0, pinky: 0, tilt: -68, hint: 'Telunjuk & ibu jari menunjuk ke samping' },
  H: { thumb: 0.3, index: 1, middle: 1, ring: 0, pinky: 0, tilt: -68, hint: 'Telunjuk & jari tengah lurus ke samping' },
  I: { thumb: 0.3, index: 0, middle: 0, ring: 0, pinky: 1, tilt: 0, hint: 'Angkat jari kelingking tegak ke atas' },
  J: { thumb: 0.3, index: 0, middle: 0, ring: 0, pinky: 1, tilt: 22, hint: 'Kelingking menggambar lengkung huruf J' },
  K: { thumb: 0.85, index: 1, middle: 1, ring: 0, pinky: 0, tilt: -10, spread: true, hint: 'Telunjuk & jari tengah bentuk V, ibu jari di tengah' },
  L: { thumb: 1, index: 1, middle: 0, ring: 0, pinky: 0, tilt: 0, hint: 'Telunjuk ke atas & ibu jari ke samping (huruf L)' },
  M: { thumb: 0.2, index: 0.35, middle: 0.35, ring: 0.35, pinky: 0, tilt: 8, hint: '3 jari menekuk di atas ibu jari' },
  N: { thumb: 0.2, index: 0.35, middle: 0.35, ring: 0, pinky: 0, tilt: 6, hint: '2 jari menekuk di atas ibu jari' },
  O: { thumb: 0.55, index: 0.5, middle: 0.5, ring: 0.5, pinky: 0.5, tilt: -8, hint: 'Satukan semua ujung jari membentuk bulat O' },
  P: { thumb: 0.8, index: 1, middle: 0.7, ring: 0, pinky: 0, tilt: 135, hint: 'Bentuk huruf K diarahkan ke bawah' },
  Q: { thumb: 0.9, index: 1, middle: 0, ring: 0, pinky: 0, tilt: 155, hint: 'Telunjuk & ibu jari mengarah ke bawah' },
  R: { thumb: 0.2, index: 1, middle: 0.92, ring: 0, pinky: 0, tilt: 5, hint: 'Silangkan telunjuk dan jari tengah' },
  S: { thumb: 0.3, index: 0, middle: 0, ring: 0, pinky: 0, tilt: 0, hint: 'Kepalan rapat, ibu jari melintang di depan' },
  T: { thumb: 0.45, index: 0.25, middle: 0, ring: 0, pinky: 0, tilt: 0, hint: 'Ibu jari diselipkan di antara telunjuk & tengah' },
  U: { thumb: 0.2, index: 1, middle: 1, ring: 0, pinky: 0, tilt: 0, hint: 'Telunjuk & jari tengah tegak rapat' },
  V: { thumb: 0.2, index: 1, middle: 1, ring: 0, pinky: 0, tilt: 0, spread: true, hint: 'Telunjuk & jari tengah terbuka membentuk V' },
  W: { thumb: 0.2, index: 1, middle: 1, ring: 1, pinky: 0, tilt: 0, spread: true, hint: '3 jari tengah terbuka membentuk W' },
  X: { thumb: 0.2, index: 0.55, middle: 0, ring: 0, pinky: 0, tilt: -10, hint: 'Tekuk jari telunjuk seperti kait' },
  Y: { thumb: 1, index: 0, middle: 0, ring: 0, pinky: 1, tilt: 0, hint: 'Rentangkan ibu jari & kelingking (huruf Y)' },
  Z: { thumb: 0.3, index: 1, middle: 0, ring: 0, pinky: 0, tilt: 18, hint: 'Telunjuk menggambar zig-zag huruf Z' },
};

const GESTURE_LABELS = {
  perkenalan: { id: 'Isyarat: Halo & Sapa', en: 'Sign: Hello & Wave', zh: '手语：你好', hint: 'Lambaikan telapak tangan terbuka kiri-kanan' },
  restoran: { id: 'Isyarat: Makan', en: 'Sign: Eat', zh: '手语：吃饭', hint: 'Kuncupkan jari & arahkan lembut ke depan mulut' },
  minum: { id: 'Isyarat: Minum', en: 'Sign: Drink', zh: '手语：喝水', hint: 'Bentuk tangan huruf C lalu miringkan seperti minum gelas' },
  sekolah: { id: 'Isyarat: Buku & Belajar', en: 'Sign: Book & Study', zh: '手语：书本学习', hint: 'Buka-tutup kedua telapak tangan seperti buku' },
  tulis: { id: 'Isyarat: Menulis', en: 'Sign: Write', zh: '手语：写字', hint: 'Gerakkan jari kanan seperti menulis di telapak kiri' },
  rumah: { id: 'Isyarat: Rumah', en: 'Sign: Home', zh: '手语：家', hint: 'Pertemukan ujung jari kedua tangan membentuk atap ^' },
  belanja: { id: 'Isyarat: Tanya & Belanja', en: 'Sign: Ask & Shop', zh: '手语：购物询问', hint: 'Arahkan telapak tangan terbuka ke depan' },
  telepon: { id: 'Isyarat: Telepon', en: 'Sign: Phone', zh: '手语：电话', hint: 'Bentuk huruf Y (ibu jari & kelingking) dekat telinga' },
  jam: { id: 'Isyarat: Waktu / Jam', en: 'Sign: Time / Clock', zh: '手语：时间', hint: 'Ketuk pergelangan tangan dengan jari telunjuk' },
  mobil: { id: 'Isyarat: Mobil / Jalan', en: 'Sign: Car / Drive', zh: '手语：开车', hint: 'Putar kedua kepalan tangan seperti memegang setir' },
  cinta: { id: 'Isyarat: Suka / Cinta', en: 'Sign: Love / Like', zh: '手语：喜欢爱', hint: 'Bentuk isyarat I-Love-You (ibu jari, telunjuk, kelingking)' },
  dengar: { id: 'Isyarat: Dengar / Musik', en: 'Sign: Listen / Music', zh: '手语：听音乐', hint: 'Arahkan jari telunjuk ke sisi telinga' },
  lihat: { id: 'Isyarat: Lihat', en: 'Sign: Look / See', zh: '手语：看', hint: 'Arahkan dua jari bentuk V lurus ke depan' },
  warna: { id: 'Isyarat: Warna', en: 'Sign: Color', zh: '手语：颜色', hint: 'Goyangkan ujung jari terbuka lembut di depan dagu' },
  hebat: { id: 'Tepuk Tangan Tuli: Hebat!', en: 'Deaf Applause: Awesome!', zh: '手语鼓掌：太棒了！', hint: 'Angkat dan goyangkan kedua telapak tangan ke atas' },
  coba_lagi: { id: 'Isyarat: Coba Lagi', en: 'Sign: Try Again', zh: '手语：再试一次', hint: 'Arahkan telapak tangan terbuka mengajak mencoba lagi' },
};

/**
 * Automatically chooses the most specific semantic sign gesture for any word or sentence.
 */
export function detectSignGesture(text = '', fallback = 'perkenalan') {
  const t = String(text).toLowerCase();
  if (/air|minum|teh|kopi|susu|jus|cangkir|gelas|botol|water|drink|tea|coffee|milk|水|喝|茶|咖啡/.test(t)) return 'minum';
  if (/makan|nasi|apel|pisang|roti|buah|sayur|sup|mi |kue|es krim|restoran|eat|food|rice|apple|bread|吃|饭|菜|果/.test(t)) return 'restoran';
  if (/tulis|pensil|pulpen|gambar|kertas|write|pencil|pen|draw|写|笔|画/.test(t)) return 'tulis';
  if (/buku|belajar|sekolah|kelas|guru|baca|perpustakaan|book|study|school|read|书|学|校|课/.test(t)) return 'sekolah';
  if (/rumah|kamar|tidur|keluarga|ayah|ibu|meja|kursi|pintu|home|house|family|room|家|房|爸|妈/.test(t)) return 'rumah';
  if (/telepon|ponsel|hp|hubungi|phone|call|手机|电话/.test(t)) return 'telepon';
  if (/jam|waktu|menit|hari|minggu|tahun|kalender|besok|kemarin|clock|time|day|year|表|钟|点|时间|天|年/.test(t)) return 'jam';
  if (/mobil|sepeda|bus|kereta|pesawat|jalan|pergi|car|bus|train|drive|walk|车|走|去/.test(t)) return 'mobil';
  if (/cinta|suka|sayang|senang|bahagia|teman|love|like|happy|friend|爱|喜欢|高兴|朋友/.test(t)) return 'cinta';
  if (/dengar|musik|lagu|suara|listen|hear|music|song|听|音乐|歌/.test(t)) return 'dengar';
  if (/lihat|mata|film|tv|kamera|foto|look|see|watch|movie|看|见|电影/.test(t)) return 'lihat';
  if (/biru|merah|hijau|kuning|putih|hitam|warna|blue|red|green|yellow|color|蓝|红|绿|黄|颜色/.test(t)) return 'warna';
  if (/beli|belanja|uang|harga|toko|pasar|baju|sepatu|tas|shop|buy|money|price|买|卖|钱|商店/.test(t)) return 'belanja';
  if (/halo|hai|salam|nama|kenal|selamat|terima kasih|hello|hi|name|thank|你好|谢谢|名字/.test(t)) return 'perkenalan';
  return fallback || 'perkenalan';
}

/** Articulated 5-finger hand renderer driven by exact finger pose values */
function ArticulatedHand({ cx = 200, cy = 128, pose, flip = false, accent = '#F97316' }) {
  const { thumb = 1, index = 1, middle = 1, ring = 1, pinky = 1, tilt = 0, spread = false } = pose || {};
  const sx = flip ? -1 : 1;

  const fingerLen = (v, maxLen) => Math.max(14, Math.round(v * maxLen));
  const fingerY = (v, maxLen) => -12 - fingerLen(v, maxLen) + (v === 0 ? 12 : 0);

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${sx}, 1) rotate(${tilt})`}>
      {/* Forearm / cuff */}
      <rect x="-15" y="22" width="30" height="42" rx="14" fill={accent} stroke="#14294D" strokeWidth="4" />

      {/* 4 Fingers (Pinky, Ring, Middle, Index) */}
      <rect
        x={spread ? -32 : -26}
        y={fingerY(pinky, 38)}
        width="11"
        height={fingerLen(pinky, 38)}
        rx="5.5"
        fill="#E8B896"
        stroke="#14294D"
        strokeWidth="3.5"
        transform={spread ? 'rotate(-16 -24 -12)' : 'rotate(-6 -20 -12)'}
      />
      <rect
        x={spread ? -16 : -13}
        y={fingerY(ring, 44)}
        width="11"
        height={fingerLen(ring, 44)}
        rx="5.5"
        fill="#E8B896"
        stroke="#14294D"
        strokeWidth="3.5"
        transform={spread ? 'rotate(-6 -10 -12)' : ''}
      />
      <rect
        x={spread ? 2 : 0}
        y={fingerY(middle, 48)}
        width="11"
        height={fingerLen(middle, 48)}
        rx="5.5"
        fill="#E8B896"
        stroke="#14294D"
        strokeWidth="3.5"
        transform={spread ? 'rotate(6 6 -12)' : ''}
      />
      <rect
        x={spread ? 18 : 13}
        y={fingerY(index, 44)}
        width="11"
        height={fingerLen(index, 44)}
        rx="5.5"
        fill="#E8B896"
        stroke="#14294D"
        strokeWidth="3.5"
        transform={spread ? 'rotate(16 20 -12)' : 'rotate(4 18 -12)'}
      />

      {/* Palm */}
      <rect x="-25" y="-14" width="50" height="42" rx="17" fill="#E8B896" stroke="#14294D" strokeWidth="4" />

      {/* Thumb */}
      <rect
        x={thumb > 0.6 ? 20 : 4}
        y={thumb > 0.6 ? -10 : -2}
        width="12"
        height={Math.max(18, Math.round(thumb * 32))}
        rx="6"
        fill="#E8B896"
        stroke="#14294D"
        strokeWidth="3.5"
        transform={thumb > 0.6 ? 'rotate(42 26 2)' : 'rotate(-55 10 8)'}
      />
      <path d="M-12 6 Q0 14 12 6" stroke="#C58B65" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

/**
 * Hand-Only Animated Sign-Language Instructor.
 * Supports:
 *  - Mode 'ejaan': Live letter-by-letter A-Z finger-spelling unique to EVERY word!
 *  - Mode 'kata': 16+ distinct semantic sign gestures (makan, minum, buku, tulis, rumah, telepon, jam, mobil, cinta, warna, dll.)
 */
export default function AnimatedSignAvatar({
  gesture = 'perkenalan',
  uiLang = 'id',
  paused = false,
  slow = false,
  speaking = false,
  wordLabel = '',
  defaultMode = 'kata', // 'kata' | 'ejaan'
}) {
  const letters = useMemo(() => {
    const clean = String(wordLabel || '')
      .toUpperCase()
      .replace(/[^A-Z]/g, '')
      .slice(0, 12);
    return clean.split('');
  }, [wordLabel]);

  const [mode, setMode] = useState(defaultMode);
  const [letterIdx, setLetterIdx] = useState(0);

  // Reset letter index when word changes
  useEffect(() => {
    setLetterIdx(0);
  }, [wordLabel]);

  // Auto-step through finger-spelling letters when in 'ejaan' mode
  useEffect(() => {
    if (mode !== 'ejaan' || paused || letters.length <= 1) return;
    const ms = slow ? 1350 : 800;
    const timer = setInterval(() => {
      setLetterIdx((prev) => (prev + 1) % letters.length);
    }, ms);
    return () => clearInterval(timer);
  }, [mode, paused, slow, letters.length]);

  const effectiveMode = letters.length > 0 ? mode : 'kata';
  const currentLetter = letters[letterIdx] || 'A';
  const currentLetterPose = LETTER_POSES[currentLetter] || LETTER_POSES.A;
  const info = GESTURE_LABELS[gesture] || GESTURE_LABELS.perkenalan;
  const isCelebrate = gesture === 'hebat';
  const isRetry = gesture === 'coba_lagi';

  const renderSemanticHands = () => {
    switch (gesture) {
      case 'perkenalan':
        return (
          <>
            <g className="sign-wave">
              <ArticulatedHand cx={200} cy={132} pose={{ thumb: 1, index: 1, middle: 1, ring: 1, pinky: 1, spread: true }} />
            </g>
            <path d="M124 78 Q110 104 124 130 M276 78 Q290 104 276 130" stroke="#F97316" strokeWidth="4.5" strokeLinecap="round" className="anim-pulse-soft" />
          </>
        );

      case 'restoran':
        return (
          <>
            <ellipse cx="176" cy="58" rx="22" ry="10" fill="#FFE4E6" stroke="#14294D" strokeWidth="3" />
            <g className="sign-eat">
              <ArticulatedHand cx={224} cy={136} pose={{ thumb: 0.5, index: 0.5, middle: 0.5, ring: 0.5, pinky: 0.5, tilt: -14 }} />
            </g>
            <path d="M252 108 Q226 82 204 76" stroke="#F97316" strokeWidth="4" strokeLinecap="round" className="anim-pulse-soft" />
          </>
        );

      case 'minum':
        return (
          <>
            <g className="sign-eat">
              <ArticulatedHand cx={210} cy={132} pose={LETTER_POSES.C} accent="#0EA5E9" />
            </g>
            <path d="M150 96 Q168 72 190 76" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" strokeDasharray="6 5" className="anim-pulse-soft" />
          </>
        );

      case 'sekolah':
        return (
          <>
            <g className="sign-book-l">
              <ArticulatedHand cx={154} cy={138} flip pose={LETTER_POSES.B} />
            </g>
            <g className="sign-book-r">
              <ArticulatedHand cx={246} cy={138} pose={LETTER_POSES.B} />
            </g>
            <path d="M148 74 Q172 60 192 72 M252 74 Q228 60 208 72" stroke="#10B981" strokeWidth="4" strokeLinecap="round" className="anim-pulse-soft" />
          </>
        );

      case 'tulis':
        return (
          <>
            {/* Left palm flat as paper */}
            <ArticulatedHand cx={162} cy={150} flip pose={{ thumb: 0.8, index: 1, middle: 1, ring: 1, pinky: 1, tilt: 72 }} accent="#14294D" />
            {/* Right hand writing across */}
            <g className="anim-brush">
              <ArticulatedHand cx={224} cy={112} pose={LETTER_POSES.F} accent="#F97316" />
            </g>
          </>
        );

      case 'rumah':
        return (
          <>
            <g className="sign-roof-l">
              <ArticulatedHand cx={156} cy={132} flip pose={{ ...LETTER_POSES.B, tilt: -28 }} />
            </g>
            <g className="sign-roof-r">
              <ArticulatedHand cx={244} cy={132} pose={{ ...LETTER_POSES.B, tilt: -28 }} />
            </g>
            <path d="M144 82 L200 44 L256 82" stroke="#8B5CF6" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="7 6" />
          </>
        );

      case 'telepon':
        return (
          <>
            <g className="sign-wave">
              <ArticulatedHand cx={200} cy={132} pose={{ ...LETTER_POSES.Y, tilt: -18 }} accent="#0EA5E9" />
            </g>
            <path d="M132 82 Q122 100 132 118 M268 82 Q278 100 268 118" stroke="#0EA5E9" strokeWidth="3.5" strokeLinecap="round" className="anim-pulse-soft" />
          </>
        );

      case 'jam':
        return (
          <>
            {/* Wrist */}
            <rect x="132" y="138" width="96" height="34" rx="14" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
            <circle cx="180" cy="155" r="14" fill="#FFFFFF" stroke="#14294D" strokeWidth="3" />
            <path d="M180 147 V155 H187" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
            {/* Index tapping watch */}
            <g className="anim-float">
              <ArticulatedHand cx={228} cy={104} pose={{ ...LETTER_POSES.D, tilt: 145 }} />
            </g>
          </>
        );

      case 'mobil':
        return (
          <>
            <g className="sign-book-l">
              <ArticulatedHand cx={148} cy={132} flip pose={LETTER_POSES.S} />
            </g>
            <g className="sign-book-r">
              <ArticulatedHand cx={252} cy={132} pose={LETTER_POSES.S} />
            </g>
            <circle cx="200" cy="132" r="56" stroke="#14294D" strokeWidth="4" strokeDasharray="8 6" opacity="0.45" />
          </>
        );

      case 'cinta':
        return (
          <>
            <g className="sign-wave">
              {/* I-Love-You handshape: thumb + index + pinky extended */}
              <ArticulatedHand cx={200} cy={132} pose={{ thumb: 1, index: 1, middle: 0, ring: 0, pinky: 1, spread: true }} accent="#EC4899" />
            </g>
            <path d="M140 70 C134 58 148 52 154 62 C160 52 174 58 168 70 L154 82 Z" fill="#EC4899" className="anim-pulse-soft" />
          </>
        );

      case 'dengar':
        return (
          <>
            <path d="M144 82 C128 82 126 116 142 124" stroke="#14294D" strokeWidth="4.5" strokeLinecap="round" />
            <g className="anim-float">
              <ArticulatedHand cx={216} cy={132} pose={{ ...LETTER_POSES.D, tilt: -26 }} accent="#8B5CF6" />
            </g>
            <path d="M114 88 Q104 102 114 116" stroke="#8B5CF6" strokeWidth="3.5" strokeLinecap="round" className="anim-pulse-soft" />
          </>
        );

      case 'lihat':
        return (
          <>
            <g className="sign-shop">
              <ArticulatedHand cx={196} cy={132} pose={{ ...LETTER_POSES.V, tilt: 18 }} accent="#10B981" />
            </g>
            <path d="M254 96 H298 M286 86 L300 96 L286 106" stroke="#10B981" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="anim-pulse-soft" />
          </>
        );

      case 'warna':
        return (
          <>
            <g className="sign-speak-hand">
              <ArticulatedHand cx={200} cy={132} pose={{ thumb: 0.7, index: 1, middle: 1, ring: 1, pinky: 1, spread: true }} accent="#F59E0B" />
            </g>
            <circle cx="136" cy="76" r="10" fill="#EF4444" className="anim-pulse-soft" />
            <circle cx="264" cy="76" r="10" fill="#2563EB" className="anim-pulse-soft" />
            <circle cx="200" cy="48" r="9" fill="#10B981" className="anim-pulse-soft" />
          </>
        );

      case 'hebat':
        return (
          <>
            <g className="sign-applause-l">
              <ArticulatedHand cx={136} cy={132} flip pose={{ thumb: 1, index: 1, middle: 1, ring: 1, pinky: 1, spread: true }} accent="#10B981" />
            </g>
            <g className="sign-applause-r">
              <ArticulatedHand cx={264} cy={132} pose={{ thumb: 1, index: 1, middle: 1, ring: 1, pinky: 1, spread: true }} accent="#10B981" />
            </g>
            <path d="M84 62 L88 50 L92 62 L104 66 L92 70 L88 82 L84 70 L72 66 Z" fill="#F97316" className="anim-pulse-soft" />
            <path d="M312 62 L316 50 L320 62 L332 66 L320 70 L316 82 L312 70 L300 66 Z" fill="#F97316" className="anim-pulse-soft" />
          </>
        );

      default:
        return (
          <>
            <g className={speaking ? 'sign-speak-hand' : 'sign-shop'}>
              <ArticulatedHand cx={200} cy={132} pose={{ thumb: 1, index: 1, middle: 1, ring: 1, pinky: 1, spread: true }} />
            </g>
            <path d="M262 110 H304 M292 100 L306 110 L292 120" stroke="#F97316" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" className="anim-pulse-soft" />
          </>
        );
    }
  };

  return (
    <div className={`${paused ? 'anim-paused' : ''} ${slow ? 'anim-slow' : ''}`}>
      <div className="rounded-2xl border-2 border-navy/15 bg-[#F8FAFC] p-2.5 overflow-hidden">
        {/* Mode Switcher when a word is available: Gerakan Kata vs Ejaan Jari A-Z */}
        {letters.length > 0 && (
          <div className="flex items-center justify-center gap-1 mb-2">
            <button
              type="button"
              onClick={() => setMode('ejaan')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition ${
                effectiveMode === 'ejaan' ? 'bg-navy text-white' : 'bg-white text-navy border border-navy/20'
              }`}
            >
              ✋ Ejaan Jari A–Z
            </button>
            <button
              type="button"
              onClick={() => setMode('kata')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition ${
                effectiveMode === 'kata' ? 'bg-navy text-white' : 'bg-white text-navy border border-navy/20'
              }`}
            >
              👋 Gerakan Kata
            </button>
          </div>
        )}

        <svg
          viewBox="0 0 400 220"
          fill="none"
          role="img"
          aria-label={effectiveMode === 'ejaan' ? `Ejaan jari huruf ${currentLetter}` : info[uiLang] || info.id}
          className="w-full h-auto block"
        >
          <rect width="400" height="220" rx="16" fill="#F8FAFC" />
          <circle cx="332" cy="46" r="36" fill={isCelebrate ? '#DCFCE7' : '#FFEDD5'} opacity="0.85" />
          <circle cx="68" cy="180" r="32" fill="#E0F2FE" opacity="0.8" />

          {speaking && (
            <g>
              <rect x="144" y="12" width="112" height="30" rx="15" fill="#14294D" />
              <ellipse cx="170" cy="27" rx="9" ry="6" fill="#F97316" className="anim-mouth-talk" />
              <text x="188" y="31" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                Mengucap...
              </text>
            </g>
          )}

          {effectiveMode === 'ejaan' ? (
            <>
              {/* Big letter badge */}
              <rect x="24" y="20" width="54" height="54" rx="16" fill="#14294D" />
              <text x="51" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight="800" fontFamily="sans-serif">
                {currentLetter}
              </text>
              {/* Animated articulated handshape for this exact letter */}
              <g key={currentLetter} className="sign-speak-hand">
                <ArticulatedHand cx={210} cy={134} pose={currentLetterPose} accent="#F97316" />
              </g>
            </>
          ) : (
            renderSemanticHands()
          )}
        </svg>

        {/* Interactive Letter Sequence Pills for Ejaan Jari */}
        {effectiveMode === 'ejaan' && letters.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-1 mt-2 px-1">
            {letters.map((ch, idx) => (
              <button
                key={`${ch}-${idx}`}
                type="button"
                onClick={() => setLetterIdx(idx)}
                className={`w-7 h-7 rounded-lg text-xs font-extrabold border transition ${
                  idx === letterIdx
                    ? 'bg-orange text-white border-navy scale-110 shadow-sm'
                    : 'bg-white text-navy border-navy/20 hover:border-navy'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
        )}

        <div className="mt-2 flex flex-col items-center text-center px-2 pb-1">
          <span
            className={`inline-block rounded-full px-3 py-0.5 text-xs font-bold ${
              isCelebrate
                ? 'bg-emerald-600 text-white'
                : isRetry
                ? 'bg-amber-500 text-white'
                : 'bg-navy text-white'
            }`}
          >
            {effectiveMode === 'ejaan'
              ? `Huruf "${currentLetter}" · ${wordLabel}`
              : wordLabel
              ? `${info[uiLang] || info.id} (${wordLabel})`
              : info[uiLang] || info.id}
          </span>
          <span className="text-[11px] text-secondary mt-1">
            {effectiveMode === 'ejaan' ? currentLetterPose.hint : info.hint}
          </span>
        </div>
      </div>
    </div>
  );
}
