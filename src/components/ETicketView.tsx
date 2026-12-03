import React, { useMemo, useState } from 'react';
import {
  Anchor,
  ArrowLeft,
  Building2,
  CheckCircle2,
  Compass,
  Download,
  MessageCircle,
  PhoneCall,
  Plane,
  Sparkles,
  TrainFront,
} from 'lucide-react';
import { LOCKED_CUSTOMER_ADDRESS } from '../data/travelData';
import { BookingTicket } from '../types';
import { downloadTicketAsPng } from '../utils/exportTicketPng';
import { formatDateId, formatMiliarToRupiah } from '../utils/formatters';

interface ETicketViewProps {
  ticket: BookingTicket;
  primaryHex: string;
  onBackToOrders: () => void;
  onTriggerConciergeCall: () => void;
  onOpenAgentChat: () => void;
}

export const ETicketView: React.FC<ETicketViewProps> = ({
  ticket,
  primaryHex,
  onBackToOrders,
  onTriggerConciergeCall,
  onOpenAgentChat,
}) => {
  const [downloaded, setDownloaded] = useState(false);

  const barcodeBars = useMemo(() => {
    let seed = 0;
    for (let i = 0; i < ticket.bookingCode.length; i++) {
      seed += ticket.bookingCode.charCodeAt(i) * (i + 11);
    }
    const bars: { width: number; gap: number }[] = [];
    for (let i = 0; i < 42; i++) {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      bars.push({
        width: 2 + (seed % 4),
        gap: 2 + ((seed >> 3) % 3),
      });
    }
    return bars;
  }, [ticket.bookingCode]);

  const handleSavePng = () => {
    downloadTicketAsPng(ticket, primaryHex);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="pb-24 lg:pb-14">
      <div className="th-header-gradient text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToOrders}
              className="w-10 h-10 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
              aria-label="Kembali ke Pesanan"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold">E-Ticket Resmi TravelHalu</h1>
              <p className="text-xs text-white/80">
                Kode Booking: <span className="font-mono-tabular font-bold">{ticket.bookingCode}</span>{' '}
                · {ticket.flightNumber || 'LHAU-888'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onTriggerConciergeCall}
            className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer"
          >
            <PhoneCall className="w-3.5 h-3.5 text-amber-300" />
            <span className="hidden sm:inline">Telepon Agen</span>
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 mt-6 space-y-5">
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-extrabold text-emerald-950">
                Pemesanan Berhasil Diterbitkan!
              </div>
              <div className="text-xs text-emerald-800 mt-0.5 leading-relaxed">
                {ticket.agentNote}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenAgentChat}
            className="text-xs font-bold text-emerald-800 hover:underline flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Chat Agen</span>
          </button>
        </div>

        <article className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden">
          <div className="bg-slate-950 text-white px-6 py-5 flex flex-wrap items-center justify-between gap-4 border-b-4 border-amber-400">
            <div>
              <div className="text-xs font-bold tracking-widest text-amber-300">
                TRAVELHALU BOARDING PASS · {ticket.flightNumber || 'LHAU-888'}
              </div>
              <div className="text-xl font-extrabold mt-0.5">{ticket.providerName}</div>
            </div>
            <div className="text-left sm:text-right">
              <div className="text-[11px] text-slate-400 font-semibold">KODE BOOKING</div>
              <div className="text-2xl font-extrabold font-mono-tabular text-amber-300">
                {ticket.bookingCode}
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-3 sm:gap-4">
              <div className="min-w-0 max-w-[38%]">
                <div className="text-[11px] font-bold text-slate-400 leading-snug">
                  {ticket.originTerminal || 'KEBERANGKATAN'}
                </div>
                <div className="text-2xl sm:text-4xl font-extrabold font-mono-tabular text-slate-900 mt-0.5">
                  {ticket.originCode}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-0.5 leading-snug">
                  {ticket.originName}
                </div>
              </div>

              <div className="flex-1 min-w-[78px] flex flex-col items-center px-1 sm:px-2 pt-3">
                <span className="text-[11px] font-semibold text-slate-500 mb-1 text-center">
                  {ticket.duration}
                </span>
                <div className="w-full flex items-center gap-1.5 sm:gap-2">
                  <div className="h-px flex-1 border-t-2 border-dashed border-slate-300" />
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full th-btn-primary flex items-center justify-center shrink-0">
                    {ticket.category === 'kereta' ? (
                      <TrainFront className="w-4 h-4" />
                    ) : ticket.category === 'yacht' ? (
                      <Anchor className="w-4 h-4" />
                    ) : ticket.category === 'hotel' ? (
                      <Building2 className="w-4 h-4" />
                    ) : ticket.category === 'xperience' ? (
                      <Compass className="w-4 h-4" />
                    ) : (
                      <Plane className="w-4 h-4" />
                    )}
                  </div>
                  <div className="h-px flex-1 border-t-2 border-dashed border-slate-300" />
                </div>
                <span className="text-[11px] font-bold text-[var(--th-primary)] mt-1 text-center whitespace-nowrap">
                  {ticket.departTime} – {ticket.arriveTime}
                </span>
              </div>

              <div className="text-right min-w-0 max-w-[38%]">
                <div className="text-[11px] font-bold text-slate-400 leading-snug">
                  {ticket.destinationTerminal || 'TUJUAN'}
                </div>
                <div className="text-2xl sm:text-4xl font-extrabold font-mono-tabular text-slate-900 mt-0.5">
                  {ticket.destinationCode}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-0.5 leading-snug">
                  {ticket.destinationName}
                </div>
              </div>
            </div>

            <div className="relative py-2">
              <div className="border-t-2 border-dashed border-slate-200" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
              <div>
                <div className="text-[11px] font-bold text-slate-400">NAMA PENUMPANG</div>
                <div className="text-sm font-extrabold text-slate-900 mt-0.5">
                  {ticket.passengerName}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-slate-400">TANGGAL</div>
                <div className="text-sm font-extrabold text-slate-900 mt-0.5">
                  {formatDateId(ticket.travelDate)}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-slate-400">JUMLAH TAMU</div>
                <div className="text-sm font-extrabold text-slate-900 mt-0.5">
                  {ticket.passengers} Orang
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-slate-400">ARMADA & KELAS</div>
                <div className="text-sm font-bold text-slate-800 mt-0.5">
                  {ticket.aircraftType || ticket.cabinClass}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-slate-400">KURSI / UNIT</div>
                <div className="text-sm font-bold font-mono-tabular text-slate-800 mt-0.5">
                  {ticket.seat}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-slate-400">GATE / APRON / PERON</div>
                <div className="text-sm font-bold font-mono-tabular text-slate-800 mt-0.5">
                  {ticket.gate}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-slate-400">EMAIL TERDAFTAR</div>
                <div className="text-xs font-bold text-slate-800 mt-0.5 break-all">
                  {ticket.email}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-slate-400">NO. TELEPON</div>
                <div className="text-xs font-bold font-mono-tabular text-slate-800 mt-0.5">
                  {ticket.phone}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-slate-400">ALAMAT TERDAFTAR</div>
                <div className="text-xs font-bold text-slate-800 mt-0.5">
                  {ticket.address || LOCKED_CUSTOMER_ADDRESS}
                </div>
              </div>
            </div>

            {ticket.customDetails && ticket.customDetails.length > 0 && (
              <div className="rounded-2xl bg-[var(--th-primary-soft)]/45 border border-[var(--th-primary)]/20 p-4 space-y-2.5">
                <div className="text-xs font-extrabold text-[var(--th-primary)]">
                  RINCIAN PEMESANAN KHUSUS KATEGORI
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {ticket.customDetails.map((det) => (
                    <div key={det.label}>
                      <div className="text-[11px] font-semibold text-slate-500">{det.label}</div>
                      <div className="font-bold text-slate-900 mt-0.5">{det.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-700">
                <Sparkles className="w-3.5 h-3.5 text-[var(--th-cta)]" />
                <span>FASILITAS & SEWA TAMBAHAN</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {ticket.addons.length > 0
                  ? ticket.addons.join(' · ')
                  : 'Layanan VVIP Standar TravelHalu + Jemputan Helikopter Imajinasi'}
              </p>
              <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-slate-500">Total Pembayaran ({ticket.paymentMethod})</span>
                <span className="font-mono-tabular font-extrabold text-[var(--th-primary)] text-sm">
                  {formatMiliarToRupiah(ticket.totalPriceMiliar)}
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-col items-center">
              <div
                className="flex items-stretch justify-center h-16 max-w-full overflow-hidden px-4"
                aria-label={`Barcode ${ticket.bookingCode}`}
              >
                {barcodeBars.map((b, i) => (
                  <div
                    key={i}
                    className="bg-slate-900 h-full shrink-0"
                    style={{ width: `${b.width}px`, marginRight: `${b.gap}px` }}
                  />
                ))}
              </div>
              <div className="mt-2 font-mono-tabular text-xs font-bold text-slate-500 tracking-widest">
                {ticket.bookingCode} · {ticket.flightNumber || 'LHAU'} · TRAVELHALU
              </div>
            </div>
          </div>

          <div className="bg-slate-100 border-t border-slate-200 px-6 py-3.5 text-center text-[11px] font-medium text-slate-500">
            Dokumen ini adalah e-ticket simulasi dari TravelHalu. Tidak berlaku untuk penerbangan atau check-in sungguhan.
          </div>
        </article>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleSavePng}
            className="flex-1 min-h-[48px] px-6 rounded-xl th-btn-cta font-extrabold text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>
              {downloaded ? 'E-Ticket PNG Berhasil Diunduh ✓' : 'Simpan E-Ticket (PNG)'}
            </span>
          </button>

          <button
            type="button"
            onClick={onBackToOrders}
            className="min-h-[48px] px-6 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm cursor-pointer"
          >
            Lihat Semua Pesanan
          </button>
        </div>
      </div>
    </div>
  );
};
