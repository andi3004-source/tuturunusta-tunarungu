import React, { useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, CheckCircle2, Hand, Loader2, RefreshCw } from 'lucide-react';
import { evaluateHandSign, GESTURE_REQUIREMENTS } from '../utils/handSignEvaluator.js';

const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

export default function HandSignDetector({ targetGesture = 'perkenalan', onMatchedChange }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const landmarkerRef = useRef(null);
  const streamRef = useRef(null);
  const rafRef = useRef(null);
  const targetRef = useRef(targetGesture);
  const xHistoryRef = useRef([]);
  const holdStartRef = useRef(null);
  const lastUiUpdateRef = useRef(0);

  const [active, setActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [evalState, setEvalState] = useState({
    score: 0,
    matched: false,
    confirmed: false,
    hint: GESTURE_REQUIREMENTS[targetGesture]?.instruction || 'Ikuti gerakan tangan di penuntun kiri.',
    checklist: [],
  });

  useEffect(() => {
    targetRef.current = targetGesture;
    holdStartRef.current = null;
    setEvalState((prev) => ({
      ...prev,
      score: 0,
      matched: false,
      confirmed: false,
      hint: GESTURE_REQUIREMENTS[targetGesture]?.instruction || 'Ikuti gerakan tangan di penuntun kiri.',
    }));
    if (onMatchedChange) onMatchedChange(false);
  }, [targetGesture]);

  const stopCamera = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setActive(false);
    setLoading(false);
    holdStartRef.current = null;
  };

  useEffect(() => {
    return () => {
      stopCamera();
      if (landmarkerRef.current) {
        try {
          landmarkerRef.current.close();
        } catch {}
        landmarkerRef.current = null;
      }
    };
  }, []);

  const drawLandmarks = (ctx, hands, width, height, isMatched) => {
    ctx.clearRect(0, 0, width, height);
    const lineColor = isMatched ? '#10B981' : '#F97316';
    const dotColor = isMatched ? '#059669' : '#14294D';

    for (const hand of hands) {
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 3;
      for (const [a, b] of HAND_CONNECTIONS) {
        const pa = hand[a];
        const pb = hand[b];
        ctx.beginPath();
        ctx.moveTo((1 - pa.x) * width, pa.y * height);
        ctx.lineTo((1 - pb.x) * width, pb.y * height);
        ctx.stroke();
      }
      for (const pt of hand) {
        ctx.beginPath();
        ctx.arc((1 - pt.x) * width, pt.y * height, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = dotColor;
        ctx.stroke();
      }
    }
  };

  const startCamera = async () => {
    setError('');
    setLoading(true);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Browser tidak mendukung akses kamera.');
      }

      if (!landmarkerRef.current) {
        const vision = await import('@mediapipe/tasks-vision');
        const fileset = await vision.FilesetResolver.forVisionTasks(
          'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
        );
        landmarkerRef.current = await vision.HandLandmarker.createFromOptions(fileset, {
          baseOptions: {
            modelAssetPath:
              'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
            delegate: 'GPU',
          },
          runningMode: 'VIDEO',
          numHands: 2,
          minHandDetectionConfidence: 0.45,
          minHandPresenceConfidence: 0.45,
          minTrackingConfidence: 0.45,
        });
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 480 }, height: { ideal: 360 } },
        audio: false,
      });
      streamRef.current = stream;

      setActive(true);
      setLoading(false);

      // Attach stream after video element renders
      requestAnimationFrame(() => {
        const video = videoRef.current;
        if (!video) return;
        video.srcObject = stream;
        video.play().then(() => {
          const loop = () => {
            if (!videoRef.current || !landmarkerRef.current || !streamRef.current) return;
            const v = videoRef.current;
            const c = canvasRef.current;
            if (v.readyState >= 2 && c) {
              if (c.width !== v.videoWidth || c.height !== v.videoHeight) {
                c.width = v.videoWidth || 480;
                c.height = v.videoHeight || 360;
              }
              const now = performance.now();
              const result = landmarkerRef.current.detectForVideo(v, now);
              const hands = result?.landmarks || [];

              // Track horizontal wave motion of first hand wrist
              if (hands.length > 0) {
                xHistoryRef.current.push(hands[0][0].x);
                if (xHistoryRef.current.length > 18) xHistoryRef.current.shift();
              } else {
                xHistoryRef.current = [];
              }
              const waveMotion =
                xHistoryRef.current.length > 5
                  ? Math.max(...xHistoryRef.current) - Math.min(...xHistoryRef.current)
                  : 0;

              const evaluation = evaluateHandSign(hands, targetRef.current, waveMotion);

              if (evaluation.matched) {
                if (!holdStartRef.current) holdStartRef.current = now;
              } else {
                holdStartRef.current = null;
              }
              const heldMs = holdStartRef.current ? now - holdStartRef.current : 0;
              const isConfirmed = evaluation.matched && heldMs >= 550;

              const ctx = c.getContext('2d');
              if (ctx) drawLandmarks(ctx, hands, c.width, c.height, evaluation.matched || isConfirmed);

              if (now - lastUiUpdateRef.current > 120) {
                lastUiUpdateRef.current = now;
                setEvalState((prev) => {
                  const nextConfirmed = prev.confirmed || isConfirmed;
                  if (nextConfirmed && !prev.confirmed && onMatchedChange) {
                    onMatchedChange(true);
                  }
                  return {
                    ...evaluation,
                    confirmed: nextConfirmed,
                  };
                });
              }
            }
            rafRef.current = requestAnimationFrame(loop);
          };
          rafRef.current = requestAnimationFrame(loop);
        });
      });
    } catch (err) {
      setLoading(false);
      setActive(false);
      setError(
        err?.name === 'NotAllowedError'
          ? 'Izin kamera ditolak. Izinkan akses kamera di browser untuk cek gerakan tangan.'
          : err?.message || 'Gagal menyalakan deteksi tangan.'
      );
    }
  };

  const req = GESTURE_REQUIREMENTS[targetGesture] || GESTURE_REQUIREMENTS.perkenalan;
  const isOk = evalState.confirmed || evalState.matched;

  return (
    <div className="rounded-2xl border-2 border-navy/20 bg-surface p-3 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-navy">
          <Hand className="w-4 h-4 text-orange" />
          Indikator Kamera Isyarat
        </span>
        {active ? (
          <button
            type="button"
            onClick={stopCamera}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-600 text-white text-[11px] font-bold hover:opacity-90"
          >
            <CameraOff className="w-3 h-3" />
            Matikan
          </button>
        ) : (
          <button
            type="button"
            onClick={startCamera}
            disabled={loading}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-navy text-white text-[11px] font-bold hover:opacity-95 disabled:opacity-60"
          >
            {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Camera className="w-3 h-3 text-orange" />}
            {loading ? 'Memuat...' : 'Cek Isyarat'}
          </button>
        )}
      </div>

      {/* Status Match Indicator Banner */}
      <div
        className={`rounded-xl border-2 px-3 py-2 text-xs font-bold flex items-center justify-between gap-2 transition ${
          evalState.confirmed
            ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
            : evalState.matched
            ? 'border-emerald-400 bg-emerald-50/70 text-emerald-800'
            : active
            ? 'border-amber-400 bg-amber-50 text-amber-950'
            : 'border-navy/15 bg-white text-secondary'
        }`}
      >
        <span className="inline-flex items-center gap-1.5">
          {evalState.confirmed ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                evalState.matched
                  ? 'bg-emerald-500 animate-ping'
                  : active
                  ? 'bg-orange animate-pulse'
                  : 'bg-slate-300'
              }`}
            />
          )}
          {evalState.confirmed
            ? 'Isyarat Sesuai Penuntun!'
            : evalState.matched
            ? 'Bagus! Tahan sebentar...'
            : active
            ? 'Ikuti Penuntun di Atas'
            : 'Aktifkan kamera untuk cek tangan'}
        </span>
        {active && <span className="font-extrabold">{evalState.score}%</span>}
      </div>

      {/* Match Progress Bar */}
      {active && (
        <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
          <div
            className={`h-full transition-all duration-150 ${
              isOk ? 'bg-emerald-500' : evalState.score >= 50 ? 'bg-orange' : 'bg-navy/60'
            }`}
            style={{ width: `${evalState.confirmed ? 100 : evalState.score}%` }}
          />
        </div>
      )}

      {/* Live Camera Preview with Hand Skeleton */}
      {active && (
        <div className="relative rounded-xl overflow-hidden border-2 border-navy bg-black aspect-[4/3]">
          <video
            ref={videoRef}
            playsInline
            muted
            className="w-full h-full object-cover scale-x-[-1]"
          />
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
          />
          {evalState.confirmed && (
            <div className="absolute top-2 left-2 right-2 rounded-lg bg-emerald-600/95 text-white text-[11px] font-bold px-2.5 py-1.5 flex items-center justify-between shadow">
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Tangan Sesuai Penuntun!
              </span>
              <button
                type="button"
                onClick={() => {
                  holdStartRef.current = null;
                  setEvalState((p) => ({ ...p, confirmed: false }));
                  if (onMatchedChange) onMatchedChange(false);
                }}
                className="underline inline-flex items-center gap-0.5 text-[10px]"
              >
                <RefreshCw className="w-3 h-3" /> Ulang
              </button>
            </div>
          )}
        </div>
      )}

      {/* Real-time Guidance & Checklist */}
      <p className="text-[11px] text-secondary leading-snug">
        <strong className="text-navy">Target:</strong> {evalState.hint || req.instruction}
      </p>

      {active && evalState.checklist.length > 0 && (
        <ul className="space-y-1">
          {evalState.checklist.map((c, idx) => (
            <li
              key={idx}
              className={`text-[11px] font-semibold flex items-center gap-1.5 ${
                c.ok ? 'text-emerald-700' : 'text-secondary'
              }`}
            >
              <span
                className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] font-bold ${
                  c.ok ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
                }`}
              >
                {c.ok ? '✓' : '·'}
              </span>
              {c.label}
            </li>
          ))}
        </ul>
      )}

      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200 text-red-800 text-[11px] font-semibold px-2.5 py-2">
          {error}
        </div>
      )}
    </div>
  );
}
