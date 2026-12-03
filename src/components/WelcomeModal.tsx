import React from 'react';
import { AlertCircle, Plane, Sparkles } from 'lucide-react';

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        <div className="th-header-gradient px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <Plane className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 id="welcome-title" className="text-xl font-extrabold tracking-tight">
                TravelHalu
              </h2>
              <p className="text-xs text-white/90">Peringatan Awal · Khusus Hiburan & Seru-Seruan</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="text-sm font-extrabold text-amber-950">
                Peringatan: Hanya Untuk Seru-Seruan Saja!
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-amber-900">
                Website ini dibuat murni untuk hiburan dan simulasi parodi. Semua tiket, hotel, maskapai parodi, kontrak jasa, dan saldo triliunan di sini fiktif — <strong>tidak ada pemesanan atau transaksi uang sungguhan</strong>.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600">
            <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-[var(--th-primary)]" />
            <span>
              Bebas berkhayal liburan ala sultan, unduh e-ticket PNG, isi saldo virtual lewat Bank-Bankan, dan nikmati panggilan VIP Concierge.
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[46px] rounded-xl th-btn-cta font-extrabold text-sm shadow-sm transition-transform active:scale-[0.98] cursor-pointer"
          >
            Oke, Paham & Mulai Seru-Seruan!
          </button>
        </div>
      </div>
    </div>
  );
};
