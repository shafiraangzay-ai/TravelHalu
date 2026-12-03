import React, { useMemo, useState } from 'react';
import {
  Anchor,
  Armchair,
  CheckCircle2,
  Lock,
  Plane,
  Sparkles,
  TrainFront,
  Wand2,
  X,
} from 'lucide-react';
import {
  formatSeatSummary,
  getSeatLayoutForMode,
  parseSeatIds,
} from '../data/travelData';
import { SeatMapMode } from '../types';

interface SeatMapModalProps {
  isOpen: boolean;
  initialMode?: SeatMapMode;
  initialSeat?: string;
  passengerCount?: number;
  confirmButtonLabel?: string;
  onConfirmSeat: (seatCode: string, mode: SeatMapMode) => void;
  onClose: () => void;
}

function normalizeInitialSeats(
  mode: SeatMapMode,
  passengerCount: number,
  initialSeat?: string
): string[] {
  const count = Math.max(1, Math.min(500, Math.floor(passengerCount || 1)));
  const layout = getSeatLayoutForMode(mode, count);
  const availableIds = layout.seats.filter((s) => !s.occupied).map((s) => s.id);
  const parsed = parseSeatIds(initialSeat).filter((id) => availableIds.includes(id));

  if (count === 1) {
    return [parsed[0] ?? availableIds[0] ?? '1A'];
  }

  const picked = parsed.slice(0, count);
  if (picked.length > 0) return picked;
  return availableIds.slice(0, count);
}

