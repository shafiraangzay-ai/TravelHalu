import React, { useEffect, useRef, useState } from 'react';
import { Crown, Phone, PhoneOff, Volume2, VolumeX } from 'lucide-react';

interface ConciergeCallModalProps {
  isOpen: boolean;
  clientName: string;
  scriptText: string;
  callerSubtitle: string;
  soundEnabled?: boolean;
  onClose: () => void;
}

export const ConciergeCallModal: React.FC<ConciergeCallModalProps> = ({
  isOpen,
  clientName,
  scriptText,
  callerSubtitle,
  soundEnabled = true,
  onClose,
}) => {
  const [status, setStatus] = useState<'ringing' | 'connected'>('ringing');
  const [seconds, setSeconds] = useState(0);
  const [revealedWords, setRevealedWords] = useState(0);
  const [isMuted, setIsMuted] = useState(!soundEnabled);

  const ringIntervalRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const words = scriptText.split(' ');

  const stopAudio = () => {
    if (ringIntervalRef.current) {
      window.clearInterval(ringIntervalRef.current);
      ringIntervalRef.current = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  };

  useEffect(() => {
    if (isOpen) {
      setIsMuted(!soundEnabled);
    }
  }, [isOpen, soundEnabled]);

  useEffect(() => {
    if (!isOpen) {
      stopAudio();
      setStatus('ringing');
      setSeconds(0);
      setRevealedWords(0);
      return;
    }

    if (status === 'ringing' && !isMuted) {
      const playTone = () => {
        try {
          const AudioContextClass =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          if (!AudioContextClass) return;
          const ctx = new AudioContextClass();
          audioCtxRef.current = ctx;

          const now = ctx.currentTime;
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const gain = ctx.createGain();

          osc1.type = 'sine';
          osc2.type = 'sine';
          osc1.frequency.setValueAtTime(523.25, now);
          osc2.frequency.setValueAtTime(659.25, now);

          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.08, now + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);

          osc1.connect(gain);
          osc2.connect(gain);
          gain.connect(ctx.destination);

          osc1.start(now);
          osc2.start(now);
          osc1.stop(now + 0.9);
          osc2.stop(now + 0.9);
        } catch {
          // Ignore autoplay block
        }
      };

      playTone();
      ringIntervalRef.current = window.setInterval(playTone, 2200);
    }

    return () => {
      if (ringIntervalRef.current) {
        window.clearInterval(ringIntervalRef.current);
        ringIntervalRef.current = null;
      }
    };
  }, [isOpen, status, isMuted]);

  useEffect(() => {
    if (!isOpen || status !== 'connected') return;

    const timer = window.setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    const wordTimer = window.setInterval(() => {
      setRevealedWords((prev) => (prev < words.length ? prev + 1 : prev));
    }, 240);

    return () => {
      window.clearInterval(timer);
      window.clearInterval(wordTimer);
    };
  }, [isOpen, status, words.length]);

  const handleAcceptCall = () => {
    stopAudio();
    setStatus('connected');
    setSeconds(1);
    setRevealedWords(1);

    if (!isMuted && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(scriptText);
        utter.lang = 'id-ID';
        utter.rate = 0.98;
        utter.pitch = 1.04;
        const voices = window.speechSynthesis.getVoices();
        const idVoice = voices.find((v) => v.lang.toLowerCase().includes('id'));
        if (idVoice) utter.voice = idVoice;
        window.speechSynthesis.speak(utter);
      } catch {
        // Silent fallback
      }
    }
  };

  const handleDeclineOrEnd = () => {
    stopAudio();
    onClose();
  };

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60)
      .toString()
      .padStart(2, '0');
    const rem = (sec % 60).toString().padStart(2, '0');
    return `${mins}:${rem}`;
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/95 text-white flex flex-col justify-between p-6 sm:p-10 backdrop-blur-lg"
      role="dialog"
      aria-modal="true"
      aria-label="Simulasi Panggilan Agen TravelHalu"
    >
      <div className="flex items-center justify-between max-w-lg w-full mx-auto">
        <div className="text-xs font-semibold text-slate-400">
          {status === 'ringing' ? 'Panggilan Masuk Agen TravelHalu...' : 'Panggilan Terhubung'}
        </div>
        <button
          type="button"
          onClick={() => {
            const nextMuted = !isMuted;
            setIsMuted(nextMuted);
            if (nextMuted && 'speechSynthesis' in window) {
              window.speechSynthesis.cancel();
            }
          }}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          aria-label={isMuted ? 'Nyalakan suara' : 'Bisukan suara'}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      <div className="max-w-lg w-full mx-auto flex flex-col items-center text-center space-y-6 my-auto">
        <div className="relative">
          {status === 'ringing' && (
            <span className="absolute inset-0 rounded-full bg-amber-400/25 animate-ping" />
          )}
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-2xl border-4 border-white/20">
            <Crown className="w-12 h-12 text-slate-950" />
          </div>
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            VIP Travel Concierge
          </h2>
          <p className="text-sm text-amber-300 font-semibold mt-1">
            Untuk {clientName} · {callerSubtitle}
          </p>
          {status === 'connected' ? (
            <div className="mt-2 font-mono-tabular text-lg font-bold text-emerald-400">
              {formatTimer(seconds)}
            </div>
          ) : (
            <div className="mt-2 text-xs text-slate-400">
              Konfirmasi Kesiapan Layanan & Penjemputan TravelHalu
            </div>
          )}
        </div>

        {status === 'connected' && (
          <>
            <div className="flex items-center justify-center gap-1.5 h-12" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
                <div
                  key={i}
                  className="w-1.5 h-10 rounded-full bg-amber-400 animate-voice-bar"
                  style={{ animationDelay: `${(i % 5) * 110}ms` }}
                />
              ))}
            </div>

            <div className="w-full rounded-2xl bg-white/10 border border-white/15 p-5 text-left">
              <div className="text-[11px] font-bold text-amber-300 mb-1.5">
                DIALOG AGEN TRAVELHALU
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-white font-medium">
                {words.slice(0, revealedWords).join(' ')}
                {revealedWords < words.length && (
                  <span className="inline-block w-1.5 h-4 bg-amber-300 ml-1 align-middle animate-pulse" />
                )}
              </p>
            </div>
          </>
        )}
      </div>

      <div className="max-w-sm w-full mx-auto pb-4">
        {status === 'ringing' ? (
          <div className="flex items-center justify-around gap-6">
            <div className="flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={handleDeclineOrEnd}
                className="w-16 h-16 rounded-full bg-rose-600 hover:bg-rose-500 flex items-center justify-center shadow-lg transition-transform active:scale-95 cursor-pointer"
                aria-label="Tolak panggilan"
              >
                <PhoneOff className="w-7 h-7 text-white" />
              </button>
              <span className="text-xs font-bold text-slate-300">Tolak</span>
            </div>

            <div className="flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={handleAcceptCall}
                className="w-16 h-16 rounded-full bg-emerald-500 hover:bg-emerald-400 flex items-center justify-center shadow-lg transition-transform active:scale-95 cursor-pointer"
                aria-label="Terima panggilan"
              >
                <Phone className="w-7 h-7 text-white" />
              </button>
              <span className="text-xs font-bold text-slate-300">Terima</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={handleDeclineOrEnd}
              className="px-8 min-h-[54px] rounded-full bg-rose-600 hover:bg-rose-500 flex items-center justify-center gap-2.5 font-extrabold text-sm shadow-lg transition-transform active:scale-95 cursor-pointer"
            >
              <PhoneOff className="w-5 h-5" />
              <span>Tutup Panggilan</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
