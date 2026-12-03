import React, { useRef, useState } from 'react';
import {
  Anchor,
  Armchair,
  ArrowRight,
  Bookmark,
  Building2,
  Calendar,
  Car,
  Check,
  ChevronDown,
  Compass,
  Crown,
  Gift,
  MapPin,
  MessageCircle,
  Minus,
  Plane,
  Plus,
  Search,
  Sparkles,
  TrainFront,
  Users,
  Wallet,
} from 'lucide-react';
import {
  FANCY_RECOMMENDATIONS,
  PROMO_BANNERS,
  getAgentBriefing,
  getDestinationPool,
  getOriginPool,
  resolveSeatsForPassengers,
} from '../data/travelData';
import { CityOption, MainTab, SearchCategory, SearchParams, SeatMapMode } from '../types';
import { formatMiliarShort, formatTriliunBalance } from '../utils/formatters';
import { LocationPickerModal } from './LocationPickerModal';
import { SeatMapModal } from './SeatMapModal';

interface HomeViewProps {
  searchParams: SearchParams;
  onUpdateSearch: (next: SearchParams) => void;
  onExecuteSearch: (params: SearchParams) => void;
  onNavigateTab: (tab: MainTab) => void;
  onOpenAgentChat: () => void;
  balanceTriliun: number;
  profileName?: string;
  onToggleSaveItem: (item: {
    id: string;
    title: string;
    subtitle: string;
    location: string;
    priceMiliar: number;
    category: SearchCategory;
    image?: string;
  }) => void;
  savedIds: string[];
  claimedPromos: string[];
  onClaimPromo: (code: string) => void;
  promoSectionRef: React.RefObject<HTMLElement | null>;
}

