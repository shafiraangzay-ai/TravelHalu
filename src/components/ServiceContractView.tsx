import React, { useState } from 'react';
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  Download,
  FileCheck2,
  MessageCircle,
  PhoneCall,
} from 'lucide-react';
import { ServiceContract } from '../types';
import { downloadServiceContractAsPng } from '../utils/exportTicketPng';
import { formatDateId, formatMiliarToRupiah } from '../utils/formatters';

interface ServiceContractViewProps {
  contract: ServiceContract;
  primaryHex: string;
  onBackToOrders: () => void;
  onTriggerConciergeCall: () => void;
  onOpenAgentChat: () => void;
}

export const ServiceContractView: React.FC<ServiceContractViewProps> = ({
  contract,
  primaryHex,
  onBackToOrders,
  onTriggerConciergeCall,
  onOpenAgentChat,
}) => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadPng = () => {
    downloadServiceContractAsPng(contract, primaryHex);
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
              <h1 className="text-base sm:text-lg font-extrabold">
                Surat Tugas & Kontrak Layanan Jasa
              </h1>
              <p className="text-xs text-white/80">
                No. Surat:{' '}
                <span className="font-mono-tabular font-bold">{contract.contractNumber}</span>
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
        {/* Agent Briefing Status */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-extrabold text-emerald-950">
                Kontrak & Surat Tugas Resmi Diterbitkan!
              </div>
              <div className="text-xs text-emerald-800 mt-0.5 leading-relaxed">
                {contract.agentBriefing}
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

        {/* Official Letterhead Contract Document */}
        <article className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden">
          {/* Kop Surat Perusahaan Parodi */}
          <div className="bg-slate-950 text-white px-6 sm:px-8 py-6 border-b-4 border-amber-400">
            <div className="flex items-center gap-2 text-[11px] font-mono-tabular font-bold text-amber-300 tracking-widest">
              <Building2 className="w-4 h-4" />
              <span>SURAT TUGAS & PERJANJIAN LAYANAN JASA RESMI</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold mt-1">{contract.companyName}</h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono-tabular text-slate-300">
              <span>No. Kontrak: {contract.contractNumber}</span>
              <span>·</span>
              <span>Reg. Mitra: {contract.companyReg}</span>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <div className="text-xs font-bold text-[var(--th-primary)]">
                {contract.serviceCategory}
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">
                {contract.serviceName}
              </h3>
            </div>

            {/* Two Parties Table */}
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <div className="text-[11px] font-bold text-slate-400">
                  PIHAK PERTAMA (PENYEDIA JASA)
                </div>
                <div className="text-sm font-extrabold text-slate-900 mt-1">
                  {contract.personName}
                </div>
                <div className="text-xs text-slate-600 mt-0.5">{contract.companyName}</div>
              </div>

              <div>
                <div className="text-[11px] font-bold text-slate-400">
                  PIHAK KEDUA (PEMESAN JASA)
                </div>
                <div className="text-sm font-extrabold text-slate-900 mt-1">
                  {contract.clientName}
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  {contract.phone} · {contract.email}
                </div>
                <div className="text-xs font-semibold text-slate-700 mt-0.5">
                  Alamat: {contract.address || 'Jln. ImajinasiKu No. 67'}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-bold text-slate-400">LOKASI PENUGASAN</div>
                <div className="text-sm font-bold text-slate-800 mt-1">
                  {contract.assignmentLocation}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-bold text-slate-400">TANGGAL & DURASI</div>
                <div className="text-sm font-bold text-slate-800 mt-1">
                  {formatDateId(contract.startDate)} · {contract.durationDays} Hari Bertugas
                </div>
              </div>
            </div>

            {/* Scope of Work */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-extrabold text-slate-900 tracking-wide">
                PASAL 1 — RUANG LINGKUP PENUGASAN RESMI
              </h4>
              <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {contract.serviceScope.map((scope, idx) => (
                  <li key={idx}>{scope}</li>
                ))}
              </ol>
            </div>

            {/* Addons & Notes */}
            <div className="space-y-2">
              <h4 className="text-xs font-extrabold text-slate-900 tracking-wide">
                PASAL 2 — FASILITAS TAMBAHAN & INSTRUKSI KHUSUS
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {contract.addons.length > 0
                  ? contract.addons.join(' · ')
                  : 'Paket Layanan Standar Perusahaan'}
              </p>
              {contract.specialInstructions && (
                <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3">
                  Catatan Pemesan: {contract.specialInstructions}
                </p>
              )}
            </div>

            {/* Payment & Stamp */}
            <div className="rounded-2xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/70">
              <div>
                <div className="text-xs font-semibold text-slate-500">
                  Nilai Kontrak ({contract.paymentMethod})
                </div>
                <div className="text-lg sm:text-xl font-extrabold font-mono-tabular text-[var(--th-primary)] mt-0.5">
                  {formatMiliarToRupiah(contract.totalPriceMiliar)}
                </div>
                <div className="text-xs font-bold text-emerald-700 mt-1">
                  Status: Lunas & Surat Tugas Aktif
                </div>
              </div>

              <div className="border-2 border-emerald-600 rounded-xl px-4 py-2 text-center -rotate-3 self-start sm:self-center">
                <div className="flex items-center justify-center gap-1 text-xs font-extrabold font-mono-tabular text-emerald-700">
                  <FileCheck2 className="w-4 h-4" />
                  <span>DISAHKAN RESMI</span>
                </div>
                <div className="text-[10px] font-mono-tabular font-bold text-emerald-600">
                  PARODI TRAVELHALU
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-100 border-t border-slate-200 px-6 py-3.5 text-center text-[11px] font-medium text-slate-500">
            Dokumen ini adalah surat tugas & kontrak layanan simulasi dari TravelHalu. Nama perusahaan dan perjanjian bersifat parodi hiburan belaka.
          </div>
        </article>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="flex-1 min-h-[48px] px-6 rounded-xl th-btn-cta font-extrabold text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>
              {downloaded ? 'Surat Kontrak PNG Diunduh ✓' : 'Simpan Surat Kontrak (PNG)'}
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
