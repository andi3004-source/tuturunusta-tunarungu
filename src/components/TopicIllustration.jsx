import React from 'react';

const COLOR_SWATCH_KEYS = new Set(['biru', 'merah', 'hijau', 'kuning']);

const KEYWORD_RULES = [
  { key: 'apel', words: ['apel', 'apple', '苹果'] },
  { key: 'biru', words: ['biru', 'blue', '蓝色'] },
  { key: 'merah', words: ['merah', 'red', '红色'] },
  { key: 'hijau', words: ['hijau', 'green', '绿色'] },
  { key: 'kuning', words: ['kuning', 'yellow', '黄色'] },
  { key: 'pisang', words: ['pisang', 'banana', '香蕉'] },
  { key: 'eskrim', words: ['es krim', 'ice cream', '冰淇淋'] },
  { key: 'roti', words: ['roti', 'bread', 'toast', '面包', '吐司'] },
  { key: 'teh', words: ['teh', 'tea', '茶'] },
  { key: 'kopi', words: ['kopi', 'coffee', '咖啡'] },
  { key: 'cangkir', words: ['cangkir', 'gelas', 'cup', 'mug', '杯子'] },
  { key: 'nasi', words: ['nasi', 'mi ', 'sup', 'makan', 'rice', 'noodle', 'soup', '炒饭', '面', '米饭', '饭'] },
  { key: 'air', words: ['air', 'jus', 'susu', 'minum', 'water', 'juice', 'milk', '水', '汁'] },
  { key: 'pensil', words: ['pensil', 'gambar', 'warna', 'krayon', 'penghapus', 'pencil', 'pen', 'draw', '画', '铅笔', '笔'] },
  { key: 'sekolah', words: ['sekolah', 'kelas', 'guru', 'murid', 'school', 'classroom', 'teacher', '学校', '老师', '教室'] },
  { key: 'buku', words: ['buku', 'belajar', 'perpustakaan', 'baca', 'book', 'study', 'read', '书', '课', '读'] },
  { key: 'anjing', words: ['anjing', 'dog', '狗'] },
  { key: 'kucing', words: ['kucing', 'hewan', 'cat', 'animal', '猫', '动物'] },
  { key: 'sepatu', words: ['sepatu', 'shoe', 'sneaker', '鞋'] },
  { key: 'baju', words: ['baju', 'kaus', 'pakaian', 'shirt', 'clothes', '衣服'] },
  { key: 'bunga', words: ['bunga', 'tanaman', 'taman', 'flower', 'plant', 'park', '花', '植物', '公园'] },
  { key: 'rumah', words: ['rumah', 'kamar', 'tidur', 'kasur', 'home', 'house', 'bed', '家', '房'] },
  { key: 'mobil', words: ['mobil', 'car', '车', '汽车'] },
  { key: 'sepeda', words: ['sepeda', 'bicycle', 'bike', '自行车'] },
  { key: 'jam', words: ['jam', 'waktu', 'clock', 'watch', 'time', '表', '钟', '点'] },
  { key: 'tas', words: ['tas', 'ransel', 'bag', 'backpack', '包'] },
  { key: 'kursi', words: ['kursi', 'chair', '椅子'] },
  { key: 'meja', words: ['meja', 'table', 'desk', '桌子'] },
  { key: 'payung', words: ['payung', 'hujan', 'umbrella', 'rain', '伞', '雨'] },
  { key: 'telepon', words: ['telepon', 'ponsel', 'hp', 'phone', 'smartphone', '手机', '电话'] },
  { key: 'kunci', words: ['kunci', 'key', '钥匙'] },
  { key: 'dokter', words: ['dokter', 'rumah sakit', 'obat', 'doctor', 'hospital', '医生', '医院'] },
];

const SCENARIO_FALLBACK = {
  perkenalan: 'biru',
  restoran: 'nasi',
  sekolah: 'buku',
  rumah: 'rumah',
  belanja: 'sepatu',
};