export const HomeView: React.FC<HomeViewProps> = ({
  searchParams,
  onUpdateSearch,
  onExecuteSearch,
  onNavigateTab,
  onOpenAgentChat,
  balanceTriliun,
  profileName = 'Orang Kaya',
  onToggleSaveItem,
  savedIds,
  claimedPromos,
  onClaimPromo,
  promoSectionRef,
}) => {
  const [claimedSpecial, setClaimedSpecial] = useState(false);
  const [promoFilter, setPromoFilter] = useState<'semua' | SearchCategory>('semua');
  const [passengerDraft, setPassengerDraft] = useState<string>(String(searchParams.passengers));
  const [pickerMode, setPickerMode] = useState<'origin' | 'destination' | null>(null);
  const [recentOrigins, setRecentOrigins] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('travelhalu_recent_origins');
      return raw ? (JSON.parse(raw) as string[]) : ['CGK', 'DPS'];
    } catch {
      return ['CGK', 'DPS'];
    }
  });
  const [recentDests, setRecentDests] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('travelhalu_recent_dests');
      return raw ? (JSON.parse(raw) as string[]) : ['CDG', 'MLE', 'HND', 'DPS'];
    } catch {
      return ['CDG', 'MLE', 'HND', 'DPS'];
    }
  });

  const searchFormRef = useRef<HTMLFormElement | null>(null);
  const [seatModalOpen, setSeatModalOpen] = useState(false);

  const isTrainMode = searchParams.category === 'kereta';
  const isYachtMode = searchParams.category === 'yacht';
  const isHotelMode = searchParams.category === 'hotel';
  const originPool = getOriginPool(searchParams.category);
  const destPool = getDestinationPool(searchParams.category);

  const selectedOrigin =
    originPool.find((c) => c.code === searchParams.originCode) ?? originPool[0];
  const selectedDest =
    destPool.find((d) => d.code === searchParams.destinationCode) ?? destPool[0];

  const getDefaultDestForCategory = (cat: SearchCategory) => {
    if (cat === 'kereta') return 'ZRM';
    if (cat === 'yacht') return 'MCO';
    return 'CDG';
  };

  const switchCategory = (nextCategory: SearchCategory) => {
    const nextOriginPool = getOriginPool(nextCategory);
    const nextDestPool = getDestinationPool(nextCategory);

    const validOrigin = nextOriginPool.some((c) => c.code === searchParams.originCode)
      ? searchParams.originCode
      : nextOriginPool[0].code;
    const validDest = nextDestPool.some((d) => d.code === searchParams.destinationCode)
      ? searchParams.destinationCode
      : getDefaultDestForCategory(nextCategory);

    onUpdateSearch({
      ...searchParams,
      category: nextCategory,
      originCode: validOrigin,
      destinationCode: validDest,
      preferredSeat:
        nextCategory === 'hotel' || nextCategory === 'xperience'
          ? undefined
          : searchParams.preferredSeat,
    });
  };

  const handleSelectCity = (city: CityOption) => {
    if (pickerMode === 'origin') {
      onUpdateSearch({ ...searchParams, originCode: city.code });
      const next = [city.code, ...recentOrigins.filter((c) => c !== city.code)].slice(0, 6);
      setRecentOrigins(next);
      try {
        localStorage.setItem('travelhalu_recent_origins', JSON.stringify(next));
      } catch {
        // ignore
      }
    } else if (pickerMode === 'destination') {
      onUpdateSearch({ ...searchParams, destinationCode: city.code });
      const next = [city.code, ...recentDests.filter((c) => c !== city.code)].slice(0, 6);
      setRecentDests(next);
      try {
        localStorage.setItem('travelhalu_recent_dests', JSON.stringify(next));
      } catch {
        // ignore
      }
    }
    setPickerMode(null);
  };

  const handleConfirmSeatFromHome = (seatCode: string, mode: SeatMapMode) => {
    const nextOriginPool = getOriginPool(mode);
    const nextDestPool = getDestinationPool(mode);

    const validOrigin = nextOriginPool.some((c) => c.code === searchParams.originCode)
      ? searchParams.originCode
      : nextOriginPool[0].code;
    const validDest = nextDestPool.some((d) => d.code === searchParams.destinationCode)
      ? searchParams.destinationCode
      : getDefaultDestForCategory(mode);

    const nextParams: SearchParams = {
      ...searchParams,
      category: mode,
      originCode: validOrigin,
      destinationCode: validDest,
      preferredSeat: seatCode,
    };
    setSeatModalOpen(false);
    onUpdateSearch(nextParams);
    onExecuteSearch(nextParams);
  };

  const agentPreview = getAgentBriefing({
    category: searchParams.category,
    providerName: 'Mitra Eksekutif TravelHalu',
    destinationName: selectedDest.name,
    clientName: profileName,
  });

  const productGrid = [
    {
      label: 'Hotel Mewah',
      icon: Building2,
      bg: 'bg-sky-700',
      action: () => switchCategory('hotel'),
    },
    {
      label: 'Tiket Pesawat',
      icon: Plane,
      bg: 'bg-sky-500',
      action: () => switchCategory('pesawat'),
    },
    {
      label: 'Kereta Api',
      icon: TrainFront,
      bg: 'bg-teal-600',
      action: () => {
        switchCategory('kereta');
        searchFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      },
    },
    {
      label: 'Xperience',
      icon: Compass,
      bg: 'bg-rose-500',
      action: () => switchCategory('xperience'),
    },
    {
      label: 'Sewa Jet',
      icon: Sparkles,
      bg: 'bg-amber-500',
      action: () => switchCategory('jet'),
    },
    {
      label: 'Sewa Yacht',
      icon: Anchor,
      bg: 'bg-cyan-700',
      action: () => switchCategory('yacht'),
    },
    {
      label: 'Pesan Seat',
      icon: Armchair,
      bg: 'bg-indigo-600',
      action: () => setSeatModalOpen(true),
    },
    {
      label: 'Jasa Kru & Butler',
      icon: Crown,
      bg: 'bg-emerald-600',
      action: () => onNavigateTab('jasa'),
    },
    {
      label: 'Isi Saldo Halu',
      icon: Wallet,
      bg: 'bg-slate-800',
      action: () => onNavigateTab('akun'),
    },
  ];

  const activeSeatMode: SeatMapMode =
    searchParams.category === 'kereta'
      ? 'kereta'
      : searchParams.category === 'jet'
        ? 'jet'
        : searchParams.category === 'yacht'
          ? 'yacht'
          : 'pesawat';

  const handlePassengerChange = (val: number) => {
    const safe = Math.max(1, Math.min(500, Math.floor(val || 1)));
    setPassengerDraft(String(safe));
    onUpdateSearch({
      ...searchParams,
      passengers: safe,
      preferredSeat: searchParams.preferredSeat
        ? resolveSeatsForPassengers(activeSeatMode, safe, searchParams.preferredSeat)
        : undefined,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onExecuteSearch(searchParams);
  };

  const filteredPromos =
    promoFilter === 'semua'
      ? PROMO_BANNERS
      : PROMO_BANNERS.filter((p) => p.category === promoFilter);

  return (
    <div className="pb-20 lg:pb-12">
      {/* Traveloka-style Curved Hero Header + Floating Product Grid & Search Widget */}
      <section className="relative">
        <div className="th-header-gradient text-white pt-3 pb-24 sm:pb-28 rounded-b-[28px] sm:rounded-b-[40px]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/90 pb-4 border-b border-white/15">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigateTab('akun')}
                  className="flex items-center gap-1.5 font-semibold hover:underline cursor-pointer"
                >
                  <Wallet className="w-3.5 h-3.5 text-amber-300" />
                  <span>HaluPay: {formatTriliunBalance(balanceTriliun)}</span>
                </button>
                <span className="text-white/40">|</span>
                <span className="flex items-center gap-1 font-medium">
                  <Crown className="w-3.5 h-3.5 text-amber-300" />
                  Priority Member
                </span>
              </div>
              <div className="text-white/90 font-medium">
                Poin Halu: <span className="font-mono-tabular font-bold text-amber-200">999.999</span>
              </div>
            </div>

            <div className="pt-5 pb-4 lg:flex lg:items-end lg:justify-between gap-8">
              <div className="max-w-2xl">
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-balance">
                  Wujudkan Liburan Sultan Tanpa Batas Saldo
                </h1>
                <p className="mt-2 text-sm sm:text-base text-white/85">
                  Pesan pesawat kelas satu ke Paris, penthouse di Tokyo, chalet Zermatt, hingga superyacht di Monako dan Labuan Bajo.
                </p>
              </div>
              <div className="hidden lg:block text-right text-xs text-white/80 shrink-0">
                <div>{profileName} · Member Aktif</div>
                <div className="font-mono-tabular font-bold text-amber-200 text-sm">
                  KRIS-Pay, StopPay & Bank VA Siap Pakai
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Cards Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-20 sm:-mt-24 space-y-5 relative z-10">
          {/* Product Icons Grid Card */}
          <div className="bg-white rounded-2xl shadow-md border border-slate-200/80 p-4 sm:p-5">
            <div className="grid grid-cols-3 sm:grid-cols-9 gap-2.5 sm:gap-3">
              {productGrid.map((prod) => {
                const Icon = prod.icon;
                return (
                  <button
                    key={prod.label}
                    type="button"
                    onClick={prod.action}
                    className="flex flex-col items-center gap-2 p-1.5 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group"
                  >
                    <div
                      className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full ${prod.bg} text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform`}
                    >
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <span className="text-[11px] sm:text-xs font-semibold text-slate-700 text-center leading-tight">
                      {prod.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Floating Search Widget with 5 Tabs & Custom Capacity Stepper */}
          <form
            ref={searchFormRef}
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-lg border border-slate-200/80 overflow-hidden"
          >
            <div className="flex overflow-x-auto no-scrollbar border-b border-slate-200 bg-slate-50/70">
              {[
                { id: 'pesawat' as SearchCategory, label: 'Tiket Pesawat', icon: Plane },
                { id: 'kereta' as SearchCategory, label: 'Kereta Api', icon: TrainFront },
                { id: 'hotel' as SearchCategory, label: 'Hotel', icon: Building2 },
                { id: 'xperience' as SearchCategory, label: 'Xperience', icon: Compass },
                { id: 'jet' as SearchCategory, label: 'Sewa Jet', icon: Sparkles },
                { id: 'yacht' as SearchCategory, label: 'Sewa Yacht', icon: Anchor },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = searchParams.category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => switchCategory(tab.id)}
                    className={`flex items-center gap-2 px-4 sm:px-5 py-3.5 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--th-primary)] text-[var(--th-primary)] bg-white'
                        : 'border-transparent text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
              {/* Kota / Stasiun / Dermaga Asal (OTA Modal Trigger) */}
              <div className="lg:col-span-3">
                <label className="block text-xs font-bold text-slate-500 mb-1.5">
                  {isTrainMode
                    ? 'Stasiun Keberangkatan'
                    : isYachtMode
                      ? 'Dermaga Keberangkatan'
                      : isHotelMode
                        ? 'Kota Asal (Jemput Driver)'
                        : 'Kota Keberangkatan'}
                </label>
                <button
                  type="button"
                  onClick={() => setPickerMode('origin')}
                  className="w-full min-h-[52px] px-3 py-2 rounded-xl border border-slate-300 hover:border-[var(--th-primary)] bg-white text-left flex items-center gap-2.5 transition-colors cursor-pointer group"
                >
                  {isTrainMode ? (
                    <TrainFront className="w-4 h-4 text-slate-400 group-hover:text-[var(--th-primary)] shrink-0" />
                  ) : isYachtMode ? (
                    <Anchor className="w-4 h-4 text-slate-400 group-hover:text-[var(--th-primary)] shrink-0" />
                  ) : isHotelMode ? (
                    <Car className="w-4 h-4 text-slate-400 group-hover:text-[var(--th-primary)] shrink-0" />
                  ) : (
                    <Plane className="w-4 h-4 text-slate-400 group-hover:text-[var(--th-primary)] shrink-0" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-extrabold text-slate-900 truncate">
                        {selectedOrigin.name}
                      </span>
                      <span className="font-mono-tabular text-[11px] font-extrabold text-[var(--th-primary)] bg-[var(--th-primary-soft)] px-1.5 py-0.5 rounded shrink-0">
                        {selectedOrigin.code}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {selectedOrigin.airport}
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              </div>

              {/* Destinasi / Stasiun / Dermaga Tujuan (OTA Modal Trigger) */}
              <div className="lg:col-span-3">
                <label className="block text-xs font-bold text-slate-500 mb-1.5">
                  {isTrainMode
                    ? 'Stasiun & Rute Tujuan'
                    : isYachtMode
                      ? 'Dermaga & Perairan Tujuan'
                      : isHotelMode
                        ? 'Kota & Kawasan Hotel Tujuan'
                        : 'Tujuan Liburan Mewah'}
                </label>
                <button
                  type="button"
                  onClick={() => setPickerMode('destination')}
                  className="w-full min-h-[52px] px-3 py-2 rounded-xl border border-slate-300 hover:border-[var(--th-primary)] bg-white text-left flex items-center gap-2.5 transition-colors cursor-pointer group"
                >
                  {isYachtMode ? (
                    <Anchor className="w-4 h-4 text-[var(--th-primary)] shrink-0" />
                  ) : isHotelMode ? (
                    <Building2 className="w-4 h-4 text-[var(--th-primary)] shrink-0" />
                  ) : (
                    <MapPin className="w-4 h-4 text-[var(--th-primary)] shrink-0" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-extrabold text-slate-900 truncate">
                        {selectedDest.name}
                      </span>
                      <span className="font-mono-tabular text-[11px] font-extrabold text-[var(--th-primary)] bg-[var(--th-primary-soft)] px-1.5 py-0.5 rounded shrink-0">
                        {selectedDest.code}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {selectedDest.airport}
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              </div>

              {/* Tanggal */}
              <div className="lg:col-span-2">
                <label className="block text-xs font-bold text-slate-500 mb-1.5">
                  Tanggal Berangkat
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    value={searchParams.date}
                    onChange={(e) => onUpdateSearch({ ...searchParams, date: e.target.value })}
                    className="w-full min-h-[44px] pl-9 pr-2 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                  />
                </div>
              </div>

              {/* Kapasitas Penumpang Bebas Pilih */}
              <div className="lg:col-span-2">
                <label className="block text-xs font-bold text-slate-500 mb-1.5">
                  Kapasitas Penumpang
                </label>
                <div className="flex items-center min-h-[44px] rounded-xl border border-slate-300 bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => handlePassengerChange(searchParams.passengers - 1)}
                    className="w-10 h-[42px] flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer shrink-0"
                    aria-label="Kurangi penumpang"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <div className="flex-1 flex items-center justify-center gap-1 px-1">
                    <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={passengerDraft}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, '');
                        if (digits === '') {
                          setPassengerDraft('');
                          return;
                        }
                        const capped = Math.max(1, Math.min(500, parseInt(digits, 10)));
                        setPassengerDraft(String(capped));
                        onUpdateSearch({
                          ...searchParams,
                          passengers: capped,
                          preferredSeat: searchParams.preferredSeat
                            ? resolveSeatsForPassengers(activeSeatMode, capped, searchParams.preferredSeat)
                            : undefined,
                        });
                      }}
                      onBlur={() => {
                        if (!passengerDraft || parseInt(passengerDraft, 10) < 1) {
                          setPassengerDraft('1');
                          onUpdateSearch({
                            ...searchParams,
                            passengers: 1,
                            preferredSeat: searchParams.preferredSeat
                              ? resolveSeatsForPassengers(activeSeatMode, 1, searchParams.preferredSeat)
                              : undefined,
                          });
                        }
                      }}
                      aria-label="Jumlah penumpang"
                      className="w-12 text-center text-sm font-bold font-mono-tabular text-slate-900 focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handlePassengerChange(searchParams.passengers + 1)}
                    className="w-10 h-[42px] flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer shrink-0"
                    aria-label="Tambah penumpang"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Cari Sekarang Button */}
              <div className="lg:col-span-2">
                <button
                  type="submit"
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl th-btn-cta font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-[0.98] cursor-pointer whitespace-nowrap"
                >
                  <Search className="w-4 h-4" />
                  <span>Cari Sekarang</span>
                </button>
              </div>
            </div>

            {searchParams.preferredSeat &&
              (searchParams.category === 'pesawat' ||
                searchParams.category === 'kereta' ||
                searchParams.category === 'jet' ||
                searchParams.category === 'yacht') && (
                <div className="px-4 sm:px-6 pb-4 pt-1 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/60 text-xs">
                  <div className="flex items-center gap-2 font-bold text-slate-800">
                    <Armchair className="w-4 h-4 text-[var(--th-primary)] shrink-0" />
                    <span>
                      Kursi Terpilih:{' '}
                      <span className="font-mono-tabular text-[var(--th-primary)]">
                        {searchParams.preferredSeat}
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSeatModalOpen(true)}
                      className="font-bold text-[var(--th-primary)] hover:underline cursor-pointer"
                    >
                      Ganti Kursi
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateSearch({ ...searchParams, preferredSeat: undefined })
                      }
                      className="font-semibold text-slate-500 hover:text-rose-600 cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              )}
          </form>

          {/* Dynamic Agent Information Strip */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--th-primary-soft)] text-[var(--th-primary)] flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <div className="text-xs font-extrabold text-[var(--th-primary)]">
                  Info Agen · {agentPreview.agentName}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {agentPreview.message}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenAgentChat}
              className="min-h-[40px] px-4 rounded-xl border border-[var(--th-primary)] text-[var(--th-primary)] hover:bg-[var(--th-primary-soft)] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Tanya Agen
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 space-y-10">
        {/* Kejutan Spesial Pengguna Baru */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              Kejutan Spesial Orang Kaya
            </h2>
            <button
              type="button"
              onClick={() => onNavigateTab('akun')}
              className="text-xs sm:text-sm font-bold text-[var(--th-primary)] hover:underline cursor-pointer"
            >
              Lihat Dompet Halu
            </button>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl th-header-gradient text-white flex items-center justify-center shrink-0">
                <Gift className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-slate-500 font-medium">
                  Hotel, Pesawat, Sewa Jet · Berlaku Untuk Semua Rute Dunia & Indonesia
                </div>
                <div className="text-base sm:text-lg font-extrabold text-slate-900">
                  Diskon s.d. Rp 50 Miliar + Bonus Saldo
                </div>
                <div className="mt-1.5 flex items-center gap-3">
                  <div className="w-36 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full w-1/4 bg-rose-500 rounded-full" />
                  </div>
                  <span className="text-xs font-semibold text-rose-600">Kuota tersisa dikit!</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setClaimedSpecial(true)}
              disabled={claimedSpecial}
              className={`min-h-[44px] px-6 rounded-xl text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                claimedSpecial
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-[var(--th-primary-soft)] text-[var(--th-primary)] hover:brightness-95'
              }`}
            >
              {claimedSpecial ? 'Sudah Diklaim ✓' : 'Klaim'}
            </button>
          </div>
        </section>

        {/* Promo Halu Hari Ini with Category Filter Tabs */}
        <section ref={promoSectionRef} id="promo-halu">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Promo Halu Hari Ini
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Promo bervariasi sesuai jenis layanan yang mau Anda pesan
              </p>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1 bg-slate-200/70 rounded-xl">
              {[
                { id: 'semua', label: 'Semua' },
                { id: 'pesawat', label: 'Pesawat' },
                { id: 'kereta', label: 'Kereta Api' },
                { id: 'hotel', label: 'Hotel' },
                { id: 'xperience', label: 'Xperience' },
                { id: 'jet', label: 'Sewa Jet' },
                { id: 'yacht', label: 'Sewa Yacht' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPromoFilter(tab.id as 'semua' | SearchCategory)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    promoFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {filteredPromos.map((promo) => {
              const isClaimed = claimedPromos.includes(promo.code);
              return (
                <div
                  key={promo.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col"
                >
                  <div className="relative aspect-[16/9] bg-slate-200 overflow-hidden">
                    <img
                      src={promo.image}
                      alt={promo.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <div className="text-[11px] font-bold text-amber-300">
                        {promo.categoryLabel} · {promo.badgeText}
                      </div>
                      <h3 className="text-base font-extrabold leading-snug mt-0.5">
                        {promo.title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                    <p className="text-xs text-slate-600 leading-relaxed">{promo.subtitle}</p>
                    <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
                      <span className="font-mono-tabular text-xs font-bold text-slate-700">
                        Kode: {promo.code}
                      </span>
                      <button
                        type="button"
                        onClick={() => onClaimPromo(promo.code)}
                        className={`min-h-[38px] px-4 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          isClaimed
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'th-btn-primary'
                        }`}
                      >
                        {isClaimed ? 'Terklaim' : 'Pakai Promo'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Rekomendasi Destinasi Fancy Luar Negeri */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Rekomendasi Liburan Mewah Dunia
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Destinasi nyata pilihan para pelancong kelas atas untuk diwujudkan di imajinasi
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('simpan')}
              className="text-xs sm:text-sm font-bold text-[var(--th-primary)] hover:underline cursor-pointer whitespace-nowrap"
            >
              Lihat Daftar Simpan
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FANCY_RECOMMENDATIONS.map((item) => {
              const isSaved = savedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        onToggleSaveItem({
                          id: item.id,
                          title: item.title,
                          subtitle: item.highlight,
                          location: item.location,
                          priceMiliar: item.priceMiliar,
                          category: item.category,
                          image: item.image,
                        })
                      }
                      aria-label={`Simpan ${item.title}`}
                      className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center shadow-sm transition-colors cursor-pointer ${
                        isSaved
                          ? 'bg-[var(--th-cta)] text-white'
                          : 'bg-white/90 text-slate-700 hover:bg-white'
                      }`}
                    >
                      {isSaved ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        {item.location} · {item.rating}
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900 mt-1 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">
                        {item.highlight}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-end justify-between gap-2">
                      <div>
                        <div className="text-[11px] text-slate-500">Mulai dari</div>
                        <div className="text-sm font-extrabold text-[var(--th-cta)] font-mono-tabular">
                          {formatMiliarShort(item.priceMiliar)}
                        </div>
                        <div className="text-[11px] text-slate-400">{item.unit}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const next = {
                            ...searchParams,
                            category: item.category,
                            destinationCode: item.destinationCode,
                          };
                          onUpdateSearch(next);
                          onExecuteSearch(next);
                        }}
                        className="min-h-[38px] px-3.5 rounded-lg th-btn-primary text-xs font-bold flex items-center gap-1 cursor-pointer whitespace-nowrap"
                      >
                        <span>Lihat</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Jasa Kru & Layanan Pribadi Preview Strip */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-sm">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--th-primary)]">
              <Sparkles className="w-4 h-4" />
              <span>Layanan Kontrak Resmi Mitra Parodi</span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              Sewa Pilot Pribadi, Butler, Koki Michelin, atau Tim Pengawal Resmi
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Setiap pemesanan di menu Jasa langsung menerbitkan Surat Tugas & Kontrak Layanan Jasa resmi dengan perusahaan mitra parodi kami.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('jasa')}
            className="min-h-[44px] px-6 rounded-xl th-btn-cta font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            Lihat Layanan Jasa
          </button>
        </section>
      </div>
      <LocationPickerModal
        key={`${pickerMode ?? 'closed'}-${searchParams.category}`}
        isOpen={pickerMode !== null}
        mode={pickerMode ?? 'destination'}
        category={searchParams.category}
        cities={pickerMode === 'origin' ? originPool : destPool}
        selectedCode={
          pickerMode === 'origin' ? selectedOrigin.code : selectedDest.code
        }
        recentCodes={
          pickerMode === 'origin'
            ? recentOrigins.filter((code) => originPool.some((c) => c.code === code))
            : recentDests.filter((code) => destPool.some((c) => c.code === code))
        }
        onSelect={handleSelectCity}
        onClose={() => setPickerMode(null)}
      />

      <SeatMapModal
        key={`home-seat-${seatModalOpen}-${searchParams.category}-${searchParams.passengers}`}
        isOpen={seatModalOpen}
        initialMode={activeSeatMode}
        initialSeat={searchParams.preferredSeat ?? '1A'}
        passengerCount={searchParams.passengers}
        onConfirmSeat={handleConfirmSeatFromHome}
        onClose={() => setSeatModalOpen(false)}
      />
    </div>
  );
};