export const SeatMapModal: React.FC<SeatMapModalProps> = ({
  isOpen,
  initialMode = 'pesawat',
  initialSeat = '1A',
  passengerCount = 1,
  confirmButtonLabel,
  onConfirmSeat,
  onClose,
}) => {
  const safePassengerCount = Math.max(1, Math.min(500, Math.floor(passengerCount || 1)));
  const [mode, setMode] = useState<SeatMapMode>(initialMode);
  const [selectedSeats, setSelectedSeats] = useState<string[]>(() =>
    normalizeInitialSeats(initialMode, safePassengerCount, initialSeat)
  );

  const layout = useMemo(
    () => getSeatLayoutForMode(mode, safePassengerCount),
    [mode, safePassengerCount]
  );

  const availableIds = useMemo(
    () => layout.seats.filter((s) => !s.occupied).map((s) => s.id),
    [layout.seats]
  );

  const rows = useMemo(() => {
    const uniqueRows = Array.from(new Set(layout.seats.map((s) => s.row)));
    return uniqueRows.map((rowNum) => ({
      rowNum,
      left: layout.seats.filter((s) => s.row === rowNum && (s.col === 'A' || s.col === 'B')),
      right: layout.seats.filter((s) => s.row === rowNum && (s.col === 'C' || s.col === 'D')),
    }));
  }, [layout.seats]);

  if (!isOpen) return null;

  const handleToggleSeat = (seatId: string) => {
    if (safePassengerCount === 1) {
      setSelectedSeats([seatId]);
      return;
    }

    setSelectedSeats((prev) => {
      if (prev.includes(seatId)) {
        // Keep at least 1 seat or allow unpicking down to 1 so user can replace cleanly
        if (prev.length === 1) return prev;
        return prev.filter((id) => id !== seatId);
      }
      if (prev.length < safePassengerCount) {
        return [...prev, seatId];
      }
      // Replace oldest chosen seat when already at quota
      return [...prev.slice(1), seatId];
    });
  };

  const handleAutoFill = () => {
    const next = [...selectedSeats];
    for (const id of availableIds) {
      if (next.length >= safePassengerCount) break;
      if (!next.includes(id)) next.push(id);
    }
    setSelectedSeats(next.slice(0, safePassengerCount));
  };

  const handleConfirm = () => {
    let finalList = [...selectedSeats];
    if (finalList.length < safePassengerCount) {
      for (const id of availableIds) {
        if (finalList.length >= safePassengerCount) break;
        if (!finalList.includes(id)) finalList.push(id);
      }
    }
    finalList = finalList.slice(0, safePassengerCount);

    // Sort naturally by seat row then col so ticket reads cleanly e.g. 1A, 1B, 2A
    const orderMap = new Map(layout.seats.map((s, idx) => [s.id, idx]));
    finalList.sort((a, b) => (orderMap.get(a) ?? 0) - (orderMap.get(b) ?? 0));

    const formatted = formatSeatSummary(finalList, layout.seats);
    onConfirmSeat(formatted, mode);
  };

  const activeSingleSeatDetail =
    selectedSeats.length === 1
      ? layout.seats.find((s) => s.id === selectedSeats[0])
      : null;

  const orderedSelected = [...selectedSeats].sort((a, b) => {
    const idxA = layout.seats.findIndex((s) => s.id === a);
    const idxB = layout.seats.findIndex((s) => s.id === b);
    return idxA - idxB;
  });

  const displaySeatsText =
    orderedSelected.length <= 16
      ? orderedSelected.join(', ')
      : `${orderedSelected.slice(0, 12).join(', ')} (+${orderedSelected.length - 12} lainnya)`;

  const remainingNeeded = Math.max(0, safePassengerCount - selectedSeats.length);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Peta Pilih Kursi Interaktif TravelHalu"
    >
      <div className="bg-white w-full h-[94dvh] sm:h-auto sm:max-h-[88vh] sm:max-w-2xl rounded-t-3xl sm:rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="th-header-gradient text-white px-4 sm:px-6 pt-4 pb-4 shrink-0 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <Armchair className="w-5 h-5 text-amber-300 shrink-0" />
              <div className="min-w-0">
                <h2 className="text-base sm:text-lg font-extrabold truncate">
                  {safePassengerCount > 1
                    ? `Pilih ${safePassengerCount} Kursi Penumpang`
                    : 'Pesan Seat Interaktif (Denah Kabin)'}
                </h2>
                <p className="text-xs text-white/85 truncate">
                  {safePassengerCount > 1
                    ? `Ketuk hingga ${safePassengerCount} kursi di denah kabin (${selectedSeats.length}/${safePassengerCount} terpilih)`
                    : 'Pilih kursi favorit dekat jendela atau baris depan VVIP sesuka hati'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer"
              aria-label="Tutup peta kursi"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Transport Mode Tabs */}
          <div className="flex items-center gap-1.5 bg-black/15 p-1 rounded-xl overflow-x-auto no-scrollbar">
            {[
              { id: 'pesawat' as SeatMapMode, label: 'Pesawat Suite', icon: Plane },
              { id: 'kereta' as SeatMapMode, label: 'Kereta Panoramic', icon: TrainFront },
              { id: 'jet' as SeatMapMode, label: 'Private Jet G700', icon: Sparkles },
              { id: 'yacht' as SeatMapMode, label: 'Superyacht VIP', icon: Anchor },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setMode(tab.id);
                    const nextLayout = getSeatLayoutForMode(tab.id, safePassengerCount);
                    const freeIds = nextLayout.seats
                      .filter((s) => !s.occupied)
                      .map((s) => s.id);
                    setSelectedSeats(freeIds.slice(0, safePassengerCount));
                  }}
                  className={`flex-1 py-2 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                    active ? 'bg-white text-slate-900 shadow-sm' : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Cabin Map */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-slate-50/60">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-sm font-extrabold text-slate-900">{layout.title}</div>
              <div className="text-xs text-slate-500">{layout.subtitle}</div>
            </div>
            {safePassengerCount > 1 && (
              <div className="flex items-center gap-2">
                {remainingNeeded > 0 && (
                  <button
                    type="button"
                    onClick={handleAutoFill}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--th-primary-soft)] text-[var(--th-primary)] text-xs font-extrabold hover:opacity-90 cursor-pointer"
                  >
                    <Wand2 className="w-3.5 h-3.5" />
                    <span>Pilih Otomatis ({safePassengerCount} Kursi)</span>
                  </button>
                )}
                {selectedSeats.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setSelectedSeats([orderedSelected[0]])}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Ulangi
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Status Legend */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md border border-slate-300 bg-white inline-block" />
                <span>Tersedia</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-[var(--th-primary)] inline-flex items-center justify-center text-white">
                  <CheckCircle2 className="w-3 h-3" />
                </span>
                <span>Dipilih Anda</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-slate-200 text-slate-500 inline-flex items-center justify-center">
                  <Lock className="w-3 h-3" />
                </span>
                <span>Sudah Terisi</span>
              </div>
            </div>
            {safePassengerCount > 1 && (
              <span className="font-mono-tabular font-extrabold text-[var(--th-primary)]">
                {selectedSeats.length}/{safePassengerCount} Kursi
              </span>
            )}
          </div>

          {/* Cabin Hull Grid */}
          <div className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-6 shadow-sm max-w-md mx-auto space-y-4">
            <div className="text-center pb-3 border-b border-dashed border-slate-200">
              <div className="text-[11px] font-extrabold text-slate-500 tracking-wide">
                {layout.cabinLabel}
              </div>
            </div>

            <div className="grid grid-cols-5 gap-2 text-center text-[11px] font-bold text-slate-400">
              <span>Jendela (A)</span>
              <span>Lorong (B)</span>
              <span>Lorong</span>
              <span>Lorong (C)</span>
              <span>Jendela (D)</span>
            </div>

            <div className="space-y-2.5">
              {rows.map((r) => (
                <div key={r.rowNum} className="grid grid-cols-5 gap-2 items-center">
                  {r.left.map((seat) => {
                    const isSelected = selectedSeats.includes(seat.id);
                    return (
                      <button
                        key={seat.id}
                        type="button"
                        disabled={seat.occupied}
                        onClick={() => handleToggleSeat(seat.id)}
                        className={`min-h-[46px] rounded-xl font-mono-tabular text-xs font-extrabold flex flex-col items-center justify-center border transition-all ${
                          seat.occupied
                            ? 'bg-slate-200 border-slate-200 text-slate-400 cursor-not-allowed'
                            : isSelected
                              ? 'bg-[var(--th-primary)] border-[var(--th-primary)] text-white shadow-md scale-[1.03] cursor-pointer'
                              : 'bg-white border-slate-300 text-slate-800 hover:border-[var(--th-primary)] hover:bg-[var(--th-primary-soft)]/50 cursor-pointer'
                        }`}
                        aria-label={`Kursi ${seat.id} ${seat.occupied ? 'sudah terisi' : seat.positionLabel}`}
                      >
                        {seat.occupied ? (
                          <Lock className="w-3.5 h-3.5" />
                        ) : (
                          <span>{seat.id}</span>
                        )}
                      </button>
                    );
                  })}

                  <div className="text-center text-xs font-mono-tabular font-bold text-slate-400">
                    {r.rowNum}
                  </div>

                  {r.right.map((seat) => {
                    const isSelected = selectedSeats.includes(seat.id);
                    return (
                      <button
                        key={seat.id}
                        type="button"
                        disabled={seat.occupied}
                        onClick={() => handleToggleSeat(seat.id)}
                        className={`min-h-[46px] rounded-xl font-mono-tabular text-xs font-extrabold flex flex-col items-center justify-center border transition-all ${
                          seat.occupied
                            ? 'bg-slate-200 border-slate-200 text-slate-400 cursor-not-allowed'
                            : isSelected
                              ? 'bg-[var(--th-primary)] border-[var(--th-primary)] text-white shadow-md scale-[1.03] cursor-pointer'
                              : 'bg-white border-slate-300 text-slate-800 hover:border-[var(--th-primary)] hover:bg-[var(--th-primary-soft)]/50 cursor-pointer'
                        }`}
                        aria-label={`Kursi ${seat.id} ${seat.occupied ? 'sudah terisi' : seat.positionLabel}`}
                      >
                        {seat.occupied ? (
                          <Lock className="w-3.5 h-3.5" />
                        ) : (
                          <span>{seat.id}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Selected Seat Detail Box */}
          <div className="bg-[var(--th-primary-soft)]/70 border border-[var(--th-primary)]/30 rounded-2xl p-4 space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-extrabold text-slate-900">
                {safePassengerCount > 1
                  ? `Kursi Dipilih (${orderedSelected.length}/${safePassengerCount}): `
                  : 'Kursi Dipilih: '}
                <span className="font-mono-tabular text-[var(--th-primary)]">
                  {displaySeatsText}
                </span>
                {activeSingleSeatDetail ? ` · ${activeSingleSeatDetail.positionLabel}` : ''}
              </div>
              <span className="text-xs font-extrabold text-emerald-700">Gratis Pilih Kursi</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              {activeSingleSeatDetail
                ? activeSingleSeatDetail.cabinNote
                : remainingNeeded > 0
                  ? `Ketuk ${remainingNeeded} kursi lagi atau klik Konfirmasi untuk otomatis melengkapi sisa kursi yang tersedia.`
                  : `Semua ${safePassengerCount} kursi penumpang sudah terpilih rapi di kabin.`}
            </p>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="p-4 sm:px-6 border-t border-slate-200 bg-white shrink-0 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[46px] px-5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="flex-1 min-h-[46px] px-5 rounded-xl th-btn-cta text-xs sm:text-sm font-extrabold cursor-pointer"
          >
            {confirmButtonLabel
              ? `${confirmButtonLabel} (${safePassengerCount > 1 ? `${safePassengerCount} Kursi` : orderedSelected[0]})`
              : safePassengerCount > 1
                ? remainingNeeded > 0
                  ? `Lengkapi & Kunci ${safePassengerCount} Kursi`
                  : `Kunci ${safePassengerCount} Kursi & Cari Tiket`
                : `Kunci Kursi ${orderedSelected[0]} & Cari Tiket`}
          </button>
        </div>
      </div>
    </div>
  );
};
