import React, { useEffect, useMemo, useState } from 'react';
import { Building2, QrCode, ShieldCheck, Smartphone, X } from 'lucide-react';
import { PaymentMethodOption } from '../types';
import { formatMiliarToRupiah } from '../utils/formatters';

interface PaymentSimulationModalProps {
  isOpen: boolean;
  method: PaymentMethodOption;
  totalPriceMiliar: number;
  clientName: string;
  onCancel: () => void;
  onConfirmPaid: () => void;
}

export const PaymentSimulationModal: React.FC<PaymentSimulationModalProps> = ({
  isOpen,
  method,
  totalPriceMiliar,
  clientName,
  onCancel,
  onConfirmPaid,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(899);

  useEffect(() => {
    if (!isOpen) {
      setSecondsLeft(899);
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isOpen]);

  // Deterministic 15x15 QR pattern for QRIS simulation
  const qrMatrix = useMemo(() => {
    const size = 15;
    const grid: boolean[][] = [];
    let seed = totalPriceMiliar + method.id.length * 97;
    for (let r = 0; r < size; r++) {
      const row: boolean[] = [];
      for (let c = 0; c < size; c++) {
        // Finder patterns in 3 corners
        const inTopLeft = r < 4 && c < 4;
        const inTopRight = r < 4 && c >= size - 4;
        const inBottomLeft = r >= size - 4 && c < 4;
        if (inTopLeft || inTopRight || inBottomLeft) {
          const lr = r < 4 ? r : r - (size - 4);
          const lc = c < 4 ? c : c - (size - 4);
          const border = lr === 0 || lr === 3 || lc === 0 || lc === 3;
          const center = (lr === 1 || lr === 2) && (lc === 1 || lc === 2);
          row.push(border || center);
        } else {
          seed = (seed * 1103515245 + 12345) & 0x7fffffff;
          row.push(seed % 2 === 0);
        }
      }
      grid.push(row);
    }
    return grid;
  }, [totalPriceMiliar, method.id]);

  if (!isOpen) return null;

  const mins = Math.floor(secondsLeft / 60)
    .toString()
    .padStart(2, '0');
  const secs = (secondsLeft % 60).toString().padStart(2, '0');

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Simulasi Pembayaran ${method.name}`}
    >
      <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full shadow-2xl overflow-hidden">
        {/* Header */}
        <div
          className="px-5 py-4 text-white flex items-center justify-between"
          style={{ backgroundColor: method.badgeColor }}
        >
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-white/80">
              Konfirmasi Pembayaran Simulasi
            </div>
            <h3 className="text-base font-extrabold">{method.name}</h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="w-9 h-9 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
            aria-label="Tutup modal pembayaran"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* Amount & Countdown */}
          <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 border border-slate-200 p-3.5">
            <div>
              <div className="text-[11px] text-slate-500 font-semibold">Total Tagihan</div>
              <div className="text-base font-extrabold font-mono-tabular text-slate-900">
                {formatMiliarToRupiah(totalPriceMiliar)}
              </div>
            </div>
            <div className="text-right">
              <div className="text-[11px] text-slate-500 font-semibold">Batas Waktu</div>
              <div className="text-sm font-extrabold font-mono-tabular text-rose-600">
                00:{mins}:{secs}
              </div>
            </div>
          </div>

          {/* QRIS View */}
          {method.group === 'qris' && (
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
                <QrCode className="w-4 h-4 text-rose-600" />
                <span>KRIS-PAY NASIONAL (PARODI)</span>
              </div>
              <div className="p-4 rounded-2xl border-2 border-slate-900 bg-white shadow-sm">
                <svg
                  viewBox="0 0 150 150"
                  className="w-44 h-44"
                  role="img"
                  aria-label="Kode QRIS Simulasi KRIS-Pay"
                >
                  <rect width="150" height="150" fill="#ffffff" />
                  {qrMatrix.map((row, r) =>
                    row.map((filled, c) =>
                      filled ? (
                        <rect
                          key={`${r}-${c}`}
                          x={c * 10}
                          y={r * 10}
                          width="9.5"
                          height="9.5"
                          fill="#0f172a"
                        />
                      ) : null
                    )
                  )}
                </svg>
              </div>
              <div className="text-xs text-slate-600">
                <div className="font-bold text-slate-900">PT. TravelHalu Indonesia Jaya</div>
                <div className="text-[11px] text-slate-500">
                  QRIS Parodi · Khusus Untuk Seru-Seruan
                </div>
              </div>
            </div>
          )}

          {/* Bank Parody View (No VA / Account Numbers) */}
          {method.group === 'bank' && (
            <div className="space-y-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-xl text-white flex items-center justify-center shrink-0"
                  style={{ backgroundColor: method.badgeColor }}
                >
                  <Building2 className="w-5 h-5" />
                </div>
                <div className="text-xs">
                  <div className="font-extrabold text-slate-900">
                    Transfer Simulasi {method.shortName}
                  </div>
                  <div className="text-slate-600 mt-0.5">
                    Atas nama: {clientName} · Tanpa nomor VA/rekening
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600 space-y-1">
                <div className="font-bold text-slate-800">Mode Seru-Seruan:</div>
                <p>
                  Tidak ada nomor Virtual Account atau rekening bank di sini karena semua transaksi murni hiburan khayalan. Klik tombol konfirmasi di bawah untuk langsung menerbitkan dokumen.
                </p>
              </div>
            </div>
          )}

          {/* E-Wallet View (No Account Numbers) */}
          {method.group === 'ewallet' && (
            <div className="space-y-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-xl text-white flex items-center justify-center shrink-0"
                  style={{ backgroundColor: method.badgeColor }}
                >
                  <Smartphone className="w-5 h-5" />
                </div>
                <div className="text-xs">
                  <div className="font-extrabold text-slate-900">
                    Dompet Parodi {method.shortName}
                  </div>
                  <div className="text-slate-600 mt-0.5">
                    Pemilik: {clientName} · Mode Hiburan Tanpa Akun Asli
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tekan tombol konfirmasi di bawah untuk menyelesaikan pembayaran seru-seruan melalui {method.shortName}.
              </p>
            </div>
          )}

          <div className="flex items-center gap-2 text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2.5">
            <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Simulasi Pembayaran Virtual — Rp 0 (Hanya Hiburan)</span>
          </div>

          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 min-h-[46px] rounded-xl border border-slate-300 text-xs font-bold text-slate-700 cursor-pointer"
            >
              Ganti Metode
            </button>
            <button
              type="button"
              onClick={onConfirmPaid}
              className="flex-1 min-h-[46px] rounded-xl th-btn-cta text-xs sm:text-sm font-extrabold cursor-pointer"
            >
              {method.group === 'qris'
                ? 'Simulasi Sudah Scan & Bayar'
                : method.group === 'bank'
                  ? 'Konfirmasi Sudah Transfer'
                  : `Konfirmasi Bayar di ${method.shortName}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
