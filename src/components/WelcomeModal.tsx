import React from 'react';
import { Plane, Sparkles } from 'lucide-react';

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        <div className="th-header-gradient px-6 py-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
              <Plane className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 id="welcome-title" className="text-xl font-extrabold tracking-tight">
                TravelHalu
              </h2>
              <p className="text-xs text-white/85">Wujudkan Liburan Sultan Tanpa Batas Saldo</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-sm leading-relaxed text-slate-700">
            Selamat Datang di TravelHalu! Ini adalah situs simulasi hiburan belaka. Semua destinasi mewah, saldo triliunan, dan tiket di sini fiktif tanpa transaksi uang sungguhan.
          </p>

          <div className="flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600">
            <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-[var(--th-primary)]" />
            <span>
              Nikmati saldo virtual Rp 999 Triliun, cetak E-Ticket PNG resmi parodi, dan angkat telepon dari VIP Concierge Anda.
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[46px] rounded-xl th-btn-cta font-bold text-sm shadow-sm transition-transform active:scale-[0.98] cursor-pointer"
          >
            Mulai Halu Sekarang
          </button>
        </div>
      </div>
    </div>
  );
};
