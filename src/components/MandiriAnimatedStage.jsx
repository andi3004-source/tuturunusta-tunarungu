import React from 'react';

/**
 * Step-accurate animated visual instructor for all 15 Aktivitas Mandiri chapters (m01 - m15).
 * Every single chapter adapts its live animation, objects, arrows, and callout labels
 * to the EXACT active step (stepIdx: 0..4) from buku-saku-mandiri.json.
 */
export default function MandiriAnimatedStage({
  animKey = 'm01',
  stepIdx = 0,
  stepText = '',
  paused = false,
  slow = false,
  compact = false,
}) {
  const wrapperClass = `${paused ? 'anim-paused' : ''} ${slow ? 'anim-slow' : ''}`;

  const renderLabel = (text, x = 200, y = 258, bg = '#14294D') => {
    if (compact) return null;
    const w = Math.min(368, Math.max(150, text.length * 7.6 + 26));
    return (
      <g>
        <rect x={x - w / 2} y={y - 16} width={w} height="26" rx="13" fill={bg} />
        <text x={x} y={y + 1} textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800" fontFamily="sans-serif">
          {text}
        </text>
      </g>
    );
  };

  const renderScene = () => {
    switch (animKey) {
      /* ================= m01: MENYIKAT GIGI MANDIRI ================= */
      case 'm01': {
        if (stepIdx === 0) {
          // Step 1: Pegang gagang kanan, raba kepala sikat kiri pastikan bulu menghadap atas
          return (
            <>
              <rect x="76" y="156" width="240" height="22" rx="11" fill="#F97316" stroke="#14294D" strokeWidth="4" />
              <rect x="242" y="122" width="66" height="34" rx="8" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
              <line x1="256" y1="122" x2="256" y2="156" stroke="#94A3B8" strokeWidth="3" />
              <line x1="274" y1="122" x2="274" y2="156" stroke="#94A3B8" strokeWidth="3" />
              <line x1="292" y1="122" x2="292" y2="156" stroke="#94A3B8" strokeWidth="3" />
              {/* Tangan kanan pegang gagang */}
              <ellipse cx="128" cy="168" rx="34" ry="22" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
              {/* Jari kiri meraba bulu menghadap ke atas */}
              <g className="anim-brush">
                <path d="M274 74 V114" stroke="#E8B896" strokeWidth="18" strokeLinecap="round" />
                <circle cx="274" cy="116" r="10" fill="#E8B896" stroke="#14294D" strokeWidth="3.5" />
              </g>
              <path d="M332 146 V108 M322 118 L332 106 L342 118" stroke="#10B981" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
              {renderLabel('Bulu Sikat Menghadap Atas · Raba Jari Kiri')}
            </>
          );
        }
        if (stepIdx === 1) {
          // Step 2: Buka tutup odol & taruh tutup di meja datar
          return (
            <>
              <rect x="52" y="198" width="296" height="16" rx="8" fill="#14294D" />
              {/* Tube odol */}
              <path d="M84 96 L216 112 L212 154 L84 166 Z" fill="#38BDF8" stroke="#14294D" strokeWidth="4" strokeLinejoin="round" />
              <rect x="214" y="122" width="18" height="22" rx="4" fill="#FFFFFF" stroke="#14294D" strokeWidth="3.5" />
              {/* Tutup odol diletakkan di meja datar */}
              <g className="anim-float">
                <rect x="268" y="168" width="32" height="28" rx="6" fill="#F97316" stroke="#14294D" strokeWidth="3.5" />
              </g>
              <path d="M240 132 Q276 132 284 158" stroke="#F97316" strokeWidth="4" strokeLinecap="round" strokeDasharray="6 5" />
              {renderLabel('Buka Tutup Odol · Letakkan di Meja Datar')}
            </>
          );
        }
        if (stepIdx === 2) {
          // Step 3: Tempelkan ujung telunjuk kiri di pinggir bulu sikat sebagai patokan
          return (
            <>
              <rect x="74" y="164" width="248" height="22" rx="11" fill="#F97316" stroke="#14294D" strokeWidth="4" />
              <rect x="234" y="130" width="76" height="34" rx="8" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
              {/* Telunjuk kiri tepat di pinggir bulu */}
              <g className="anim-pulse-soft">
                <path d="M174 84 L224 136" stroke="#E8B896" strokeWidth="20" strokeLinecap="round" />
                <circle cx="226" cy="138" r="11" fill="#E8B896" stroke="#14294D" strokeWidth="3.5" />
                <circle cx="232" cy="138" r="18" stroke="#10B981" strokeWidth="3.5" strokeDasharray="5 4" />
              </g>
              {renderLabel('Telunjuk Kiri di Pinggir Bulu = Patokan Jarak')}
            </>
          );
        }
        if (stepIdx === 3) {
          // Step 4: Dekatkan mulut odol sentuh telunjuk, pencet seukuran biji jagung
          return (
            <>
              <rect x="74" y="174" width="248" height="20" rx="10" fill="#F97316" stroke="#14294D" strokeWidth="4" />
              <rect x="234" y="140" width="76" height="34" rx="8" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
              {/* Telunjuk patokan */}
              <circle cx="226" cy="148" r="11" fill="#E8B896" stroke="#14294D" strokeWidth="3.5" />
              {/* Odol mendekat & memencet titik seukuran biji jagung */}
              <g className="anim-brush">
                <path d="M108 58 L230 112 L222 134 L94 94 Z" fill="#38BDF8" stroke="#14294D" strokeWidth="4" />
                <circle cx="254" cy="132" r="10" fill="#10B981" stroke="#14294D" strokeWidth="3" />
              </g>
              {renderLabel('Pencet Odol Perlahan Seukuran Biji Jagung')}
            </>
          );
        }
        // Step 5: Tutup kembali odol sebelum menyikat gigi
        return (
          <>
            <path d="M76 106 L210 120 L206 160 L76 172 Z" fill="#38BDF8" stroke="#14294D" strokeWidth="4" />
            <g className="anim-brush">
              <rect x="210" y="124" width="32" height="32" rx="6" fill="#F97316" stroke="#14294D" strokeWidth="4" />
            </g>
            <circle cx="304" cy="140" r="28" fill="#10B981" stroke="#14294D" strokeWidth="4" />
            <path d="M292 140 L300 148 L318 130" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            {renderLabel('Tutup Rapat Odol · Siap Menyikat Gigi!')}
          </>
        );
      }

      /* ================= m02: MEMBEDAKAN SABUN & SAMPO ================= */
      case 'm02': {
        if (stepIdx === 0) {
          // Step 1: Ikat 1 karet gelang di leher botol sampo
          return (
            <>
              <rect x="158" y="84" width="84" height="134" rx="24" fill="#EDE9FE" stroke="#14294D" strokeWidth="4" />
              <rect x="180" y="56" width="40" height="28" rx="8" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
              <g className="anim-pulse-soft">
                <rect x="168" y="78" width="64" height="16" rx="8" fill="#F97316" stroke="#14294D" strokeWidth="3.5" />
              </g>
              <text x="200" y="162" textAnchor="middle" fill="#14294D" fontSize="15" fontWeight="800">SAMPO</text>
              {renderLabel('Ikat 1 Karet Gelang di Leher Botol Sampo')}
            </>
          );
        }
        if (stepIdx === 1) {
          // Step 2: Biarkan botol sabun tetap polos tanpa karet
          return (
            <>
              <rect x="158" y="88" width="84" height="130" rx="18" fill="#E0F2FE" stroke="#14294D" strokeWidth="4" />
              <rect x="184" y="62" width="32" height="26" rx="6" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
              <text x="200" y="156" textAnchor="middle" fill="#14294D" fontSize="15" fontWeight="800">SABUN</text>
              <text x="200" y="178" textAnchor="middle" fill="#0284C7" fontSize="12" fontWeight="700">(POLOS)</text>
              {renderLabel('Botol Sabun Dibiarkan Polos Tanpa Karet')}
            </>
          );
        }
        if (stepIdx === 4) {
          // Step 5: Cium sedikit aromanya di telapak tangan jika ragu
          return (
            <>
              <circle cx="152" cy="116" r="34" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
              <circle cx="164" cy="110" r="3.5" fill="#14294D" />
              <path d="M184 118 L194 126 L184 130" stroke="#14294D" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              <g className="anim-float">
                <ellipse cx="242" cy="158" rx="34" ry="18" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
                <path d="M226 132 Q234 114 226 98 M248 132 Q256 114 248 98" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
              </g>
              {renderLabel('Cium Aroma di Telapak Tangan Jika Ragu')}
            </>
          );
        }
        // Step 3 & 4: Susun tetap Kiri=Sabun, Kanan=Sampo & raba leher botol
        return (
          <>
            <rect x="76" y="210" width="248" height="14" rx="7" fill="#14294D" />
            <rect x="102" y="102" width="72" height="108" rx="16" fill="#E0F2FE" stroke="#14294D" strokeWidth="4" />
            <rect x="122" y="80" width="32" height="22" rx="6" fill="#FFFFFF" stroke="#14294D" strokeWidth="3.5" />
            <text x="138" y="156" textAnchor="middle" fill="#14294D" fontSize="12" fontWeight="800">KIRI</text>
            <text x="138" y="174" textAnchor="middle" fill="#0284C7" fontSize="11" fontWeight="700">SABUN</text>

            <rect x="224" y="92" width="72" height="118" rx="22" fill="#EDE9FE" stroke="#14294D" strokeWidth="4" />
            <rect x="242" y="68" width="36" height="24" rx="6" fill="#FFFFFF" stroke="#14294D" strokeWidth="3.5" />
            <rect x="234" y="88" width="52" height="12" rx="6" fill="#F97316" stroke="#14294D" strokeWidth="3" />
            <text x="260" y="156" textAnchor="middle" fill="#14294D" fontSize="12" fontWeight="800">KANAN</text>
            <text x="260" y="174" textAnchor="middle" fill="#7C3AED" fontSize="11" fontWeight="700">SAMPO</text>
            {stepIdx === 3 && (
              <g className="anim-brush">
                <path d="M342 94 L294 94" stroke="#E8B896" strokeWidth="18" strokeLinecap="round" />
                <circle cx="290" cy="94" r="10" fill="#E8B896" stroke="#14294D" strokeWidth="3.5" />
              </g>
            )}
            {renderLabel(stepIdx === 3 ? 'Raba Leher Botol Sebelum Menekan Pompa' : 'Posisi Tetap: Kiri Sabun · Kanan Sampo')}
          </>
        );
      }

      /* ================= m03: MANDI & CEK SUHU AIR AMAN ================= */
      case 'm03': {
        if (stepIdx === 0) {
          return (
            <>
              <rect x="116" y="108" width="168" height="32" rx="16" fill="#CBD5E1" stroke="#14294D" strokeWidth="4" />
              <g className="anim-sidebend">
                <circle cx="152" cy="124" r="24" fill="#38BDF8" stroke="#14294D" strokeWidth="4" />
                <text x="152" y="129" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">DINGIN</text>
              </g>
              <circle cx="248" cy="124" r="24" fill="#FCA5A5" stroke="#14294D" strokeWidth="4" />
              <text x="248" y="129" textAnchor="middle" fill="#14294D" fontSize="12" fontWeight="800">PANAS</text>
              {renderLabel('Buka Keran Air Dingin Lebih Dulu Perlahan')}
            </>
          );
        }
        if (stepIdx === 2 || stepIdx === 3) {
          return (
            <>
              <circle cx="200" cy="64" r="22" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
              <path d="M168 96 H232 L226 178 H174 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
              <line x1="186" y1="178" x2="186" y2="220" stroke="#14294D" strokeWidth="14" strokeLinecap="round" />
              <line x1="214" y1="178" x2="214" y2="220" stroke="#14294D" strokeWidth="14" strokeLinecap="round" />
              <g className="anim-float">
                <path d="M266 86 V196 M256 184 L266 198 L276 184" stroke="#F97316" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              </g>
              {renderLabel(stepIdx === 2 ? 'Sabuni Teratur dari Atas ke Bawah' : 'Bilas & Raba Kulit Hingga Tidak Licin')}
            </>
          );
        }
        if (stepIdx === 4) {
          return (
            <>
              <line x1="94" y1="74" x2="306" y2="74" stroke="#14294D" strokeWidth="7" strokeLinecap="round" />
              <g className="anim-sidebend">
                <rect x="148" y="74" width="104" height="128" rx="12" fill="#38BDF8" stroke="#14294D" strokeWidth="4" />
                <line x1="158" y1="176" x2="242" y2="176" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
              </g>
              {renderLabel('Matikan Keran · Ambil Handuk di Tempat Tetap')}
            </>
          );
        }
        // Step 2 (idx 1): Cek suhu air dengan punggung tangan
        return (
          <>
            <path d="M108 54 H206 C228 54 240 68 240 88" stroke="#14294D" strokeWidth="8" strokeLinecap="round" />
            <path d="M208 88 H272 C272 110 208 110 208 88 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
            <path d="M222 118 V172 M240 118 V178 M258 118 V172" stroke="#0EA5E9" strokeWidth="5" strokeLinecap="round" className="anim-water" />
            <g className="anim-float">
              <path d="M144 190 L242 182 C258 181 264 196 250 204 L144 212 Z" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
              <circle cx="300" cy="182" r="22" fill="#10B981" stroke="#14294D" strokeWidth="4" />
              <text x="300" y="187" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">37°C</text>
            </g>
            {renderLabel('Cek Suhu Air Pakai Punggung Tangan Dulu')}
          </>
        );
      }

      /* ================= m04: MERAPIKAN RAMBUT & KUKU ================= */
      case 'm04': {
        if (stepIdx >= 2) {
          // Step 3-5: Potong kuku aman (ukur dengan jari -> selipkan sedikit -> raba tepi)
          return (
            <>
              {/* Jari & kuku */}
              <rect x="86" y="114" width="128" height="44" rx="22" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
              <rect x="176" y="120" width="32" height="32" rx="10" fill="#FFF1F2" stroke="#14294D" strokeWidth="3.5" />
              {/* Gunting kuku mendekat lembut */}
              <g className="anim-brush">
                <path d="M214 128 L296 108 L302 126 L216 142 Z" fill="#94A3B8" stroke="#14294D" strokeWidth="3.5" />
                <path d="M216 146 L296 164 L290 180 L214 154 Z" fill="#CBD5E1" stroke="#14294D" strokeWidth="3.5" />
              </g>
              {renderLabel(
                stepIdx === 2
                  ? 'Raba Tepi Kuku untuk Mengukur Panjang'
                  : stepIdx === 3
                  ? 'Selipkan Ujung Kuku Sedikit Demi Sedikit'
                  : 'Raba Tepi Kuku Pastikan Halus & Rapi'
              )}
            </>
          );
        }
        // Step 1-2: Menyisir rambut & membelah rambut dengan ujung telunjuk
        return (
          <>
            <circle cx="176" cy="126" r="46" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
            <path d="M130 118 C132 72 220 72 222 118 C204 100 148 100 130 118 Z" fill="#14294D" />
            <g className="anim-float">
              <rect x="234" y="84" width="22" height="84" rx="8" fill="#F97316" stroke="#14294D" strokeWidth="3.5" />
              <line x1="218" y1="96" x2="234" y2="96" stroke="#14294D" strokeWidth="4" />
              <line x1="218" y1="110" x2="234" y2="110" stroke="#14294D" strokeWidth="4" />
              <line x1="218" y1="124" x2="234" y2="124" stroke="#14294D" strokeWidth="4" />
              <line x1="218" y1="138" x2="234" y2="138" stroke="#14294D" strokeWidth="4" />
            </g>
            {renderLabel(stepIdx === 0 ? 'Sisir + Tangan Lain Rasakan Rambut Kusut' : 'Belah Rambut dengan Ujung Telunjuk dari Dahi')}
          </>
        );
      }

      /* ================= m05: MENUANG AIR TANPA TUMPAH ================= */
      case 'm05': {
        const showWater = stepIdx >= 3;
        const full = stepIdx === 4;
        return (
          <>
            <rect x="74" y="214" width="252" height="14" rx="7" fill="#14294D" />
            {/* Gelas */}
            <path d="M190 124 H268 L260 214 H198 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
            {/* Air dalam gelas */}
            {showWater && (
              <path
                d={full ? 'M194 148 H264 L258 210 H200 Z' : 'M197 176 H261 L258 210 H200 Z'}
                fill="#38BDF8"
                opacity="0.85"
              />
            )}
            {/* Jari telunjuk kiri mengait bibir gelas 2 cm */}
            {stepIdx >= 1 && (
              <g className={full ? 'anim-pulse-soft' : ''}>
                <path d="M316 130 H266 C256 130 252 140 254 150" stroke="#E8B896" strokeWidth="15" strokeLinecap="round" />
                <circle cx="254" cy="150" r="7" fill="#E8B896" stroke="#14294D" strokeWidth="3" />
                {stepIdx === 1 && (
                  <text x="296" y="162" fill="#F97316" fontSize="12" fontWeight="800">2 cm</text>
                )}
              </g>
            )}
            {/* Teko kanan menyentuh tepi gelas & menuang */}
            {stepIdx >= 2 && (
              <g className={stepIdx === 3 ? 'anim-sidebend' : ''}>
                <rect x="96" y="64" width="80" height="66" rx="12" fill="#F97316" stroke="#14294D" strokeWidth="4" transform="rotate(24 136 97)" />
              </g>
            )}
            {stepIdx === 3 && (
              <path d="M180 108 Q214 118 220 176" stroke="#0EA5E9" strokeWidth="8" strokeLinecap="round" className="anim-water" />
            )}
            {full && (
              <>
                <circle cx="314" cy="86" r="24" fill="#EF4444" stroke="#14294D" strokeWidth="3.5" />
                <text x="314" y="91" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">STOP</text>
              </>
            )}
            {renderLabel(
              [
                'Letakkan Gelas di Meja Datar · Pegang Kiri',
                'Kaitkan Telunjuk Kiri 2 cm di Bibir Gelas',
                'Sentuhkan Corong Teko ke Tepi Gelas Seberang',
                'Tuang Perlahan Sambil Dengar Bunyi Air',
                'Berhenti Segera Saat Air Sentuh Ujung Jari!',
              ][stepIdx] || 'Menuang Air Tanpa Tumpah'
            )}
          </>
        );
      }

      /* ================= m06: MAKAN METODE ARAH JAM ================= */
      case 'm06': {
        // EXACT positions from buku-saku-mandiri.json:
        // Jam 6 = NASI, Jam 12 = LAUK UTAMA, Jam 9/3 = SAYUR, Jam 2 = GELAS MINUM
        return (
          <>
            {/* Piring jam */}
            <circle cx="192" cy="142" r="82" fill="#FFFFFF" stroke="#14294D" strokeWidth="5" />
            <circle cx="192" cy="142" r="64" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="5 5" />
            {/* Jam 12: Lauk Utama */}
            <circle cx="192" cy="92" r="20" fill="#F97316" stroke="#14294D" strokeWidth="3" className={stepIdx === 1 ? 'anim-pulse-soft' : ''} />
            <text x="192" y="90" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">12</text>
            <text x="192" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">LAUK</text>
            {/* Jam 6: Nasi */}
            <circle cx="192" cy="192" r="22" fill="#14294D" stroke="#14294D" strokeWidth="3" className={stepIdx === 1 ? 'anim-pulse-soft' : ''} />
            <text x="192" y="190" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">6</text>
            <text x="192" y="202" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">NASI</text>
            {/* Jam 9 & 3: Sayur */}
            <circle cx="140" cy="142" r="19" fill="#10B981" stroke="#14294D" strokeWidth="3" />
            <text x="140" y="140" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">9</text>
            <text x="140" y="151" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="700">SAYUR</text>
            <circle cx="244" cy="142" r="19" fill="#10B981" stroke="#14294D" strokeWidth="3" />
            <text x="244" y="140" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">3</text>
            <text x="244" y="151" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="700">SAYUR</text>
            {/* Jam 2 (kanan atas): Gelas Minum */}
            <g className={stepIdx === 2 ? 'anim-pulse-soft' : ''}>
              <circle cx="304" cy="76" r="24" fill="#BAE6FD" stroke="#14294D" strokeWidth="4" />
              <text x="304" y="74" textAnchor="middle" fill="#14294D" fontSize="10" fontWeight="800">JAM 2</text>
              <text x="304" y="86" textAnchor="middle" fill="#0369A1" fontSize="9" fontWeight="800">GELAS</text>
            </g>
            {/* Garpu kiri & Sendok kanan (Step 4-5) */}
            {stepIdx >= 3 && (
              <>
                <g className="anim-brush">
                  <line x1="88" y1="204" x2="128" y2="168" stroke="#14294D" strokeWidth="7" strokeLinecap="round" />
                  <line x1="304" y1="204" x2="258" y2="172" stroke="#F97316" strokeWidth="8" strokeLinecap="round" />
                </g>
              </>
            )}
            {renderLabel(
              [
                'Bayangkan Piring Seperti Permukaan Jam',
                '6: Nasi · 12: Lauk Utama · 9 & 3: Sayur',
                'Letakkan Gelas Minum di Arah Jam 2 (Kanan Atas)',
                'Sendok Tangan Kanan · Garpu Tangan Kiri',
                'Garpu Menahan & Dorong Nasi Naik ke Sendok',
              ][stepIdx] || 'Makan Metode Arah Jam'
            )}
          </>
        );
      }

      /* ================= m07: MEMBUAT TEH / KOPI HANGAT ================= */
      case 'm07': {
        return (
          <>
            <rect x="86" y="210" width="228" height="14" rx="7" fill="#14294D" />
            <rect x="146" y="114" width="104" height="96" rx="18" fill="#FFFFFF" stroke="#14294D" strokeWidth="4.5" />
            <path d="M250 134 C280 134 280 184 250 184" stroke="#14294D" strokeWidth="9" strokeLinecap="round" />
            {stepIdx >= 1 && (
              <g className="anim-float">
                <path d="M198 114 Q236 102 266 138" stroke="#14294D" strokeWidth="3" fill="none" />
                <rect x="180" y="138" width="36" height="32" rx="6" fill="#FEF3C7" stroke="#14294D" strokeWidth="3" />
              </g>
            )}
            {stepIdx === 2 && (
              <g className="anim-brush">
                <line x1="112" y1="74" x2="188" y2="108" stroke="#F97316" strokeWidth="8" strokeLinecap="round" />
                <ellipse cx="194" cy="110" rx="14" ry="8" fill="#FFFFFF" stroke="#14294D" strokeWidth="3" />
              </g>
            )}
            {stepIdx >= 3 && (
              <>
                <rect x="156" y="132" width="84" height="68" rx="8" fill="#D97706" opacity="0.85" />
                {/* Punggung tangan kiri menyentuh DINDING LUAR cangkir (bukan dicelup!) */}
                <g className="anim-pulse-soft">
                  <path d="M84 156 L138 156" stroke="#E8B896" strokeWidth="22" strokeLinecap="round" />
                  <circle cx="140" cy="156" r="11" fill="#E8B896" stroke="#14294D" strokeWidth="3.5" />
                </g>
                <path d="M174 96 Q182 80 174 64 M214 96 Q222 80 214 64" stroke="#F97316" strokeWidth="4" strokeLinecap="round" className="anim-float" />
              </>
            )}
            {renderLabel(
              [
                'Taruh Cangkir di Atas Nampan Dekat Wastafel',
                'Kaitkan Tali Teh Celup pada Gagang Cangkir',
                'Ratakan Gula pada Sendok Teh Agar Pas',
                'Sentuh Dinding Luar Cangkir (Jangan Celup Jari!)',
                'Berhenti Menuang Saat Dinding Atas Terasa Hangat',
              ][stepIdx] || 'Membuat Teh / Kopi Hangat'
            )}
          </>
        );
      }

      /* ================= m08: MEMASAK NASI RICE COOKER ================= */
      case 'm08': {
        if (stepIdx === 2) {
          // Step 3: Ukur air setinggi 1 ruas jari telunjuk di atas beras
          return (
            <>
              <path d="M104 102 H296 L284 212 H116 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4.5" />
              <rect x="118" y="162" width="164" height="46" rx="6" fill="#FEF3C7" />
              <rect x="114" y="128" width="172" height="36" fill="#BAE6FD" opacity="0.8" />
              {/* Jari telunjuk mengukur 1 ruas */}
              <g className="anim-float">
                <rect x="190" y="72" width="20" height="90" rx="10" fill="#E8B896" stroke="#14294D" strokeWidth="3.5" />
                <line x1="190" y1="130" x2="210" y2="130" stroke="#F97316" strokeWidth="4" />
              </g>
              <text x="252" y="148" fill="#14294D" fontSize="12" fontWeight="800">1 Ruas Jari</text>
              {renderLabel('Ukur Air Setinggi 1 Ruas Pertama Jari Telunjuk')}
            </>
          );
        }
        return (
          <>
            <rect x="116" y="96" width="168" height="118" rx="22" fill="#FFFFFF" stroke="#14294D" strokeWidth="5" />
            <path d="M124 96 C144 64 256 64 276 96 Z" fill="#14294D" />
            <rect x="158" y="146" width="84" height="44" rx="12" fill="#F8FAFC" stroke="#14294D" strokeWidth="3.5" />
            <circle cx="182" cy="168" r="10" fill="#F97316" className="anim-pulse-soft" />
            <circle cx="218" cy="168" r="10" fill="#10B981" />
            {stepIdx === 3 && (
              <g className="anim-brush">
                <rect x="242" y="184" width="66" height="32" rx="8" fill="#FACC15" stroke="#14294D" strokeWidth="3.5" />
              </g>
            )}
            {renderLabel(
              [
                'Takar Beras Rata Bibir Gelas · Tuang ke Panci',
                'Cuci Beras · Tahan Beras dengan Telapak Tangan',
                'Ukur Air Setinggi 1 Ruas Jari Telunjuk',
                'Lap Luar & Dasar Panci Hingga Kering',
                'Tutup Hingga Bunyi Klik · Colok Tangan Kering',
              ][stepIdx] || 'Memasak Nasi Rice Cooker'
            )}
          </>
        );
      }

      /* ================= m09: MEMAKAI BAJU TIDAK TERBALIK ================= */
      case 'm09': {
        return (
          <>
            <path
              d="M132 76 L168 58 H232 L268 76 L292 126 L254 142 L244 114 V216 H156 V114 L146 142 L108 126 Z"
              fill="#FFFFFF"
              stroke="#14294D"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {stepIdx === 0 && (
              <>
                <rect x="184" y="62" width="32" height="18" rx="4" fill="#F97316" stroke="#14294D" strokeWidth="3" className="anim-pulse-soft" />
                <g className="anim-brush">
                  <circle cx="216" cy="70" r="11" fill="#E8B896" stroke="#14294D" strokeWidth="3.5" />
                </g>
              </>
            )}
            {stepIdx === 1 && (
              <line x1="156" y1="114" x2="156" y2="216" stroke="#F97316" strokeWidth="6" strokeDasharray="6 5" className="anim-pulse-soft" />
            )}
            {stepIdx >= 2 && (
              <>
                <circle cx="200" cy="112" r="6" fill="#F97316" stroke="#14294D" strokeWidth="2.5" className="anim-pulse-soft" />
                <circle cx="200" cy="144" r="6" fill="#F97316" stroke="#14294D" strokeWidth="2.5" />
                <circle cx="200" cy="176" r="6" fill="#F97316" stroke="#14294D" strokeWidth="2.5" />
                {stepIdx === 3 && <line x1="146" y1="218" x2="254" y2="218" stroke="#10B981" strokeWidth="5" strokeLinecap="round" />}
              </>
            )}
            {renderLabel(
              [
                'Raba Label Merek di Bagian Belakang Kerah',
                'Jahitan Kasar Harus di Sisi Dalam Kulit',
                'Kancingkan Berurutan Satu Per Satu',
                'Raba Ujung Bawah Kiri & Kanan Harus Sejajar',
              ][stepIdx] || 'Memakai Baju Tidak Terbalik'
            )}
          </>
        );
      }

      /* ================= m10: WARNA PAKAIAN & KAUS KAKI ================= */
      case 'm10': {
        return (
          <>
            <line x1="68" y1="58" x2="332" y2="58" stroke="#14294D" strokeWidth="7" strokeLinecap="round" />
            <rect x="86" y="88" width="54" height="98" rx="10" fill="#1E293B" stroke="#14294D" strokeWidth="4" />
            <rect x="150" y="88" width="54" height="98" rx="10" fill="#3B82F6" stroke="#14294D" strokeWidth="4" />
            <rect x="214" y="88" width="54" height="98" rx="10" fill="#F8FAFC" stroke="#14294D" strokeWidth="4" />
            {/* Sepasang kaus kaki dijepit */}
            <g className="anim-sidebend">
              <rect x="292" y="58" width="16" height="22" rx="4" fill="#F97316" stroke="#14294D" strokeWidth="3" />
              <path d="M278 80 H300 V152 L282 168 L272 156 L278 146 Z" fill="#FACC15" stroke="#14294D" strokeWidth="3.5" />
              <path d="M302 80 H324 V146 L330 156 L320 168 L302 152 Z" fill="#FACC15" stroke="#14294D" strokeWidth="3.5" />
            </g>
            {renderLabel(
              [
                'Susun Lemari: Gelap di Kiri · Terang di Kanan',
                'Tandai Label: 1 Peniti Hitam · 2 Peniti Biru',
                'Satukan & Jepit Sepasang Kaus Kaki Setelah Cuci',
                'Raba Jenis Bahan Kain (Katun / Kemeja / Sweter)',
              ][stepIdx] || 'Warna Pakaian & Kaus Kaki'
            )}
          </>
        );
      }

      /* ================= m11: MENATA & MEMAKAI SEPATU ================= */
      case 'm11': {
        return (
          <>
            <rect x="74" y="204" width="252" height="14" rx="7" fill="#D9A773" stroke="#14294D" strokeWidth="4" />
            <path d="M96 168 C108 138 138 138 154 154 L184 166 C194 170 194 192 182 202 H94 Z" fill="#14294D" />
            <line x1="96" y1="196" x2="182" y2="196" stroke="#F97316" strokeWidth="6" strokeLinecap="round" />
            <g className="anim-float">
              <path d="M214 168 C226 138 256 138 272 154 L302 166 C312 170 312 192 300 202 H212 Z" fill="#14294D" />
              <line x1="214" y1="196" x2="300" y2="196" stroke="#F97316" strokeWidth="6" strokeLinecap="round" />
            </g>
            {stepIdx === 1 && (
              <path d="M188 144 Q200 162 212 144" stroke="#10B981" strokeWidth="4.5" strokeLinecap="round" className="anim-pulse-soft" />
            )}
            {renderLabel(
              [
                'Letakkan Sepatu Berpasangan di Rak yang Sama',
                'Raba Lengkungan Sol Dalam Menghadap Tengah',
                'Cek Bagian Dalam Sepatu dengan Jari Dulu',
                'Ikat Tali Sepatu dengan Simpul Pita Ganda',
              ][stepIdx] || 'Menata & Memakai Sepatu'
            )}
          </>
        );
      }

      /* ================= m12: MENGENALI UANG KERTAS RUPIAH ================= */
      case 'm12': {
        return (
          <>
            <rect x="86" y="84" width="228" height="100" rx="12" fill="#10B981" stroke="#14294D" strokeWidth="4.5" />
            <rect x="102" y="100" width="196" height="68" rx="6" fill="#D1FAE5" />
            {/* Garis timbul kode tunanetra di tepi kanan & kiri */}
            <g className="anim-pulse-soft">
              <line x1="92" y1="112" x2="106" y2="112" stroke="#F97316" strokeWidth="5" strokeLinecap="round" />
              <line x1="92" y1="124" x2="106" y2="124" stroke="#F97316" strokeWidth="5" strokeLinecap="round" />
              <line x1="294" y1="112" x2="308" y2="112" stroke="#F97316" strokeWidth="5" strokeLinecap="round" />
              <line x1="294" y1="124" x2="308" y2="124" stroke="#F97316" strokeWidth="5" strokeLinecap="round" />
            </g>
            <text x="200" y="144" textAnchor="middle" fill="#14294D" fontSize="26" fontWeight="800">Rp 50.000</text>
            <g className="anim-brush">
              <circle cx="100" cy="184" r="12" fill="#E8B896" stroke="#14294D" strokeWidth="3.5" />
              <circle cx="300" cy="184" r="12" fill="#E8B896" stroke="#14294D" strokeWidth="3.5" />
            </g>
            {renderLabel(
              [
                'Raba Garis Timbul Pendek di Tepi Kanan & Kiri',
                'Semakin Sedikit Garis Timbul = Nominal Lebih Besar',
                'Bandingkan Panjang dengan 1 Uang Acuan',
                'Atur Dompet dengan Sistem Lipatan Tetap',
                'Raba & Susun Kembalian Sebelum Tinggalkan Kasir',
              ][stepIdx] || 'Mengenali Uang Kertas Rupiah'
            )}
          </>
        );
      }

      /* ================= m13: MENGGUNAKAN PONSEL PINTAR ================= */
      case 'm13': {
        return (
          <>
            <rect x="148" y="34" width="104" height="192" rx="20" fill="#14294D" />
            <rect x="158" y="52" width="84" height="152" rx="10" fill="#FFFFFF" />
            <circle cx="200" cy="112" r="22" fill="#FFEDD5" stroke="#F97316" strokeWidth="3.5" className="anim-pulse-soft" />
            <g className={stepIdx === 1 || stepIdx === 3 ? 'anim-brush' : 'anim-float'}>
              <circle cx="200" cy="156" r="12" fill="#E8B896" stroke="#14294D" strokeWidth="3.5" />
              {stepIdx === 3 && <circle cx="222" cy="156" r="12" fill="#E8B896" stroke="#14294D" strokeWidth="3.5" />}
            </g>
            {stepIdx === 1 && (
              <path d="M168 184 H232 M222 176 L234 184 L222 192" stroke="#F97316" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            )}
            {renderLabel(
              [
                'Tempelkan 1 Jari untuk Dengar Nama Ikon',
                'Geser 1 Jari Kanan/Kiri Pindah Menu',
                'Ketuk Layar 2x Cepat untuk Membuka Menu',
                'Gunakan 2 Jari Sekaligus untuk Menggulir',
                'Gunakan Dikte Suara / Asisten Suara',
              ][stepIdx] || 'Menggunakan Ponsel Pintar'
            )}
          </>
        );
      }

      /* ================= m14: BERJALAN AMAN DI RUMAH & TANGGA ================= */
      case 'm14': {
        if (stepIdx === 0 || stepIdx === 1) {
          // Step 1: Pelindung Atas (lengan menyilang depan wajah) | Step 2: Pelindung Bawah (menyilang depan pinggul)
          return (
            <>
              <circle cx="192" cy="64" r="22" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
              <path d="M168 94 H216 L212 170 H172 Z" fill="#FFFFFF" stroke="#14294D" strokeWidth="4" />
              <line x1="184" y1="170" x2="178" y2="222" stroke="#14294D" strokeWidth="14" strokeLinecap="round" />
              <line x1="202" y1="170" x2="212" y2="222" stroke="#14294D" strokeWidth="14" strokeLinecap="round" />
              {/* Lengan pelindung atas */}
              <g className={stepIdx === 0 ? 'anim-pulse-soft' : ''}>
                <path d="M214 106 L252 84 L232 68" stroke="#F97316" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
              </g>
              {/* Lengan pelindung bawah */}
              {stepIdx === 1 && (
                <g className="anim-pulse-soft">
                  <path d="M174 114 L238 158" stroke="#10B981" strokeWidth="13" strokeLinecap="round" />
                </g>
              )}
              {renderLabel(
                stepIdx === 0
                  ? 'Pelindung Atas: Lengan Menyilang Depan Wajah'
                  : 'Pelindung Bawah: Tangan Menyilang Depan Pinggul'
              )}
            </>
          );
        }
        // Step 3-5: Pintu penuh & Susuran tangga + hitung anak tangga
        return (
          <>
            <path d="M74 218 H134 V180 H194 V142 H254 V104 H324" stroke="#14294D" strokeWidth="7" strokeLinejoin="round" />
            <line x1="78" y1="146" x2="318" y2="48" stroke="#F97316" strokeWidth="10" strokeLinecap="round" />
            <g className="anim-brush">
              <circle cx="198" cy="96" r="15" fill="#E8B896" stroke="#14294D" strokeWidth="4" />
            </g>
            {stepIdx === 4 && (
              <>
                <text x="104" y="210" fill="#F97316" fontSize="14" fontWeight="800">1</text>
                <text x="164" y="172" fill="#F97316" fontSize="14" fontWeight="800">2</text>
                <text x="224" y="134" fill="#F97316" fontSize="14" fontWeight="800">3</text>
              </>
            )}
            {renderLabel(
              [
                'Teknik Pelindung Atas',
                'Teknik Pelindung Bawah',
                'Pintu Harus Terbuka Penuh atau Tertutup Penuh',
                'Pegang Susuran Tangga · Cek Tepi Tangga Pertama',
                'Hitung Jumlah Anak Tangga Hingga Lantai Datar',
              ][stepIdx] || 'Berjalan Aman di Rumah & Tangga'
            )}
          </>
        );
      }

      /* ================= m15: MENYIAPKAN OBAT & JADWAL HARIAN ================= */
      default: {
        return (
          <>
            <rect x="82" y="96" width="236" height="106" rx="18" fill="#FFFFFF" stroke="#14294D" strokeWidth="4.5" />
            <line x1="160" y1="96" x2="160" y2="202" stroke="#CBD5E1" strokeWidth="3.5" />
            <line x1="240" y1="96" x2="240" y2="202" stroke="#CBD5E1" strokeWidth="3.5" />
            <text x="121" y="122" textAnchor="middle" fill="#14294D" fontSize="12" fontWeight="800">PAGI</text>
            <text x="200" y="122" textAnchor="middle" fill="#14294D" fontSize="12" fontWeight="800">SIANG</text>
            <text x="279" y="122" textAnchor="middle" fill="#14294D" fontSize="12" fontWeight="800">MALAM</text>
            <circle cx="121" cy="162" r="15" fill="#FACC15" stroke="#14294D" strokeWidth="3" className="anim-pulse-soft" />
            <circle cx="200" cy="162" r="15" fill="#F97316" stroke="#14294D" strokeWidth="3" />
            <circle cx="279" cy="162" r="15" fill="#38BDF8" stroke="#14294D" strokeWidth="3" />
            <g className="anim-float">
              <path d="M121 54 V86" stroke="#E8B896" strokeWidth="18" strokeLinecap="round" />
              <circle cx="121" cy="88" r="10" fill="#E8B896" stroke="#14294D" strokeWidth="3" />
            </g>
            {renderLabel(
              [
                'Pisahkan Obat Pagi · Siang · Malam Kiri ke Kanan',
                'Botol Sirup: 1 Karet = Pagi · 2 Karet = Malam',
                'Pasang Alarm Suara Berlabel di Ponsel',
                'Tuang Pil ke Telapak Tangan Kiri di Atas Meja',
                'Tutup Kembali Sekat Setelah Obat Diminum',
              ][stepIdx] || 'Menyiapkan Obat & Jadwal Harian'
            )}
          </>
        );
      }
    }
  };

  return (
    <div className={wrapperClass}>
      <svg
        viewBox="0 0 400 280"
        fill="none"
        role="img"
        aria-label={stepText || `Visual langkah ${stepIdx + 1}`}
        className="w-full h-auto block rounded-2xl bg-[#F8FAFC]"
      >
        <rect width="400" height="280" rx="20" fill="#F8FAFC" />
        <circle cx="342" cy="52" r="44" fill="#FFEDD5" opacity="0.65" />
        <circle cx="58" cy="226" r="38" fill="#E0F2FE" opacity="0.7" />
        {renderScene()}
      </svg>
    </div>
  );
}
