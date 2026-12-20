/**
 * Evaluates MediaPipe 21-point hand landmarks against the target sign gesture
 * shown in AnimatedSignAvatar (left guide panel in ConversationView).
 *
 * Landmark indices:
 * 0: wrist
 * 4: thumb tip, 3: thumb IP
 * 8: index tip, 6: index PIP
 * 12: middle tip, 10: middle PIP
 * 16: ring tip, 14: ring PIP
 * 20: pinky tip, 18: pinky PIP
 */

function dist(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

function countExtendedFingers(hand) {
  let count = 0;
  // Index, middle, ring, pinky: tip higher (smaller y) than PIP joint
  const pairs = [
    [8, 6],
    [12, 10],
    [16, 14],
    [20, 18],
  ];
  for (const [tip, pip] of pairs) {
    if (hand[tip].y < hand[pip].y - 0.02) count += 1;
  }
  // Thumb: distance from pinky MCP (17) greater than thumb IP (3)
  if (dist(hand[4], hand[17]) > dist(hand[3], hand[17]) * 1.1) {
    count += 1;
  }
  return count;
}

function isHandOpen(hand) {
  return countExtendedFingers(hand) >= 4;
}

function isFingersPinched(hand) {
  // Tips of thumb(4), index(8), middle(12) clustered close together (Sign: Eat)
  const d1 = dist(hand[4], hand[8]);
  const d2 = dist(hand[8], hand[12]);
  const palmSize = Math.max(0.08, dist(hand[0], hand[9]));
  return d1 < palmSize * 0.65 && d2 < palmSize * 0.55;
}

function avgY(hand) {
  return (hand[0].y + hand[9].y + hand[12].y) / 3;
}

function avgX(hand) {
  return (hand[0].x + hand[9].x) / 2;
}

export const GESTURE_REQUIREMENTS = {
  perkenalan: {
    title: 'Halo & Sapa (Lambaikan Tangan)',
    handsNeeded: 1,
    instruction: 'Angkat 1 tangan terbuka di bagian atas layar lalu lambaikan perlahan.',
  },
  restoran: {
    title: 'Makan & Minum (Arahkan ke Mulut)',
    handsNeeded: 1,
    instruction: 'Kuncupkan ujung jari dan arahkan tangan ke tengah-atas (dekat area mulut).',
  },
  sekolah: {
    title: 'Buku & Belajar (Buka 2 Telapak)',
    handsNeeded: 2,
    instruction: 'Tunjukkan 2 telapak tangan terbuka berdampingan seperti membuka buku.',
  },
  rumah: {
    title: 'Rumah (Bentuk Atap ^)',
    handsNeeded: 2,
    instruction: 'Pertemukan ujung jari kedua tangan di atas membentuk segitiga atap rumah (^).',
  },
  belanja: {
    title: 'Tanya & Belanja (Telapak Terbuka)',
    handsNeeded: 1,
    instruction: 'Arahkan 1 telapak tangan terbuka menghadap kamera dengan jelas.',
  },
  hebat: {
    title: 'Tepuk Tangan Tuli (2 Tangan ke Atas)',
    handsNeeded: 2,
    instruction: 'Angkat kedua telapak tangan terbuka tinggi ke atas lalu goyangkan!',
  },
  coba_lagi: {
    title: 'Coba Lagi (Tangan Terbuka Ramah)',
    handsNeeded: 1,
    instruction: 'Tunjukkan 1 telapak tangan terbuka di depan kamera.',
  },
};

/**
 * Evaluate current hand landmarks against targetGesture.
 * @param {Array<Array<{x:number,y:number,z:number}>>} hands
 * @param {string} targetGesture
 * @param {number} waveMotion - horizontal motion amplitude (0..1)
 */
export function evaluateHandSign(hands = [], targetGesture = 'perkenalan', waveMotion = 0) {
  const numHands = hands.length;
  if (numHands === 0) {
    return {
      score: 0,
      matched: false,
      hint: 'Arahkan tanganmu ke depan kamera mengikuti penuntun di kiri.',
      checklist: [
        { label: 'Tangan terlihat di kamera', ok: false },
        { label: 'Posisi sesuai penuntun kiri', ok: false },
      ],
    };
  }

  switch (targetGesture) {
    case 'perkenalan': {
      const h = hands[0];
      const open = isHandOpen(h);
      const raised = avgY(h) < 0.65;
      const waving = waveMotion > 0.025;
      const score = (open ? 45 : 15) + (raised ? 35 : 10) + (waving ? 20 : 0);
      const matched = open && raised && (waving || score >= 80);
      return {
        score: Math.min(100, score),
        matched,
        hint: matched
          ? 'Mantap! Lambaian tangan sesuai penuntun!'
          : !open
          ? 'Buka jari-jari tanganmu lebar (telapak terbuka).'
          : !raised
          ? 'Angkat tangan sedikit lebih tinggi.'
          : 'Lambaikan tangan kiri-kanan perlahan!',
        checklist: [
          { label: 'Telapak tangan terbuka', ok: open },
          { label: 'Tangan terangkat jelas', ok: raised },
          { label: 'Gerakan melambai ramah', ok: waving },
        ],
      };
    }

    case 'restoran': {
      const h = hands[0];
      const pinched = isFingersPinched(h) || countExtendedFingers(h) <= 3;
      const nearMouth = avgY(h) < 0.68 && avgX(h) > 0.22 && avgX(h) < 0.78;
      const score = (pinched ? 50 : 20) + (nearMouth ? 50 : 15);
      const matched = pinched && nearMouth;
      return {
        score: Math.min(100, score),
        matched,
        hint: matched
          ? 'Pas! Gerakan makan/minum sesuai penuntun!'
          : !pinched
          ? 'Kuncupkan ujung jari mendekati ibu jari.'
          : 'Arahkan tangan ke area tengah-atas (dekat mulut).',
        checklist: [
          { label: 'Jari menguncup lembut', ok: pinched },
          { label: 'Tangan di dekat area mulut', ok: nearMouth },
        ],
      };
    }

    case 'sekolah': {
      const twoHands = numHands >= 2;
      if (!twoHands) {
        return {
          score: 35,
          matched: false,
          hint: 'Tunjukkan KEDUA telapak tangan terbuka berdampingan seperti buku.',
          checklist: [
            { label: '2 tangan terlihat', ok: false },
            { label: 'Kedua telapak terbuka sejajar', ok: false },
          ],
        };
      }
      const bothOpen = isHandOpen(hands[0]) && isHandOpen(hands[1]);
      const level = Math.abs(avgY(hands[0]) - avgY(hands[1])) < 0.22;
      const sideBySide = Math.abs(avgX(hands[0]) - avgX(hands[1])) > 0.1;
      const score = 30 + (bothOpen ? 35 : 10) + (level ? 20 : 0) + (sideBySide ? 15 : 0);
      const matched = bothOpen && level && sideBySide;
      return {
        score: Math.min(100, score),
        matched,
        hint: matched
          ? 'Hebat! Gerakan membuka buku sesuai penuntun!'
          : !bothOpen
          ? 'Buka lebar kedua telapak tanganmu.'
          : 'Sejajarkan kedua tangan berdampingan seperti buku terbuka.',
        checklist: [
          { label: '2 tangan terlihat', ok: true },
          { label: 'Kedua telapak terbuka', ok: bothOpen },
          { label: 'Posisi sejajar berdampingan', ok: level && sideBySide },
        ],
      };
    }

    case 'rumah': {
      const twoHands = numHands >= 2;
      if (!twoHands) {
        return {
          score: 30,
          matched: false,
          hint: 'Gunakan KEDUA tangan, pertemukan ujung jari membentuk atap rumah (^).',
          checklist: [
            { label: '2 tangan terlihat', ok: false },
            { label: 'Ujung jari bertemu membentuk atap ^', ok: false },
          ],
        };
      }
      const tipDist = dist(hands[0][12], hands[1][12]);
      const wristDist = dist(hands[0][0], hands[1][0]);
      const tipsHigher = hands[0][12].y < hands[0][0].y && hands[1][12].y < hands[1][0].y;
      const roofShape = tipDist < 0.24 && wristDist > tipDist * 0.95;
      const score = 25 + (tipsHigher ? 30 : 5) + (roofShape ? 45 : 10);
      const matched = tipsHigher && roofShape;
      return {
        score: Math.min(100, score),
        matched,
        hint: matched
          ? 'Sempurna! Bentuk atap rumah (^) sesuai penuntun!'
          : !tipsHigher
          ? 'Arahkan ujung jari kedua tangan ke atas.'
          : 'Dekatkan ujung jari kedua tangan hingga bertemu membentuk atap (^).',
        checklist: [
          { label: '2 tangan terlihat', ok: true },
          { label: 'Ujung jari mengarah ke atas', ok: tipsHigher },
          { label: 'Ujung jari bertemu bentuk atap ^', ok: roofShape },
        ],
      };
    }

    case 'hebat': {
      const twoHands = numHands >= 2;
      if (!twoHands) {
        return {
          score: 35,
          matched: false,
          hint: 'Angkat KEDUA tangan terbuka tinggi ke atas untuk tepuk tangan tuli!',
          checklist: [
            { label: '2 tangan terangkat tinggi', ok: false },
            { label: 'Kedua telapak terbuka', ok: false },
          ],
        };
      }
      const bothHigh = avgY(hands[0]) < 0.62 && avgY(hands[1]) < 0.62;
      const bothOpen = isHandOpen(hands[0]) && isHandOpen(hands[1]);
      const score = 30 + (bothHigh ? 35 : 10) + (bothOpen ? 35 : 10);
      const matched = bothHigh && bothOpen;
      return {
        score: Math.min(100, score),
        matched,
        hint: matched
          ? 'Tepuk Tangan Tuli: HEBAT! Sesuai penuntun!'
          : 'Angkat kedua telapak tangan terbuka tinggi-tinggi!',
        checklist: [
          { label: '2 tangan terangkat tinggi', ok: bothHigh },
          { label: 'Kedua telapak terbuka', ok: bothOpen },
        ],
      };
    }

    default: {
      // belanja / coba_lagi: 1 open palm facing forward
      const h = hands[0];
      const open = isHandOpen(h);
      const centered = avgY(h) > 0.15 && avgY(h) < 0.85;
      const score = (open ? 65 : 20) + (centered ? 35 : 10);
      const matched = open && centered;
      return {
        score: Math.min(100, score),
        matched,
        hint: matched
          ? 'Bagus! Telapak tangan terbuka sesuai penuntun!'
          : 'Buka telapak tanganmu dengan jelas di depan kamera.',
        checklist: [
          { label: 'Telapak tangan terbuka', ok: open },
          { label: 'Tangan di area tengah kamera', ok: centered },
        ],
      };
    }
  }
}