export function detectVisualFromText(text = '', fallbackScenario = 'perkenalan') {
  const lower = String(text).toLowerCase();
  for (const rule of KEYWORD_RULES) {
    if (rule.words.some((w) => lower.includes(w))) {
      return rule.key;
    }
  }
  return SCENARIO_FALLBACK[fallbackScenario] || 'apel';
}

export default function TopicIllustration({ visual = 'apel', label = '', badge = '', size = 'md', className = '' }) {
  const dim = size === 'sm' ? 'w-14 h-14' : size === 'lg' ? 'w-44 h-44' : 'w-24 h-24';

  if (visual && visual !== 'card' && !COLOR_SWATCH_KEYS.has(visual)) {
    return (
      <div className={`${dim} shrink-0 rounded-2xl border-2 border-navy/15 overflow-hidden bg-surface ${className}`}>
        <img
          src={`/images/vocab/${visual}.jpg`}
          alt={label || visual}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  if (visual === 'card') {
    const display = (label || '词').slice(0, 4);
    const fontSize = size === 'sm' ? (display.length > 2 ? 26 : 38) : (display.length > 2 ? 32 : 48);
    return (
      <svg
        viewBox="0 0 160 160"
        fill="none"
        aria-hidden="true"
        className={`${dim} shrink-0 rounded-2xl border-2 border-navy/15 ${className}`}
      >
        <rect width="160" height="160" rx="28" fill="#FFF7ED" />
        <circle cx="132" cy="30" r="22" fill="#FFEDD5" />
        <circle cx="28" cy="134" r="18" fill="#DBEAFE" />
        {badge && size !== 'sm' && (
          <>
            <rect x="34" y="18" width="92" height="24" rx="12" fill="#14294D" />
            <text x="80" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="sans-serif">
              {badge.toUpperCase().slice(0, 10)}
            </text>
          </>
        )}
        <text
          x="80"
          y={badge && size !== 'sm' ? '100' : '96'}
          textAnchor="middle"
          fill="#14294D"
          fontSize={fontSize}
          fontWeight="800"
          fontFamily="sans-serif"
        >
          {display}
        </text>
        <rect x="46" y="128" width="68" height="6" rx="3" fill="#F97316" />
      </svg>
    );
  }

  const renderShape = () => {
    switch (visual) {
      case 'apel':
        return (
          <>
            <rect width="160" height="160" rx="28" fill="#FEF2F2" />
            <path d="M80 42 C80 28 92 22 98 22" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
            <path d="M84 36 C96 22 116 24 114 40 C102 44 90 42 84 36 Z" fill="#10B981" stroke="#14294D" strokeWidth="4" />
            <path
              d="M80 48 C62 38 36 52 38 84 C40 116 60 136 74 134 C78 133 80 130 80 130 C80 130 82 133 86 134 C100 136 120 116 122 84 C124 52 98 38 80 48 Z"
              fill="#EF4444"
              stroke="#14294D"
              strokeWidth="5"
            />
            <path d="M56 72 C54 84 56 96 62 104" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.85" />
          </>
        );

      case 'biru':
        return (
          <>
            <rect width="160" height="160" rx="28" fill="#EFF6FF" />
            <circle cx="80" cy="82" r="46" fill="#2563EB" stroke="#14294D" strokeWidth="5" />
            <circle cx="62" cy="64" r="10" fill="#93C5FD" />
            <circle cx="116" cy="46" r="14" fill="#3B82F6" stroke="#14294D" strokeWidth="4" />
            <circle cx="44" cy="116" r="10" fill="#60A5FA" stroke="#14294D" strokeWidth="3.5" />
          </>
        );

      case 'merah':
        return (
          <>
            <rect width="160" height="160" rx="28" fill="#FEF2F2" />
            <circle cx="80" cy="82" r="46" fill="#EF4444" stroke="#14294D" strokeWidth="5" />
            <circle cx="62" cy="64" r="10" fill="#FCA5A5" />
            <circle cx="116" cy="46" r="14" fill="#F87171" stroke="#14294D" strokeWidth="4" />
          </>
        );

      case 'hijau':
        return (
          <>
            <rect width="160" height="160" rx="28" fill="#ECFDF5" />
            <circle cx="80" cy="82" r="46" fill="#10B981" stroke="#14294D" strokeWidth="5" />
            <path d="M62 94 C66 68 92 58 104 64 C98 88 82 98 62 94 Z" fill="#A7F3D0" stroke="#14294D" strokeWidth="3.5" />
          </>
        );

      case 'kuning':
        return (
          <>
            <rect width="160" height="160" rx="28" fill="#FEFCE8" />
            <circle cx="80" cy="80" r="36" fill="#FACC15" stroke="#14294D" strokeWidth="5" />
            <path d="M80 24 V36 M80 124 V136 M24 80 H36 M124 80 H136 M40 40 L49 49 M111 111 L120 120 M120 40 L111 49 M49 111 L40 120" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
          </>
        );

      case 'pisang':
        return (
          <>
            <rect width="160" height="160" rx="28" fill="#FEFCE8" />
            <path
              d="M42 108 C64 134 114 118 124 62 C126 52 118 46 112 52 C102 88 74 102 48 96 C40 94 36 102 42 108 Z"
              fill="#FACC15"
              stroke="#14294D"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path d="M114 48 L122 38" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
          </>
        );

      case 'nasi':
        return (
          <>
            <rect width="160" height="160" rx="28" fill="#FFF7ED" />
            <path d="M40 84 C46 58 114 58 120 84 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4.5" />
            <path d="M32 84 H128 C124 118 106 130 80 130 C54 130 36 118 32 84 Z" fill="#F97316" stroke="#14294D" strokeWidth="5" />
            <path d="M62 46 V34 M80 44 V30 M98 46 V34" stroke="#F97316" strokeWidth="4.5" strokeLinecap="round" />
          </>
        );

      case 'air':
        return (
          <>
            <rect width="160" height="160" rx="28" fill="#F0F9FF" />
            <path d="M46 42 H114 L106 128 H54 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="5" strokeLinejoin="round" />
            <path d="M51 74 H109 L104 124 H56 Z" fill="#38BDF8" />
            <path d="M80 22 C80 22 68 38 68 46 C68 53 73 58 80 58 C87 58 92 53 92 46 C92 38 80 22 80 22 Z" fill="#0EA5E9" stroke="#14294D" strokeWidth="3.5" />
          </>
        );

      case 'buku':
        return (
          <>
            <rect width="160" height="160" rx="28" fill="#EEF2FF" />
            <path d="M28 50 C48 44 68 48 80 58 C92 48 112 44 132 50 V120 C112 114 92 118 80 128 C68 118 48 114 28 120 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="5" strokeLinejoin="round" />
            <line x1="80" y1="58" x2="80" y2="128" stroke="#14294D" strokeWidth="4" />
            <rect x="40" y="68" width="28" height="8" rx="4" fill="#F97316" />
            <rect x="40" y="84" width="24" height="7" rx="3.5" fill="#14294D" />
            <rect x="92" y="68" width="28" height="8" rx="4" fill="#10B981" />
            <rect x="92" y="84" width="24" height="7" rx="3.5" fill="#14294D" />
          </>
        );

      case 'pensil':
        return (
          <>
            <rect width="160" height="160" rx="28" fill="#FFFBEB" />
            <g transform="rotate(-35 80 80)">
              <rect x="34" y="66" width="84" height="28" rx="6" fill="#F59E0B" stroke="#14294D" strokeWidth="5" />
              <path d="M118 66 L142 80 L118 94 Z" fill="#FED7AA" stroke="#14294D" strokeWidth="5" strokeLinejoin="round" />
              <path d="M132 74 L142 80 L132 86 Z" fill="#14294D" />
              <rect x="24" y="66" width="16" height="28" rx="5" fill="#FB7185" stroke="#14294D" strokeWidth="5" />
            </g>
          </>
        );

      case 'rumah':
        return (
          <>
            <rect width="160" height="160" rx="28" fill="#F5F3FF" />
            <path d="M30 82 L80 38 L130 82 Z" fill="#F97316" stroke="#14294D" strokeWidth="5" strokeLinejoin="round" />
            <rect x="44" y="82" width="72" height="50" rx="8" fill="#FFFFFF" stroke="#14294D" strokeWidth="5" />
            <rect x="68" y="98" width="24" height="34" rx="5" fill="#14294D" />
          </>
        );

      case 'kucing':
        return (
          <>
            <rect width="160" height="160" rx="28" fill="#FFF7ED" />
            <path d="M46 70 L54 38 L76 58 Z M114 70 L106 38 L84 58 Z" fill="#FB923C" stroke="#14294D" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="80" cy="88" r="40" fill="#FDBA74" stroke="#14294D" strokeWidth="5" />
            <circle cx="66" cy="84" r="4.5" fill="#14294D" />
            <circle cx="94" cy="84" r="4.5" fill="#14294D" />
            <path d="M74 96 Q80 102 86 96" stroke="#14294D" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="36" y1="88" x2="54" y2="90" stroke="#14294D" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="124" y1="88" x2="106" y2="90" stroke="#14294D" strokeWidth="3.5" strokeLinecap="round" />
          </>
        );

      case 'sepatu':
        return (
          <>
            <rect width="160" height="160" rx="28" fill="#EFF6FF" />
            <path d="M32 96 C42 70 64 68 78 82 L106 94 C122 98 130 110 124 122 H34 C28 122 26 108 32 96 Z" fill="#14294D" stroke="#14294D" strokeWidth="4" />
            <path d="M32 116 H124" stroke="#F97316" strokeWidth="7" strokeLinecap="round" />
            <line x1="74" y1="86" x2="88" y2="92" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          </>
        );

      case 'roti':
        return (
          <>
            <rect width="160" height="160" rx="28" fill="#FFFBEB" />
            <path d="M36 74 C32 48 64 40 80 42 C96 40 128 48 124 74 L118 122 H42 Z" fill="#F59E0B" stroke="#14294D" strokeWidth="5" strokeLinejoin="round" />
            <rect x="48" y="64" width="64" height="48" rx="10" fill="#FEF3C7" />
          </>
        );

      case 'bunga':
        return (
          <>
            <rect width="160" height="160" rx="28" fill="#FDF2F8" />
            <line x1="80" y1="84" x2="80" y2="136" stroke="#10B981" strokeWidth="7" strokeLinecap="round" />
            <circle cx="80" cy="48" r="18" fill="#F472B6" stroke="#14294D" strokeWidth="4" />
            <circle cx="104" cy="68" r="18" fill="#F472B6" stroke="#14294D" strokeWidth="4" />
            <circle cx="56" cy="68" r="18" fill="#F472B6" stroke="#14294D" strokeWidth="4" />
            <circle cx="80" cy="86" r="18" fill="#F472B6" stroke="#14294D" strokeWidth="4" />
            <circle cx="80" cy="68" r="14" fill="#FACC15" stroke="#14294D" strokeWidth="4" />
          </>
        );

      case 'eskrim':
        return (
          <>
            <rect width="160" height="160" rx="28" fill="#FDF2F8" />
            <path d="M56 84 H104 L80 138 Z" fill="#F59E0B" stroke="#14294D" strokeWidth="5" strokeLinejoin="round" />
            <circle cx="68" cy="70" r="22" fill="#F472B6" stroke="#14294D" strokeWidth="4.5" />
            <circle cx="94" cy="70" r="22" fill="#92400E" stroke="#14294D" strokeWidth="4.5" />
            <circle cx="80" cy="50" r="20" fill="#FEF3C7" stroke="#14294D" strokeWidth="4.5" />
          </>
        );

      default:
        return (
          <>
            <rect width="160" height="160" rx="28" fill="#F8FAFC" />
            <circle cx="80" cy="80" r="38" fill="#F97316" stroke="#14294D" strokeWidth="5" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
      className={`${dim} shrink-0 rounded-2xl border-2 border-navy/15 ${className}`}
    >
      {renderShape()}
    </svg>
  );
}
