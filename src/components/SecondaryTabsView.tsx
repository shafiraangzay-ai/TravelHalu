import React, { useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  Briefcase,
  Building2,
  Check,
  ChevronRight,
  Crown,
  FileCheck2,
  FileText,
  FolderPlus,
  Lock,
  Palette,
  PhoneCall,
  Plane,
  Plus,
  RotateCcw,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  User,
  Volume2,
  Wallet,
} from 'lucide-react';
import {
  FANCY_RECOMMENDATIONS,
  JASA_SULTAN_LIST,
  THEME_OPTIONS,
} from '../data/travelData';
import {
  AppSettings,
  BookingTicket,
  JasaSultanItem,
  SavedItem,
  SavedPlan,
  ServiceContract,
  ThemeKey,
} from '../types';
import {
  formatDateId,
  formatMiliarShort,
  formatMiliarToRupiah,
  formatTriliunBalance,
} from '../utils/formatters';

interface JasaViewProps {
  onSelectJasa: (jasa: JasaSultanItem) => void;
  onToggleSaveItem: (item: {
    id: string;
    title: string;
    subtitle: string;
    location: string;
    priceMiliar: number;
    category: 'jasa';
  }) => void;
  savedIds: string[];
}

export const JasaView: React.FC<JasaViewProps> = ({
  onSelectJasa,
  onToggleSaveItem,
  savedIds,
}) => {
  return (
    <div className="pb-24 lg:pb-12">
      <div className="th-header-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-300 mb-1">
            <Briefcase className="w-4 h-4" />
            <span>KONTRAK LAYANAN RESMI MITRA PARODI</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Jasa Kru & Asisten Pribadi
          </h1>
          <p className="text-xs sm:text-sm text-white/85 mt-1 max-w-2xl">
            Pemesanan layanan jasa menerbitkan Surat Tugas & Kontrak Layanan Resmi dari perusahaan mitra parodi kami—tanpa rute tiket pesawat.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {JASA_SULTAN_LIST.map((jasa) => {
          const isSaved = savedIds.includes(jasa.id);
          return (
            <div
              key={jasa.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-11 h-11 rounded-xl text-white font-extrabold text-sm flex items-center justify-center shrink-0"
                      style={{ backgroundColor: jasa.accentColor }}
                    >
                      {jasa.personName
                        .split(' ')
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join('')}
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-slate-500">{jasa.category}</div>
                      <h2 className="text-base font-extrabold text-slate-900 leading-snug">
                        {jasa.name}
                      </h2>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onToggleSaveItem({
                        id: jasa.id,
                        title: jasa.name,
                        subtitle: `${jasa.personName} · ${jasa.companyName}`,
                        location: jasa.category,
                        priceMiliar: jasa.priceMiliar,
                        category: 'jasa',
                      })
                    }
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 cursor-pointer ${
                      isSaved
                        ? 'border-[var(--th-cta)] bg-orange-50 text-[var(--th-cta)]'
                        : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                    }`}
                    aria-label={`Simpan ${jasa.name}`}
                  >
                    {isSaved ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                  </button>
                </div>

                {/* Company Name & Registration */}
                <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3 py-2 text-xs space-y-0.5">
                  <div className="flex items-center gap-1.5 font-bold text-slate-800">
                    <Building2 className="w-3.5 h-3.5 text-[var(--th-primary)] shrink-0" />
                    <span className="truncate">{jasa.companyName}</span>
                  </div>
                  <div className="font-mono-tabular text-[10px] text-slate-500">
                    Reg: {jasa.companyReg}
                  </div>
                </div>

                <div className="text-xs font-semibold text-slate-700 flex items-center gap-2">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span>{jasa.personName}</span>
                  <span className="text-slate-300">·</span>
                  <span className="text-slate-500">{jasa.rating}</span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{jasa.description}</p>

                <ul className="space-y-1.5 pt-1">
                  {jasa.highlights.map((hl) => (
                    <li key={hl} className="text-xs text-slate-700 flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-extrabold text-[var(--th-primary)] font-mono-tabular">
                    {formatMiliarShort(jasa.priceMiliar)}
                  </div>
                  <div className="text-[11px] text-slate-400">{jasa.unitLabel}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectJasa(jasa)}
                  className="min-h-[42px] px-4 rounded-xl th-btn-cta text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  Buat Kontrak Jasa
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface PesananViewProps {
  bookings: BookingTicket[];
  contracts: ServiceContract[];
  onOpenTicket: (ticket: BookingTicket) => void;
  onOpenContract: (contract: ServiceContract) => void;
  onGoExplore: () => void;
}

export const PesananView: React.FC<PesananViewProps> = ({
  bookings,
  contracts,
  onOpenTicket,
  onOpenContract,
  onGoExplore,
}) => {
  const [searchCode, setSearchCode] = useState('');
  const [orderTab, setOrderTab] = useState<'semua' | 'tiket' | 'kontrak'>('semua');

  const q = searchCode.trim().toLowerCase();

  const filteredTickets = bookings.filter((b) =>
    q === ''
      ? true
      : b.bookingCode.toLowerCase().includes(q) ||
        b.destinationName.toLowerCase().includes(q) ||
        b.passengerName.toLowerCase().includes(q)
  );

  const filteredContracts = contracts.filter((c) =>
    q === ''
      ? true
      : c.contractNumber.toLowerCase().includes(q) ||
        c.serviceName.toLowerCase().includes(q) ||
        c.assignmentLocation.toLowerCase().includes(q) ||
        c.clientName.toLowerCase().includes(q)
  );

  const totalCount = bookings.length + contracts.length;
  const showTickets = orderTab === 'semua' || orderTab === 'tiket';
  const showContracts = orderTab === 'semua' || orderTab === 'kontrak';

  const hasVisibleResults =
    (showTickets && filteredTickets.length > 0) || (showContracts && filteredContracts.length > 0);

  return (
    <div className="pb-24 lg:pb-12">
      <div className="th-header-gradient text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between gap-3">
          <h1 className="text-xl sm:text-2xl font-extrabold">Pesanan</h1>
          <div className="flex items-center gap-2 bg-white/15 px-3 py-1.5 rounded-full text-xs font-bold">
            <FileText className="w-3.5 h-3.5" />
            <span>Semua dokumen ({totalCount})</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-5 space-y-5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 bg-white rounded-2xl border border-slate-200 p-3.5 flex items-center gap-3 shadow-sm">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchCode}
              onChange={(e) => setSearchCode(e.target.value)}
              placeholder="Lacak kode booking (HALU-xxx) atau nomor kontrak..."
              className="flex-1 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start sm:self-auto">
            {[
              { id: 'semua', label: 'Semua' },
              { id: 'tiket', label: `E-Ticket (${bookings.length})` },
              { id: 'kontrak', label: `Kontrak Jasa (${contracts.length})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setOrderTab(t.id as 'semua' | 'tiket' | 'kontrak')}
                className={`px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer ${
                  orderTab === t.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {!hasVisibleResults ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 text-center shadow-sm space-y-4">
            <div className="w-20 h-20 rounded-2xl bg-[var(--th-primary-soft)] text-[var(--th-primary)] mx-auto flex items-center justify-center">
              <Plane className="w-10 h-10" />
            </div>
            <div className="space-y-1.5 max-w-md mx-auto">
              <h2 className="text-lg font-extrabold text-slate-900">
                Belum ada pesanan, saatnya halu!
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Kalau sudah pesan tiket perjalanan atau kontrak layanan jasa, seluruh dokumen resmi simulasimu akan tersimpan rapi di sini.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onGoExplore}
                className="min-h-[44px] px-6 rounded-xl th-btn-primary text-sm font-bold cursor-pointer"
              >
                Mulai Cari Liburan
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Travel E-Tickets */}
            {showTickets &&
              filteredTickets.map((tkt) => (
                <div
                  key={tkt.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                      <span className="text-slate-500">E-Ticket Perjalanan</span>
                      <span className="text-slate-300">·</span>
                      <span className="font-mono-tabular text-[var(--th-primary)]">
                        {tkt.bookingCode}
                      </span>
                      <span className="text-slate-300">·</span>
                      <span className="text-emerald-700">Lunas</span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {tkt.originName} ({tkt.originCode}) → {tkt.destinationName} (
                      {tkt.destinationCode})
                    </h3>
                    <div className="text-xs text-slate-600">
                      {tkt.providerName} · {formatDateId(tkt.travelDate)} · {tkt.passengerName} (
                      {tkt.passengers} orang)
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 shrink-0">
                    <div className="text-sm font-extrabold text-slate-900 font-mono-tabular">
                      {formatMiliarToRupiah(tkt.totalPriceMiliar)}
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenTicket(tkt)}
                      className="min-h-[40px] px-5 rounded-xl th-btn-primary text-xs font-bold cursor-pointer whitespace-nowrap"
                    >
                      Buka E-Ticket
                    </button>
                  </div>
                </div>
              ))}

            {/* Service Contracts */}
            {showContracts &&
              filteredContracts.map((ctr) => (
                <div
                  key={ctr.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <FileCheck2 className="w-3.5 h-3.5" />
                        Surat Tugas & Kontrak Jasa
                      </span>
                      <span className="text-slate-300">·</span>
                      <span className="font-mono-tabular text-[var(--th-primary)]">
                        {ctr.contractNumber}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900">{ctr.serviceName}</h3>
                    <div className="text-xs text-slate-600">
                      {ctr.companyName} ({ctr.personName}) · Lokasi: {ctr.assignmentLocation} ·{' '}
                      {ctr.durationDays} Hari
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 shrink-0">
                    <div className="text-sm font-extrabold text-slate-900 font-mono-tabular">
                      {formatMiliarToRupiah(ctr.totalPriceMiliar)}
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenContract(ctr)}
                      className="min-h-[40px] px-5 rounded-xl th-btn-cta text-xs font-bold cursor-pointer whitespace-nowrap"
                    >
                      Buka Surat Kontrak
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

interface SimpanViewProps {
  savedItems: SavedItem[];
  plans: SavedPlan[];
  onRemoveSavedItem: (id: string) => void;
  onCreatePlan: (plan: Omit<SavedPlan, 'id' | 'createdAt'>) => void;
  onDeletePlan: (id: string) => void;
  onQuickSearchDest: (destCode: string) => void;
}

export const SimpanView: React.FC<SimpanViewProps> = ({
  savedItems,
  plans,
  onRemoveSavedItem,
  onCreatePlan,
  onDeletePlan,
  onQuickSearchDest,
}) => {
  const [showPlanForm, setShowPlanForm] = useState(false);
  const [planName, setPlanName] = useState('');
  const [planDest, setPlanDest] = useState('Paris, Prancis');
  const [planNote, setPlanNote] = useState('');

  const handleSubmitPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!planName.trim()) return;
    onCreatePlan({
      name: planName.trim(),
      destination: planDest.trim() || 'Zermatt, Swiss',
      note: planNote.trim() || 'Persiapan sewa villa & helikopter',
    });
    setPlanName('');
    setPlanNote('');
    setShowPlanForm(false);
  };

  return (
    <div className="pb-24 lg:pb-12">
      <div className="th-header-gradient text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5">
          <h1 className="text-xl sm:text-2xl font-extrabold">Simpan & Travel Plan</h1>
          <p className="text-xs sm:text-sm text-white/80 mt-0.5">
            Kumpulkan semua destinasi impian & rencana liburanmu di sini
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-6 space-y-8">
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FolderPlus className="w-5 h-5 text-[var(--th-primary)]" />
              <h2 className="text-lg font-extrabold text-slate-900">Travel Plan</h2>
            </div>
            <button
              type="button"
              onClick={() => setShowPlanForm((v) => !v)}
              className="text-xs font-bold text-[var(--th-primary)] hover:underline cursor-pointer"
            >
              {showPlanForm ? 'Batal' : '+ Buat Plan'}
            </button>
          </div>

          {showPlanForm && (
            <form
              onSubmit={handleSubmitPlan}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={planName}
                  onChange={(e) => setPlanName(e.target.value)}
                  placeholder="Nama Rencana (misal: Musim Dingin di Zermatt)"
                  className="min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                  required
                />
                <input
                  type="text"
                  value={planDest}
                  onChange={(e) => setPlanDest(e.target.value)}
                  placeholder="Tujuan (misal: Zermatt, Swiss)"
                  className="min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                />
              </div>
              <input
                type="text"
                value={planNote}
                onChange={(e) => setPlanNote(e.target.value)}
                placeholder="Catatan (misal: Sewa chalet + koki pribadi)"
                className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
              />
              <button
                type="submit"
                className="min-h-[42px] px-6 rounded-xl th-btn-primary text-xs font-bold cursor-pointer"
              >
                Simpan Travel Plan
              </button>
            </form>
          )}

          {plans.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <h3 className="text-base font-extrabold text-slate-900">
                  Yuk, rapikan item tersimpan!
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 max-w-lg">
                  Buat daftar impian dan rencana liburan dunia atau Indonesia mewah dengan mengatur item tersimpan di Travel Plan.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPlanForm(true)}
                className="min-h-[44px] px-5 rounded-xl th-btn-primary text-xs font-bold whitespace-nowrap cursor-pointer"
              >
                Buat Travel Plan Baru
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {plans.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-extrabold text-slate-900">{p.name}</h3>
                      <button
                        type="button"
                        onClick={() => onDeletePlan(p.id)}
                        className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                        aria-label={`Hapus ${p.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-xs font-semibold text-[var(--th-primary)] mt-1">
                      {p.destination}
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{p.note}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-extrabold text-slate-900">
            Semua Item Tersimpan ({savedItems.length})
          </h2>

          {savedItems.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center text-xs sm:text-sm text-slate-500">
              Belum ada destinasi, paket, atau jasa yang disimpan. Klik ikon bookmark untuk menyimpannya di sini.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="text-[11px] font-bold text-slate-400 uppercase">
                      {item.location}
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-900 mt-1">{item.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{item.subtitle}</p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs font-extrabold text-[var(--th-cta)]">
                      {formatMiliarShort(item.priceMiliar)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveSavedItem(item.id)}
                      className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Penawaran Tiket Luar Negeri Populer
            </h2>
            <p className="text-xs text-slate-500">Klik langsung untuk cek jadwal penerbangan</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FANCY_RECOMMENDATIONS.map((rec) => (
              <button
                key={rec.id}
                type="button"
                onClick={() => onQuickSearchDest(rec.destinationCode)}
                className="text-left bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden relative">
                  <img
                    src={rec.image}
                    alt={rec.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 bg-slate-950/80 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                    PULANG-PERGI
                  </div>
                </div>
                <div className="p-3.5">
                  <div className="text-xs font-bold text-slate-900 truncate">{rec.location}</div>
                  <div className="text-[11px] text-slate-500 truncate mt-0.5">{rec.title}</div>
                  <div className="text-xs font-extrabold text-[var(--th-cta)] font-mono-tabular mt-1.5">
                    {formatMiliarShort(rec.priceMiliar)}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

type ConfirmActionType =
  | 'reset-balance-zero'
  | 'clear-orders'
  | 'clear-saved'
  | 'reset-promos'
  | 'reset-all';

interface AkunViewProps {
  balanceTriliun: number;
  onTopUpBalance: (amountTriliun: number) => void;
  theme: ThemeKey;
  onChangeTheme: (theme: ThemeKey) => void;
  bookingsCount: number;
  ticketsCount: number;
  contractsCount: number;
  savedCount: number;
  plansCount: number;
  claimedPromosCount: number;
  settings: AppSettings;
  onUpdateSettings: (next: AppSettings) => void;
  onResetBalanceZero: () => void;
  onClearOrders: () => void;
  onClearSavedAndPlans: () => void;
  onResetPromos: () => void;
  onResetAllAppData: () => void;
  onReopenWelcome: () => void;
}

export const AkunView: React.FC<AkunViewProps> = ({
  balanceTriliun,
  onTopUpBalance,
  theme,
  onChangeTheme,
  bookingsCount,
  ticketsCount,
  contractsCount,
  savedCount,
  plansCount,
  claimedPromosCount,
  settings,
  onUpdateSettings,
  onResetBalanceZero,
  onClearOrders,
  onClearSavedAndPlans,
  onResetPromos,
  onResetAllAppData,
  onReopenWelcome,
}) => {
  const [topUpOpen, setTopUpOpen] = useState(false);
  const [topUpValue, setTopUpValue] = useState<string>('10');
  const [topUpUnit, setTopUpUnit] = useState<'juta' | 'miliar' | 'triliun'>('triliun');
  const [sourceName, setSourceName] = useState('BCW (Bank Central Wacana)');
  const [topUpSuccess, setTopUpSuccess] = useState(false);
  const [topUpError, setTopUpError] = useState('');

  const [confirmAction, setConfirmAction] = useState<ConfirmActionType | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const parsedTopUpNum = Math.max(0, Number(topUpValue.replace(',', '.')) || 0);
  const topUpMultiplier =
    topUpUnit === 'juta'
      ? 1_000_000
      : topUpUnit === 'miliar'
        ? 1_000_000_000
        : 1_000_000_000_000;
  const topUpRupiah = Math.round(parsedTopUpNum * topUpMultiplier);
  const topUpTriliun = topUpRupiah / 1_000_000_000_000;
  const isValidTopUp =
    topUpRupiah >= 10_000_000 && topUpRupiah <= 100_000_000_000_000;

  const initials = settings.profileName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('') || 'OK';

  const isBankrupt = balanceTriliun <= 0;

  const showNotice = (msg: string) => {
    setFeedbackMessage(msg);
    window.setTimeout(() => {
      setFeedbackMessage((curr) => (curr === msg ? '' : curr));
    }, 4000);
  };

  const handleConfirmTopUp = () => {
    if (!isValidTopUp) {
      setTopUpError('Nominal isi saldo minimal Rp 10 Juta dan maksimal Rp 100 Triliun.');
      return;
    }
    setTopUpError('');
    onTopUpBalance(topUpTriliun);
    setTopUpSuccess(true);
    setTimeout(() => {
      setTopUpSuccess(false);
      setTopUpOpen(false);
    }, 1200);
  };

  const confirmConfig: Record<
    ConfirmActionType,
    { title: string; description: string; confirmLabel: string; danger: boolean; run: () => void }
  > = {
    'reset-balance-zero': {
      title: 'Kosongkan Saldo Jadi Rp 0?',
      description:
        'Saldo Virtual HaluPay Anda akan dikosongkan menjadi Rp 0. Anda bisa mengisi ulang saldo kapan saja lewat transfer Bank-Bankan.',
      confirmLabel: 'Ya, Kosongkan Saldo',
      danger: false,
      run: () => {
        onResetBalanceZero();
        showNotice('Saldo Virtual dikosongkan ke Rp 0. Isi lagi lewat Bank-Bankan.');
      },
    },
    'clear-orders': {
      title: 'Hapus Semua Data E-Ticket & Kontrak?',
      description: `Sebanyak ${ticketsCount} e-ticket perjalanan dan ${contractsCount} kontrak layanan jasa akan dihapus permanen dari browser ini.`,
      confirmLabel: 'Ya, Hapus Semua Dokumen',
      danger: true,
      run: () => {
        onClearOrders();
        showNotice('Seluruh riwayat e-ticket dan surat kontrak jasa berhasil dihapus.');
      },
    },
    'clear-saved': {
      title: 'Hapus Daftar Simpan & Travel Plan?',
      description: `Sebanyak ${savedCount} item favorit dan ${plansCount} Travel Plan akan dikosongkan dari menu Simpan.`,
      confirmLabel: 'Ya, Kosongkan Simpan',
      danger: true,
      run: () => {
        onClearSavedAndPlans();
        showNotice('Semua daftar item tersimpan dan Travel Plan berhasil dihapus.');
      },
    },
    'reset-promos': {
      title: 'Reset Semua Promo Terklaim?',
      description: `Sebanyak ${claimedPromosCount} kode promo yang sudah diklaim akan dikembalikan ke status belum diklaim.`,
      confirmLabel: 'Ya, Reset Promo',
      danger: false,
      run: () => {
        onResetPromos();
        showNotice('Status klaim promo berhasil direset.');
      },
    },
    'reset-all': {
      title: 'Reset & Kosongkan Semua Data Akun?',
      description:
        'Semua e-ticket, kontrak jasa, item tersimpan, Travel Plan, promo terklaim, dan saldo akan dikosongkan total (Rp 0). Untuk mengisi saldo lagi, kamu bisa transfer dari Bank-Bankan.',
      confirmLabel: 'Ya, Kosongkan Semua Data',
      danger: true,
      run: () => {
        onResetAllAppData();
        showNotice('Semua data akun dan saldo berhasil dikosongkan (Rp 0). Isi saldo lewat Bank-Bankan.');
      },
    },
  };

  return (
    <div className="pb-24 lg:pb-12">
      <div className="th-header-gradient text-white pb-14 pt-5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <h1 className="text-xl font-extrabold">Akun Saya & Pengaturan</h1>
          <span className="text-xs font-semibold text-white/85">TravelHalu VIP</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-10 space-y-5">
        {feedbackMessage && (
          <div
            role="status"
            className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl px-4 py-3 text-xs sm:text-sm font-bold flex items-center justify-between gap-3 shadow-sm"
          >
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{feedbackMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedbackMessage('')}
              className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer shrink-0"
            >
              Tutup
            </button>
          </div>
        )}

        {/* Profile Summary Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-md space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xl font-extrabold text-slate-700 shrink-0">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-extrabold text-slate-900 truncate">
                {settings.profileName}
              </h2>
              <p className="text-xs text-slate-500">
                Akun Simulasi · {bookingsCount} Dokumen Pesanan · {savedCount} Tersimpan
              </p>
            </div>
            <User className="w-5 h-5 text-slate-400 shrink-0" />
          </div>

          <div className="rounded-xl bg-gradient-to-r from-amber-700 via-amber-600 to-yellow-600 text-white px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
              <Crown className="w-4 h-4 text-amber-200 shrink-0" />
              <span>
                {isBankrupt
                  ? 'Mode Bangkrut Simulasi (Tetap Priority Member di Hati)'
                  : 'Kamu adalah Unlimited Priority Member'}
              </span>
            </div>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </div>
        </div>

        {/* HaluPay Balance Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl th-header-gradient text-white flex items-center justify-center shrink-0">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-500">Saldo Virtual HaluPay</div>
                <div
                  className={`text-xl sm:text-2xl font-extrabold font-mono-tabular ${
                    isBankrupt ? 'text-rose-600' : 'text-slate-900'
                  }`}
                >
                  {formatTriliunBalance(balanceTriliun)}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setTopUpOpen(true)}
                className="min-h-[44px] px-5 rounded-xl th-btn-cta text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Isi Saldo (Bank-Bankan)</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmAction('reset-balance-zero')}
                disabled={isBankrupt}
                className={`min-h-[44px] px-4 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors ${
                  isBankrupt
                    ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                    : 'border-rose-200 text-rose-700 hover:bg-rose-50 cursor-pointer'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Kosongkan Rp 0</span>
              </button>
            </div>
          </div>

          {isBankrupt ? (
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-semibold text-rose-800">
              Saldo HaluPay sedang kosong (Rp 0). Silakan klik tombol Isi Saldo (Bank-Bankan) untuk mengisi saldo kembali.
            </div>
          ) : (
            <p className="text-xs text-slate-500 border-t border-slate-100 pt-3">
              Saldo ini hanya bersifat simulasi hiburan. Jika kosong atau direset ke Rp 0, kamu bisa isi ulang lewat transfer dari Bank-Bankan.
            </p>
          )}
        </div>

        {/* Comprehensive Settings Panel */}
        <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 shadow-sm">
          <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Settings className="w-5 h-5 text-[var(--th-primary)] shrink-0" />
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Pengaturan Akun & Simulasi
                </h3>
                <p className="text-xs text-slate-500">
                  Atur profil, preferensi telepon VIP, tema warna, serta kelola data tersimpan
                </p>
              </div>
            </div>
          </div>

          {/* 1. Locked Profile Name */}
          <div className="p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="akun-profile-name"
                className="block text-sm font-bold text-slate-900"
              >
                Nama Profil Utama
              </label>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full">
                <Lock className="w-3 h-3" />
                Terkunci Permanen
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Nama akun utama tetap <strong>Orang Kaya</strong> dan tidak dapat diubah di sini. Nama pemesan/penumpang hanya bisa diganti saat masuk halaman Checkout.
            </p>
            <div className="pt-1">
              <input
                id="akun-profile-name"
                type="text"
                value={settings.profileName}
                readOnly
                aria-readonly="true"
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 bg-slate-100 text-sm font-bold text-slate-600 cursor-not-allowed focus:outline-none"
              />
            </div>
          </div>

          {/* 2. VIP Auto Call & Sound Toggles */}
          <div className="p-4 sm:p-5 flex items-center justify-between gap-4">
            <div className="flex items-start gap-3 min-w-0">
              <PhoneCall className="w-4 h-4 text-[var(--th-primary)] mt-1 shrink-0" />
              <div>
                <div className="text-sm font-bold text-slate-900">
                  Telepon VIP Concierge Otomatis
                </div>
                <div className="text-xs text-slate-500">
                  Otomatis memunculkan panggilan telepon masuk 2 detik setelah E-Ticket atau Kontrak terbit.
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="text-xs font-bold text-slate-600">
                {settings.autoVipCall ? 'Aktif' : 'Nonaktif'}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={settings.autoVipCall}
                aria-label="Toggle telepon VIP Concierge otomatis"
                onClick={() => {
                  const next = !settings.autoVipCall;
                  onUpdateSettings({ ...settings, autoVipCall: next });
                  showNotice(
                    next
                      ? 'Telepon VIP Concierge otomatis diaktifkan.'
                      : 'Telepon VIP otomatis dinonaktifkan (masih bisa dibuka manual dari halaman E-Ticket).'
                  );
                }}
                className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors cursor-pointer ${
                  settings.autoVipCall ? 'bg-[var(--th-primary)]' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                    settings.autoVipCall ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-5 flex items-center justify-between gap-4">
            <div className="flex items-start gap-3 min-w-0">
              <Volume2 className="w-4 h-4 text-[var(--th-primary)] mt-1 shrink-0" />
              <div>
                <div className="text-sm font-bold text-slate-900">
                  Suara Dering & Suara Agen VIP
                </div>
                <div className="text-xs text-slate-500">
                  Putar efek nada dering telepon dan suara dialog berbahasa Indonesia saat panggilan diterima.
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="text-xs font-bold text-slate-600">
                {settings.vipSoundEnabled ? 'Aktif' : 'Bisu'}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={settings.vipSoundEnabled}
                aria-label="Toggle suara dering dan suara agen"
                onClick={() => {
                  const next = !settings.vipSoundEnabled;
                  onUpdateSettings({ ...settings, vipSoundEnabled: next });
                  showNotice(
                    next
                      ? 'Suara dering & dialog suara agen diaktifkan.'
                      : 'Mode senyap aktif — panggilan VIP akan terbuka dalam kondisi bisu.'
                  );
                }}
                className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors cursor-pointer ${
                  settings.vipSoundEnabled ? 'bg-[var(--th-primary)]' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                    settings.vipSoundEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* 3. Theme Color Selector */}
          <div className="p-4 sm:p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-3">
              <Palette className="w-4 h-4 text-[var(--th-primary)]" />
              <span>Tema Warna Aplikasi</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {THEME_OPTIONS.map((t) => {
                const active = t.id === theme;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onChangeTheme(t.id)}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--th-primary)] bg-[var(--th-primary-soft)]/50'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-4 h-4 rounded-sm shrink-0 border border-black/10"
                        style={{ backgroundColor: t.swatch }}
                      />
                      <span className="text-xs font-bold text-slate-900 truncate">{t.name}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Reopen Welcome Modal */}
          <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-[var(--th-primary)] mt-1 shrink-0" />
              <div>
                <div className="text-sm font-bold text-slate-900">
                  Pop-Up Sambutan Simulasi
                </div>
                <div className="text-xs text-slate-500">
                  Lihat kembali informasi pembuka bahwa seluruh tiket dan saldo di TravelHalu adalah hiburan.
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onReopenWelcome}
              className="min-h-[40px] px-4 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Tampilkan Pop-Up
            </button>
          </div>

          {/* 5. Data Management & Reset Controls */}
          <div className="p-4 sm:p-5 space-y-3 bg-slate-50/50">
            <div className="text-xs font-extrabold text-slate-500">
              Manajemen Data & Reset Simulasi
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-2">
              <div>
                <div className="text-sm font-bold text-slate-900">
                  Hapus Data E-Ticket & Kontrak Jasa
                </div>
                <div className="text-xs text-slate-500 font-mono-tabular">
                  Tersimpan saat ini: {ticketsCount} E-Ticket · {contractsCount} Kontrak Jasa
                </div>
              </div>
              <button
                type="button"
                disabled={bookingsCount === 0}
                onClick={() => setConfirmAction('clear-orders')}
                className={`min-h-[40px] px-4 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 ${
                  bookingsCount === 0
                    ? 'border-slate-200 bg-white text-slate-400 cursor-not-allowed'
                    : 'border-rose-200 bg-white text-rose-700 hover:bg-rose-50 cursor-pointer'
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Hapus Data E-Ticket</span>
              </button>
            </div>

            <div className="border-t border-slate-200/70 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-1">
              <div>
                <div className="text-sm font-bold text-slate-900">
                  Hapus Daftar Simpan & Travel Plan
                </div>
                <div className="text-xs text-slate-500 font-mono-tabular">
                  Tersimpan saat ini: {savedCount} Item Favorit · {plansCount} Travel Plan
                </div>
              </div>
              <button
                type="button"
                disabled={savedCount === 0 && plansCount === 0}
                onClick={() => setConfirmAction('clear-saved')}
                className={`min-h-[40px] px-4 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 ${
                  savedCount === 0 && plansCount === 0
                    ? 'border-slate-200 bg-white text-slate-400 cursor-not-allowed'
                    : 'border-rose-200 bg-white text-rose-700 hover:bg-rose-50 cursor-pointer'
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Hapus Simpan & Plan</span>
              </button>
            </div>

            <div className="border-t border-slate-200/70 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-1">
              <div>
                <div className="text-sm font-bold text-slate-900">
                  Reset Status Klaim Promo
                </div>
                <div className="text-xs text-slate-500 font-mono-tabular">
                  Promo terklaim: {claimedPromosCount} kupon
                </div>
              </div>
              <button
                type="button"
                disabled={claimedPromosCount === 0}
                onClick={() => setConfirmAction('reset-promos')}
                className={`min-h-[40px] px-4 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 ${
                  claimedPromosCount === 0
                    ? 'border-slate-200 bg-white text-slate-400 cursor-not-allowed'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 cursor-pointer'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Promo</span>
              </button>
            </div>

            <div className="border-t border-slate-200/70 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-1">
              <div>
                <div className="text-sm font-bold text-rose-700">
                  Reset & Kosongkan Semua Data Akun
                </div>
                <div className="text-xs text-slate-500">
                  Kosongkan semua e-ticket, kontrak jasa, item tersimpan, promo, dan reset saldo menjadi Rp 0 (isi ulang lewat Bank-Bankan).
                </div>
              </div>
              <button
                type="button"
                onClick={() => setConfirmAction('reset-all')}
                className="min-h-[40px] px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Reset Semua Data</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Top Up Modal (Bank-Bankan) */}
      {topUpOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-2xl space-y-4">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Isi Saldo dari Bank-Bankan
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Minimal transfer Rp 10 Juta dan maksimal Rp 100 Triliun per transaksi simulasi.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">
                Pilih Bank-Bankan Pengirim
              </label>
              <select
                value={sourceName}
                onChange={(e) => setSourceName(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 bg-white"
              >
                <option value="BCW (Bank Central Wacana)">BCW (Bank Central Wacana)</option>
                <option value="BRU (Bank Rakyat Uang-Uangan)">BRU (Bank Rakyat Uang-Uangan)</option>
                <option value="Bank Minderi Sejahtera">Bank Minderi Sejahtera</option>
                <option value="BKN (Bank Kurang Nyata)">BKN (Bank Kurang Nyata)</option>
                <option value="Bank Halu Internasional (BHI)">Bank Halu Internasional (BHI)</option>
              </select>
            </div>

            <div className="space-y-2.5">
              <label className="block text-xs font-bold text-slate-600">
                Nominal Transfer Cepat (10 Juta – 100 Triliun)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: '10 Juta', val: '10', unit: 'juta' as const },
                  { label: '1 Miliar', val: '1', unit: 'miliar' as const },
                  { label: '100 Miliar', val: '100', unit: 'miliar' as const },
                  { label: '1 Triliun', val: '1', unit: 'triliun' as const },
                  { label: '10 Triliun', val: '10', unit: 'triliun' as const },
                  { label: '100 Triliun', val: '100', unit: 'triliun' as const },
                ].map((preset) => {
                  const active = topUpValue === preset.val && topUpUnit === preset.unit;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setTopUpValue(preset.val);
                        setTopUpUnit(preset.unit);
                        setTopUpError('');
                      }}
                      className={`py-2 px-2 rounded-xl border text-xs font-extrabold font-mono-tabular cursor-pointer ${
                        active
                          ? 'border-[var(--th-primary)] bg-[var(--th-primary-soft)] text-[var(--th-primary)]'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      +{preset.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  inputMode="decimal"
                  value={topUpValue}
                  onChange={(e) => {
                    const clean = e.target.value.replace(/[^0-9.]/g, '');
                    setTopUpValue(clean);
                    setTopUpError('');
                  }}
                  placeholder="Nominal"
                  aria-label="Nominal isi saldo"
                  className="flex-1 min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm font-bold font-mono-tabular text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                />
                <select
                  value={topUpUnit}
                  onChange={(e) => {
                    setTopUpUnit(e.target.value as 'juta' | 'miliar' | 'triliun');
                    setTopUpError('');
                  }}
                  aria-label="Satuan nominal"
                  className="min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm font-bold text-slate-900 bg-white"
                >
                  <option value="juta">Juta</option>
                  <option value="miliar">Miliar</option>
                  <option value="triliun">Triliun</option>
                </select>
              </div>

              <div className="text-[11px] font-semibold text-slate-500">
                Akan ditambahkan:{' '}
                <span className="font-mono-tabular font-bold text-slate-800">
                  {isValidTopUp ? formatTriliunBalance(topUpTriliun) : 'Di luar batas (10 Juta – 100 Triliun)'}
                </span>
              </div>

              {topUpError && (
                <div className="rounded-lg bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-bold text-rose-700">
                  {topUpError}
                </div>
              )}
            </div>

            {topUpSuccess ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-center text-xs font-bold text-emerald-700">
                Transfer +{formatTriliunBalance(topUpTriliun)} dari {sourceName} berhasil masuk!
              </div>
            ) : (
              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setTopUpError('');
                    setTopUpOpen(false);
                  }}
                  className="flex-1 min-h-[44px] rounded-xl border border-slate-300 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleConfirmTopUp}
                  className="flex-1 min-h-[44px] rounded-xl th-btn-cta text-xs font-extrabold cursor-pointer"
                >
                  Transfer Sekarang
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Confirmation Modal for Settings Actions */}
      {confirmAction && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={confirmConfig[confirmAction].title}
        >
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  confirmConfig[confirmAction].danger
                    ? 'bg-rose-100 text-rose-600'
                    : 'bg-amber-100 text-amber-700'
                }`}
              >
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  {confirmConfig[confirmAction].title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  {confirmConfig[confirmAction].description}
                </p>
              </div>
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmAction(null)}
                className="flex-1 min-h-[44px] rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  confirmConfig[confirmAction].run();
                  setConfirmAction(null);
                }}
                className={`flex-1 min-h-[44px] rounded-xl text-xs font-extrabold text-white cursor-pointer ${
                  confirmConfig[confirmAction].danger
                    ? 'bg-rose-600 hover:bg-rose-700'
                    : 'th-btn-cta'
                }`}
              >
                {confirmConfig[confirmAction].confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
