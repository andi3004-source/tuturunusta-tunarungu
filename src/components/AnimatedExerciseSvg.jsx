import React from 'react';

/**
 * Animated flat editorial SVG illustrations for all 12 Senam Dasar (s01-s12)
 * and 15 Aktivitas Mandiri (m01-m15) chapters.
 * Respects `paused` and `slow` props via CSS classes in index.css.
 */
export default function AnimatedExerciseSvg({ animKey, alt = '', paused = false, slow = false, className = '' }) {
  const wrapperClass = `${paused ? 'anim-paused' : ''} ${slow ? 'anim-slow' : ''} ${className}`;

  const renderScene = () => {
    switch (animKey) {
      /* ===================== SENAM DASAR (s01 - s12) ===================== */
      case 's01': // Peregangan Leher Perlahan (head tilts left/right)
        return (
          <>
            <rect x="148" y="185" width="104" height="16" rx="6" fill="#D9A773" stroke="#14294D" strokeWidth="4" />
            <rect x="156" y="201" width="14" height="54" rx="5" fill="#C68E57" stroke="#14294D" strokeWidth="4" />
            <rect x="230" y="201" width="14" height="54" rx="5" fill="#C68E57" stroke="#14294D" strokeWidth="4" />
            <path d="M168 122 C175 112 225 112 232 122 L238 185 H162 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
            <path d="M180 120 Q200 132 220 120" stroke="#F97316" strokeWidth="5" strokeLinecap="round" />
            <g className="anim-neck">
              <circle cx="200" cy="84" r="28" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
              <path d="M173 78 C176 54 224 54 227 78 C216 68 184 68 173 78 Z" fill="#14294D" />
              <circle cx="190" cy="84" r="3" fill="#14294D" />
              <circle cx="210" cy="84" r="3" fill="#14294D" />
              <path d="M193 95 Q200 101 207 95" stroke="#14294D" strokeWidth="3" strokeLinecap="round" />
            </g>
            <path d="M150 66 Q200 32 250 66" stroke="#F97316" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="8 6" />
            <path d="M156 56 L146 68 L161 70 M244 56 L254 68 L239 70" stroke="#F97316" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );

      case 's02': // Angkat & Putar Bahu
        return (
          <>
            <rect x="176" y="188" width="20" height="66" rx="8" fill="#14294D" />
            <rect x="204" y="188" width="20" height="66" rx="8" fill="#14294D" />
            <circle cx="200" cy="76" r="24" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
            <path d="M176 70 C180 50 220 50 224 70 Z" fill="#14294D" />
            <g className="anim-shoulder">
              <path d="M162 114 C174 104 226 104 238 114 L232 190 H168 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
              <line x1="158" y1="118" x2="152" y2="178" stroke="#14294D" strokeWidth="10" strokeLinecap="round" />
              <line x1="242" y1="118" x2="248" y2="178" stroke="#14294D" strokeWidth="10" strokeLinecap="round" />
              <circle cx="158" cy="114" r="10" fill="#F97316" stroke="#14294D" strokeWidth="3" />
              <circle cx="242" cy="114" r="10" fill="#F97316" stroke="#14294D" strokeWidth="3" />
            </g>
            <circle cx="144" cy="108" r="18" stroke="#F97316" strokeWidth="3.5" strokeDasharray="8 6" className="anim-pulse-soft" />
            <circle cx="256" cy="108" r="18" stroke="#F97316" strokeWidth="3.5" strokeDasharray="8 6" className="anim-pulse-soft" />
          </>
        );

      case 's03': // Rentangan Dada Huruf T & Peluk Bahu
        return (
          <>
            <rect x="176" y="188" width="20" height="64" rx="8" fill="#14294D" />
            <rect x="204" y="188" width="20" height="64" rx="8" fill="#14294D" />
            <circle cx="200" cy="78" r="24" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
            <path d="M176 72 C180 52 220 52 224 72 Z" fill="#14294D" />
            <path d="M170 112 H230 L226 190 H174 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
            <g className="anim-arm-l">
              <line x1="174" y1="130" x2="108" y2="130" stroke="#F97316" strokeWidth="14" strokeLinecap="round" />
              <line x1="174" y1="130" x2="108" y2="130" stroke="#14294D" strokeWidth="4" strokeLinecap="round" />
            </g>
            <g className="anim-arm-r">
              <line x1="226" y1="130" x2="292" y2="130" stroke="#F97316" strokeWidth="14" strokeLinecap="round" />
              <line x1="226" y1="130" x2="292" y2="130" stroke="#14294D" strokeWidth="4" strokeLinecap="round" />
            </g>
            <path d="M96 106 Q110 92 126 104 M304 106 Q290 92 274 104" stroke="#F97316" strokeWidth="4" strokeLinecap="round" />
          </>
        );

      case 's04': // Jalan di Tempat Berirama
        return (
          <>
            <rect x="118" y="128" width="16" height="126" rx="6" fill="#D9A773" stroke="#14294D" strokeWidth="4" />
            <rect x="118" y="178" width="52" height="14" rx="5" fill="#D9A773" stroke="#14294D" strokeWidth="4" />
            <circle cx="222" cy="70" r="22" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
            <path d="M200 64 C204 46 240 46 244 64 Z" fill="#14294D" />
            <path d="M198 102 H246 L242 174 H202 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
            <line x1="200" y1="118" x2="134" y2="134" stroke="#F97316" strokeWidth="10" strokeLinecap="round" />
            <g className="anim-knee-a">
              <path d="M210 174 L210 218 L228 248" stroke="#14294D" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <g className="anim-knee-b">
              <path d="M234 174 L234 218 L252 248" stroke="#F97316" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </>
        );

      case 's05': // Tinju Udara ke Depan
        return (
          <>
            <rect x="158" y="182" width="20" height="68" rx="8" fill="#14294D" />
            <rect x="188" y="182" width="20" height="68" rx="8" fill="#14294D" />
            <circle cx="184" cy="72" r="23" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
            <path d="M162 66 C166 46 202 46 206 66 Z" fill="#14294D" />
            <path d="M158 106 H210 L206 184 H162 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
            <g className="anim-punch">
              <line x1="206" y1="124" x2="268" y2="124" stroke="#F97316" strokeWidth="14" strokeLinecap="round" />
              <circle cx="274" cy="124" r="12" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
            </g>
            <path d="M294 124 H330 M318 112 L332 124 L318 136" stroke="#F97316" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="anim-pulse-soft" />
          </>
        );

      case 's06': // Langkah Samping Sentuh Kaki
        return (
          <>
            <rect x="86" y="242" width="228" height="14" rx="7" fill="#DBEAFE" stroke="#14294D" strokeWidth="3" />
            <g className="anim-sidestep">
              <circle cx="200" cy="70" r="22" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
              <path d="M178 64 C182 46 218 46 222 64 Z" fill="#14294D" />
              <path d="M174 102 H226 L222 174 H178 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
              <path d="M174 114 L156 144 L176 154 M226 114 L244 144 L224 154" stroke="#F97316" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="186" y1="174" x2="174" y2="240" stroke="#14294D" strokeWidth="14" strokeLinecap="round" />
              <line x1="214" y1="174" x2="226" y2="240" stroke="#14294D" strokeWidth="14" strokeLinecap="round" />
            </g>
            <path d="M98 220 H136 M110 210 L96 220 L110 230 M302 220 H264 M290 210 L304 220 L290 230" stroke="#F97316" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );

      case 's07': // Push-Up Dinding
        return (
          <>
            <rect x="292" y="34" width="26" height="220" rx="6" fill="#CBD5E1" stroke="#14294D" strokeWidth="4" />
            <g className="anim-wallpush">
              <circle cx="212" cy="78" r="22" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
              <path d="M192 70 C198 52 228 54 232 72 Z" fill="#14294D" />
              <line x1="202" y1="104" x2="152" y2="246" stroke="#14294D" strokeWidth="22" strokeLinecap="round" />
              <line x1="202" y1="104" x2="178" y2="172" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" />
              <line x1="206" y1="118" x2="290" y2="118" stroke="#F97316" strokeWidth="12" strokeLinecap="round" />
            </g>
            <path d="M236 154 H274 M246 144 L234 154 L246 164 M264 144 L276 154 L264 164" stroke="#F97316" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );

      case 's08': // Duduk ke Berdiri Mandiri
        return (
          <>
            <rect x="132" y="128" width="16" height="124" rx="6" fill="#D9A773" stroke="#14294D" strokeWidth="4" />
            <rect x="132" y="186" width="84" height="14" rx="5" fill="#D9A773" stroke="#14294D" strokeWidth="4" />
            <rect x="200" y="200" width="14" height="52" rx="5" fill="#C68E57" stroke="#14294D" strokeWidth="4" />
            <g className="anim-sitstand">
              <circle cx="190" cy="82" r="22" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
              <path d="M168 76 C172 58 208 58 212 76 Z" fill="#14294D" />
              <path d="M166 112 H214 L210 176 H170 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
              <path d="M172 132 L208 148 M208 132 L172 148" stroke="#F97316" strokeWidth="8" strokeLinecap="round" />
              <line x1="184" y1="176" x2="218" y2="232" stroke="#14294D" strokeWidth="15" strokeLinecap="round" />
            </g>
            <path d="M276 196 V122 M264 136 L276 120 L288 136" stroke="#F97316" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );

      case 's09': // Luruskan Kaki Duduk di Kursi
        return (
          <>
            <rect x="124" y="114" width="16" height="140" rx="6" fill="#D9A773" stroke="#14294D" strokeWidth="4" />
            <rect x="124" y="182" width="90" height="14" rx="5" fill="#D9A773" stroke="#14294D" strokeWidth="4" />
            <rect x="198" y="196" width="14" height="58" rx="5" fill="#C68E57" stroke="#14294D" strokeWidth="4" />
            <circle cx="168" cy="78" r="22" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
            <path d="M146 72 C150 54 186 54 190 72 Z" fill="#14294D" />
            <path d="M148 106 H192 L198 180 H148 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
            <line x1="194" y1="182" x2="194" y2="248" stroke="#14294D" strokeWidth="14" strokeLinecap="round" />
            <g className="anim-legext">
              <line x1="204" y1="182" x2="218" y2="246" stroke="#F97316" strokeWidth="14" strokeLinecap="round" />
            </g>
            <path d="M248 228 Q276 212 284 180" stroke="#F97316" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="7 6" />
          </>
        );

      case 's10': // Keseimbangan Satu Kaki
        return (
          <>
            <rect x="122" y="124" width="16" height="130" rx="6" fill="#D9A773" stroke="#14294D" strokeWidth="4" />
            <rect x="122" y="182" width="54" height="14" rx="5" fill="#D9A773" stroke="#14294D" strokeWidth="4" />
            <circle cx="222" cy="70" r="22" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
            <path d="M200 64 C204 46 240 46 244 64 Z" fill="#14294D" />
            <path d="M198 102 H246 L242 174 H202 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
            <line x1="202" y1="118" x2="136" y2="130" stroke="#F97316" strokeWidth="10" strokeLinecap="round" />
            <line x1="212" y1="174" x2="212" y2="250" stroke="#14294D" strokeWidth="14" strokeLinecap="round" />
            <g className="anim-balance">
              <path d="M234 174 L250 212 L238 232" stroke="#F97316" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </>
        );

      case 's11': // Peregangan Samping & Putar Pinggang
        return (
          <>
            <rect x="148" y="192" width="104" height="16" rx="6" fill="#D9A773" stroke="#14294D" strokeWidth="4" />
            <rect x="156" y="208" width="14" height="48" rx="5" fill="#C68E57" stroke="#14294D" strokeWidth="4" />
            <rect x="230" y="208" width="14" height="48" rx="5" fill="#C68E57" stroke="#14294D" strokeWidth="4" />
            <g className="anim-sidebend">
              <circle cx="200" cy="86" r="22" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
              <path d="M178 80 C182 62 218 62 222 80 Z" fill="#14294D" />
              <path d="M174 114 H226 L222 190 H178 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
              <path d="M176 120 Q158 72 204 46" stroke="#F97316" strokeWidth="12" strokeLinecap="round" />
              <line x1="226" y1="130" x2="242" y2="190" stroke="#14294D" strokeWidth="10" strokeLinecap="round" />
            </g>
          </>
        );

      case 's12': // Pernapasan Perut & Pendinginan
        return (
          <>
            <rect x="128" y="106" width="16" height="148" rx="6" fill="#D9A773" stroke="#14294D" strokeWidth="4" />
            <rect x="128" y="186" width="96" height="14" rx="5" fill="#D9A773" stroke="#14294D" strokeWidth="4" />
            <circle cx="174" cy="78" r="22" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
            <path d="M152 72 C156 54 192 54 196 72 Z" fill="#14294D" />
            <path d="M152 108 H198 L204 184 H152 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
            <g className="anim-breathe">
              <circle cx="206" cy="154" r="22" fill="#FFEDD5" stroke="#F97316" strokeWidth="4" />
              <circle cx="206" cy="154" r="10" fill="#F97316" />
            </g>
            <path d="M236 74 Q266 64 296 74 M242 92 Q272 82 302 92" stroke="#10B981" strokeWidth="4.5" strokeLinecap="round" className="anim-pulse-soft" />
          </>
        );

      /* ===================== AKTIVITAS MANDIRI (m01 - m15) ===================== */
      case 'm01': // Menyikat Gigi Mandiri (tangan menyikat + patokan jari odol)
        return (
          <>
            <rect x="76" y="214" width="248" height="16" rx="8" fill="#14294D" />
            {/* Gelas kumur */}
            <rect x="94" y="138" width="54" height="76" rx="10" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
            <rect x="100" y="164" width="42" height="44" rx="5" fill="#BAE6FD" />
            {/* Sikat gigi & pasta gigi bergerak */}
            <g className="anim-brush">
              <line x1="176" y1="168" x2="296" y2="124" stroke="#F97316" strokeWidth="14" strokeLinecap="round" />
              <rect x="266" y="98" width="42" height="24" rx="7" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" transform="rotate(-20 287 110)" />
              {/* Odol seukuran biji jagung */}
              <circle cx="282" cy="96" r="8" fill="#38BDF8" stroke="#14294D" strokeWidth="2.5" />
              {/* Tangan memegang gagang */}
              <ellipse cx="204" cy="158" rx="22" ry="15" fill="#E8B896" stroke="#14294D" strokeWidth="3.5" transform="rotate(-20 204 158)" />
            </g>
            {/* Gelembung bersih */}
            <circle cx="246" cy="78" r="8" fill="#BAE6FD" stroke="#0EA5E9" strokeWidth="2.5" className="anim-pulse-soft" />
            <circle cx="316" cy="84" r="6" fill="#BAE6FD" stroke="#0EA5E9" strokeWidth="2.5" className="anim-pulse-soft" />
          </>
        );

      case 'm02': // Membedakan Sabun & Sampo (tangan meraba karet gelang di leher botol)
        return (
          <>
            <rect x="82" y="220" width="236" height="14" rx="7" fill="#14294D" />
            {/* Botol Sabun (polos) */}
            <rect x="108" y="108" width="66" height="112" rx="16" fill="#E0F2FE" stroke="#14294D" strokeWidth="4" />
            <rect x="128" y="88" width="26" height="20" rx="5" fill="#FFFFFF" stroke="#14294D" strokeWidth="3.5" />
            <text x="141" y="170" textAnchor="middle" fill="#14294D" fontSize="13" fontWeight="800" fontFamily="sans-serif">SABUN</text>
            {/* Botol Sampo (dengan karet gelang oranye di leher) */}
            <rect x="218" y="96" width="66" height="124" rx="22" fill="#EDE9FE" stroke="#14294D" strokeWidth="4" />
            <rect x="236" y="74" width="30" height="22" rx="6" fill="#FFFFFF" stroke="#14294D" strokeWidth="3.5" />
            <rect x="228" y="92" width="46" height="12" rx="6" fill="#F97316" stroke="#14294D" strokeWidth="3" className="anim-pulse-soft" />
            <text x="251" y="170" textAnchor="middle" fill="#14294D" fontSize="13" fontWeight="800" fontFamily="sans-serif">SAMPO</text>
            {/* Tangan meraba karet pengenal */}
            <g className="anim-brush">
              <path d="M332 104 L282 98 C272 97 268 106 276 112 L332 122 Z" fill="#E8B896" stroke="#14294D" strokeWidth="3.5" />
            </g>
          </>
        );

      case 'm03': // Mandi & Cek Suhu Air Aman (punggung tangan mengecek aliran air)
        return (
          <>
            <path d="M112 58 H212 C234 58 246 72 246 92" stroke="#14294D" strokeWidth="8" strokeLinecap="round" />
            <path d="M214 92 H278 C278 114 214 114 214 92 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
            <path d="M228 124 V178 M246 124 V184 M264 124 V178" stroke="#0EA5E9" strokeWidth="5" strokeLinecap="round" className="anim-water" />
            <g className="anim-float">
              <path d="M148 196 L246 188 C262 187 268 202 254 210 L148 218 Z" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
              <circle cx="304" cy="186" r="22" fill="#10B981" stroke="#14294D" strokeWidth="4" />
              <path d="M294 186 L301 193 L315 178" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </>
        );

      case 'm04': // Merapikan Rambut & Kuku (sisir menyisir rambut dengan halus)
        return (
          <>
            {/* Kepala & bahu */}
            <path d="M142 228 C150 184 226 184 234 228 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
            <circle cx="188" cy="136" r="46" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
            <path d="M142 128 C144 82 232 82 234 128 C216 110 160 110 142 128 Z" fill="#14294D" />
            <circle cx="174" cy="138" r="3.5" fill="#14294D" />
            <circle cx="202" cy="138" r="3.5" fill="#14294D" />
            <path d="M178 156 Q188 164 198 156" stroke="#14294D" strokeWidth="3.5" strokeLinecap="round" />
            {/* Sisir bergerak menyisir ke bawah */}
            <g className="anim-float">
              <rect x="238" y="88" width="22" height="86" rx="8" fill="#F97316" stroke="#14294D" strokeWidth="3.5" />
              <line x1="224" y1="100" x2="238" y2="100" stroke="#14294D" strokeWidth="4" strokeLinecap="round" />
              <line x1="224" y1="112" x2="238" y2="112" stroke="#14294D" strokeWidth="4" strokeLinecap="round" />
              <line x1="224" y1="124" x2="238" y2="124" stroke="#14294D" strokeWidth="4" strokeLinecap="round" />
              <line x1="224" y1="136" x2="238" y2="136" stroke="#14294D" strokeWidth="4" strokeLinecap="round" />
              <line x1="224" y1="148" x2="238" y2="148" stroke="#14294D" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="268" cy="146" rx="18" ry="14" fill="#E8B896" stroke="#14294D" strokeWidth="3.5" />
            </g>
          </>
        );

      case 'm05': // Menuang Air Tanpa Tumpah (teko miring + ujung jari patokan di bibir gelas)
        return (
          <>
            <rect x="82" y="222" width="236" height="14" rx="7" fill="#14294D" />
            <g className="anim-sidebend">
              <rect x="108" y="72" width="76" height="68" rx="12" fill="#F97316" stroke="#14294D" strokeWidth="4" transform="rotate(26 146 106)" />
            </g>
            <path d="M188 118 Q224 128 228 186" stroke="#0EA5E9" strokeWidth="8" strokeLinecap="round" className="anim-water" />
            <path d="M198 148 H268 L260 222 H206 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
            <path d="M204 176 H262 L258 218 H208 Z" fill="#BAE6FD" />
            {/* Jari telunjuk mengait bibir gelas sebagai patokan tinggi air */}
            <path d="M312 154 H268 C258 154 254 164 258 174" stroke="#E8B896" strokeWidth="14" strokeLinecap="round" />
            <circle cx="258" cy="172" r="7" fill="#E8B896" stroke="#14294D" strokeWidth="3" className="anim-pulse-soft" />
          </>
        );

      case 'm06': // Makan Metode Arah Jam (piring jam 12-3-6-9 + sendok bergerak)
        return (
          <>
            <circle cx="200" cy="142" r="84" fill="#FFFFFF" stroke="#14294D" strokeWidth="5" />
            <circle cx="200" cy="142" r="64" stroke="#CBD5E1" strokeWidth="2.5" strokeDasharray="5 5" />
            <circle cx="200" cy="94" r="18" fill="#10B981" stroke="#14294D" strokeWidth="3" />
            <text x="200" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif">12</text>
            <circle cx="248" cy="142" r="18" fill="#F97316" stroke="#14294D" strokeWidth="3" />
            <text x="248" y="146" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif">3</text>
            <circle cx="200" cy="190" r="20" fill="#14294D" stroke="#14294D" strokeWidth="3" />
            <text x="200" y="194" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif">6</text>
            <circle cx="152" cy="142" r="18" fill="#FBBF24" stroke="#14294D" strokeWidth="3" />
            <text x="152" y="146" textAnchor="middle" fill="#14294D" fontSize="11" fontWeight="800" fontFamily="sans-serif">9</text>
            {/* Sendok bergerak menuju arah jam */}
            <g className="anim-brush">
              <line x1="298" y1="186" x2="254" y2="152" stroke="#14294D" strokeWidth="8" strokeLinecap="round" />
              <ellipse cx="246" cy="146" rx="13" ry="9" fill="#CBD5E1" stroke="#14294D" strokeWidth="3" transform="rotate(35 246 146)" />
            </g>
          </>
        );

      case 'm07': // Membuat Teh / Kopi Hangat (celup teh & aduk perlahan)
        return (
          <>
            <rect x="104" y="218" width="192" height="14" rx="7" fill="#14294D" />
            <rect x="142" y="122" width="104" height="96" rx="18" fill="#FFFFFF" stroke="#14294D" strokeWidth="4.5" />
            <path d="M246 142 C276 142 276 192 246 192" stroke="#14294D" strokeWidth="9" strokeLinecap="round" />
            <rect x="154" y="138" width="80" height="26" rx="8" fill="#D97706" />
            {/* Kantong teh celup naik turun */}
            <g className="anim-float">
              <line x1="194" y1="74" x2="194" y2="144" stroke="#14294D" strokeWidth="3" />
              <rect x="176" y="144" width="36" height="32" rx="6" fill="#FEF3C7" stroke="#14294D" strokeWidth="3" />
              <rect x="184" y="64" width="20" height="14" rx="3" fill="#F97316" stroke="#14294D" strokeWidth="2.5" />
            </g>
            <path d="M164 102 Q172 86 164 70 M222 102 Q230 86 222 70" stroke="#F97316" strokeWidth="4" strokeLinecap="round" className="anim-pulse-soft" />
          </>
        );

      case 'm08': // Memasak Nasi dengan Rice Cooker (tangan menekan tombol COOK)
        return (
          <>
            <rect x="116" y="102" width="168" height="122" rx="24" fill="#FFFFFF" stroke="#14294D" strokeWidth="5" />
            <path d="M124 102 C144 70 256 70 276 102 Z" fill="#14294D" />
            <path d="M190 62 Q200 44 190 30 M212 62 Q222 44 212 30" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" className="anim-float" />
            <rect x="158" y="150" width="84" height="46" rx="12" fill="#F8FAFC" stroke="#14294D" strokeWidth="3.5" />
            <circle cx="182" cy="173" r="10" fill="#F97316" className="anim-pulse-soft" />
            <circle cx="218" cy="173" r="10" fill="#10B981" />
            {/* Jari menekan tombol COOK */}
            <g className="anim-float">
              <path d="M182 238 V192" stroke="#E8B896" strokeWidth="18" strokeLinecap="round" />
              <circle cx="182" cy="188" r="9" fill="#E8B896" stroke="#14294D" strokeWidth="3" />
            </g>
          </>
        );

      case 'm09': // Memakai Baju Tidak Terbalik (tangan meraba label kerah belakang)
        return (
          <>
            {/* Baju */}
            <path
              d="M132 82 L168 64 H232 L268 82 L292 132 L254 148 L244 120 V226 H156 V120 L146 148 L108 132 Z"
              fill="#FFFFFF"
              stroke="#14294D"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Label kerah belakang */}
            <rect x="184" y="68" width="32" height="18" rx="4" fill="#F97316" stroke="#14294D" strokeWidth="3" className="anim-pulse-soft" />
            {/* Tangan meraba label */}
            <g className="anim-brush">
              <path d="M274 52 L222 72" stroke="#E8B896" strokeWidth="18" strokeLinecap="round" />
              <circle cx="216" cy="76" r="11" fill="#E8B896" stroke="#14294D" strokeWidth="3.5" />
            </g>
          </>
        );

      case 'm10': // Warna Pakaian & Kaus Kaki (gantungan baju + pasangan kaus kaki dijepit)
        return (
          <>
            <line x1="72" y1="62" x2="328" y2="62" stroke="#14294D" strokeWidth="7" strokeLinecap="round" />
            {/* 2 Baju di gantungan */}
            <path d="M136 62 V80 L98 104 H174 L136 80" stroke="#14294D" strokeWidth="4" fill="none" />
            <rect x="104" y="104" width="64" height="96" rx="10" fill="#3B82F6" stroke="#14294D" strokeWidth="4" />
            {/* Sepasang kaus kaki dijepit bersama bergerak */}
            <g className="anim-sidebend">
              <rect x="234" y="62" width="16" height="24" rx="4" fill="#F97316" stroke="#14294D" strokeWidth="3" />
              <path d="M214 86 H238 V164 L216 184 L204 170 L214 158 Z" fill="#FACC15" stroke="#14294D" strokeWidth="4" strokeLinejoin="round" />
              <path d="M244 86 H268 V158 L278 170 L266 184 L244 164 Z" fill="#FACC15" stroke="#14294D" strokeWidth="4" strokeLinejoin="round" />
            </g>
          </>
        );

      case 'm11': // Menata & Memakai Sepatu (sepatu kiri-kanan rapi di rak)
        return (
          <>
            <rect x="74" y="212" width="252" height="16" rx="8" fill="#D9A773" stroke="#14294D" strokeWidth="4" />
            {/* Sepatu Kiri */}
            <path d="M98 176 C110 144 140 144 156 160 L186 172 C196 176 196 198 184 208 H96 Z" fill="#14294D" stroke="#14294D" strokeWidth="4" />
            <line x1="98" y1="202" x2="184" y2="202" stroke="#F97316" strokeWidth="6" strokeLinecap="round" />
            {/* Sepatu Kanan ditempatkan sejajar */}
            <g className="anim-float">
              <path d="M214 176 C226 144 256 144 272 160 L302 172 C312 176 312 198 300 208 H212 Z" fill="#14294D" stroke="#14294D" strokeWidth="4" />
              <line x1="214" y1="202" x2="300" y2="202" stroke="#F97316" strokeWidth="6" strokeLinecap="round" />
            </g>
            <path d="M256 112 V138 M246 128 L256 140 L266 128" stroke="#10B981" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );

      case 'm12': // Mengenali Uang Kertas Rupiah (mengukur & melipat uang kertas)
        return (
          <>
            {/* Lembaran uang Rp */}
            <rect x="92" y="92" width="216" height="96" rx="12" fill="#10B981" stroke="#14294D" strokeWidth="4.5" />
            <rect x="108" y="108" width="184" height="64" rx="6" fill="#D1FAE5" />
            <text x="200" y="150" textAnchor="middle" fill="#14294D" fontSize="28" fontWeight="800" fontFamily="sans-serif">Rp 50.000</text>
            {/* Jari mengukur panjang & sudut uang */}
            <g className="anim-brush">
              <circle cx="106" cy="188" r="14" fill="#E8B896" stroke="#14294D" strokeWidth="3.5" />
              <circle cx="294" cy="188" r="14" fill="#E8B896" stroke="#14294D" strokeWidth="3.5" />
            </g>
            <path d="M126 218 H274 M138 210 L124 218 L138 226 M262 210 L276 218 L262 226" stroke="#F97316" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );

      case 'm13': // Menggunakan Ponsel Pintar (usap layar & panduan suara)
        return (
          <>
            <rect x="148" y="42" width="104" height="196" rx="22" fill="#14294D" />
            <rect x="158" y="60" width="84" height="156" rx="10" fill="#FFFFFF" />
            {/* Gelombang suara aksesibilitas */}
            <circle cx="200" cy="122" r="24" fill="#FFEDD5" stroke="#F97316" strokeWidth="3.5" className="anim-pulse-soft" />
            <path d="M190 122 L197 129 L212 114" stroke="#10B981" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            {/* Jari mengusap layar */}
            <g className="anim-brush">
              <path d="M254 188 L206 168" stroke="#E8B896" strokeWidth="18" strokeLinecap="round" />
              <circle cx="202" cy="166" r="10" fill="#E8B896" stroke="#14294D" strokeWidth="3" />
            </g>
          </>
        );

      case 'm14': // Berjalan Aman di Rumah & Tangga (tangan berpegangan di rel tangga)
        return (
          <>
            {/* Anak tangga */}
            <path d="M74 228 H134 V188 H194 V148 H254 V108 H324" stroke="#14294D" strokeWidth="7" strokeLinejoin="round" />
            {/* Pegangan tangga (handrail) */}
            <line x1="78" y1="154" x2="318" y2="54" stroke="#F97316" strokeWidth="10" strokeLinecap="round" />
            {/* Tangan meluncur aman mengikuti pegangan tangga */}
            <g className="anim-brush">
              <circle cx="198" cy="104" r="16" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
              <path d="M198 120 L192 152" stroke="#14294D" strokeWidth="10" strokeLinecap="round" />
            </g>
          </>
        );

      default: // m15: Menyiapkan Obat & Jadwal Harian (kotak obat Pagi/Siang/Malam)
        return (
          <>
            <rect x="86" y="106" width="228" height="106" rx="18" fill="#FFFFFF" stroke="#14294D" strokeWidth="4.5" />
            <line x1="162" y1="106" x2="162" y2="212" stroke="#CBD5E1" strokeWidth="3.5" />
            <line x1="238" y1="106" x2="238" y2="212" stroke="#CBD5E1" strokeWidth="3.5" />
            <text x="124" y="132" textAnchor="middle" fill="#14294D" fontSize="12" fontWeight="800" fontFamily="sans-serif">PAGI</text>
            <text x="200" y="132" textAnchor="middle" fill="#14294D" fontSize="12" fontWeight="800" fontFamily="sans-serif">SIANG</text>
            <text x="276" y="132" textAnchor="middle" fill="#14294D" fontSize="12" fontWeight="800" fontFamily="sans-serif">MALAM</text>
            <circle cx="124" cy="172" r="15" fill="#FACC15" stroke="#14294D" strokeWidth="3" className="anim-pulse-soft" />
            <circle cx="200" cy="172" r="15" fill="#F97316" stroke="#14294D" strokeWidth="3" />
            <circle cx="276" cy="172" r="15" fill="#38BDF8" stroke="#14294D" strokeWidth="3" />
            {/* Tangan mengambil obat sesuai jadwal */}
            <g className="anim-float">
              <path d="M124 62 V96" stroke="#E8B896" strokeWidth="18" strokeLinecap="round" />
              <circle cx="124" cy="98" r="10" fill="#E8B896" stroke="#14294D" strokeWidth="3" />
            </g>
          </>
        );
    }
  };

  return (
    <div className={wrapperClass}>
      <svg
        viewBox="0 0 400 280"
        fill="none"
        role="img"
        aria-label={alt || 'Ilustrasi gerakan'}
        className="w-full h-auto block rounded-2xl bg-[#F8FAFC]"
      >
        <rect width="400" height="280" rx="20" fill="#F8FAFC" />
        <circle cx="340" cy="54" r="46" fill="#FFEDD5" opacity="0.65" />
        <circle cx="64" cy="232" r="40" fill="#E0F2FE" opacity="0.7" />
        {renderScene()}
      </svg>
    </div>
  );
}
