import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRightLeft,
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Luggage,
  MessageCircle,
  Plane,
  ShieldCheck,
  SlidersHorizontal,
  TrainFront,
  Utensils,
  X,
} from 'lucide-react';
import {
  FACILITIES_BY_CATEGORY,
  generateSearchResults,
  getAgentBriefing,
  getDestinationPool,
  getOriginPool,
} from '../data/travelData';
import { SearchParams, TravelListing } from '../types';
import { formatDateId, formatMiliarToRupiah } from '../utils/formatters';

interface SearchResultsViewProps {
  searchParams: SearchParams;
  onBackHome: () => void;
  onSelectListing: (listing: TravelListing) => void;
  onOpenAgentChat: () => void;
  onToggleSaveItem: (item: {
    id: string;
    title: string;
    subtitle: string;
    location: string;
    priceMiliar: number;
    category: TravelListing['category'];
    image?: string;
  }) => void;
  savedIds: string[];
}

export const SearchResultsView: React.FC<SearchResultsViewProps> = ({
  searchParams,
  onBackHome,
  onSelectListing,
  onOpenAgentChat,
  onToggleSaveItem,
  savedIds,
}) => {
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);
  const [maxPriceMiliar, setMaxPriceMiliar] = useState<number>(3000);
  const [sortOrder, setSortOrder] = useState<'termurah' | 'termahal'>('termurah');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [expandedDetailId, setExpandedDetailId] = useState<string | null>(null);

  const originPool = getOriginPool(searchParams.category);
  const destPool = getDestinationPool(searchParams.category);

  const originCity = originPool.find((c) => c.code === searchParams.originCode) ?? originPool[0];
  const destCity = destPool.find((d) => d.code === searchParams.destinationCode) ?? destPool[0];

  const categoryFacilities = FACILITIES_BY_CATEGORY[searchParams.category];

  const agentBriefing = getAgentBriefing({
    category: searchParams.category,
    providerName: 'Mitra Pilihan TravelHalu',
    destinationName: destCity.name,
    clientName: 'Orang Kaya',
  });

  const rawListings = useMemo(
    () =>
      generateSearchResults(
        searchParams.category,
        searchParams.originCode,
        searchParams.destinationCode
      ),
    [searchParams.category, searchParams.originCode, searchParams.destinationCode]
  );

  const filteredListings = useMemo(() => {
    return rawListings
      .filter((item) => item.priceMiliar <= maxPriceMiliar)
      .filter((item) => selectedFacilities.every((f) => item.facilities.includes(f)))
      .sort((a, b) =>
        sortOrder === 'termurah' ? a.priceMiliar - b.priceMiliar : b.priceMiliar - a.priceMiliar
      );
  }, [rawListings, maxPriceMiliar, selectedFacilities, sortOrder]);

  const toggleFacility = (fac: string) => {
    setSelectedFacilities((prev) =>
      prev.includes(fac) ? prev.filter((x) => x !== fac) : [...prev, fac]
    );
  };

  const categoryTitleMap: Record<SearchParams['category'], string> = {
    pesawat: 'Pilih penerbangan LHAU',
    kereta: 'Pilih kereta api mewah LHAU',
    hotel: 'Pilih hotel & villa mewah',
    xperience: 'Pilih pengalaman privat',
    jet: 'Pilih sewa jet pribadi eksekutif',
    yacht: 'Pilih sewa superyacht & phinisi mewah',
  };

  const FilterPanel = (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-extrabold text-slate-900">Batas Harga</h3>
          <button
            type="button"
            onClick={() => {
              setMaxPriceMiliar(3000);
              setSelectedFacilities([]);
            }}
            className="text-xs font-bold text-[var(--th-primary)] hover:underline cursor-pointer"
          >
            Reset
          </button>
        </div>
        <div className="text-xs font-mono-tabular font-bold text-slate-700 mb-2">
          Maks: Rp {maxPriceMiliar.toLocaleString('id-ID')} Miliar
        </div>
        <input
          type="range"
          min={50}
          max={3000}
          step={50}
          value={maxPriceMiliar}
          onChange={(e) => setMaxPriceMiliar(Number(e.target.value))}
          className="w-full accent-[var(--th-primary)] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-slate-400 mt-1">
          <span>Rp 50 M</span>
          <span>Rp 3 Triliun</span>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200">
        <h3 className="text-sm font-extrabold text-slate-900 mb-3">
          Fasilitas Khusus Kategori Ini
        </h3>
        <div className="space-y-2.5">
          {categoryFacilities.map((fac) => {
            const checked = selectedFacilities.includes(fac);
            return (
              <label
                key={fac}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleFacility(fac)}
                  className="mt-0.5 w-4 h-4 rounded accent-[var(--th-primary)] cursor-pointer"
                />
                <span className={checked ? 'font-bold text-slate-900' : ''}>{fac}</span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="pb-24 lg:pb-12">
      {/* Header */}
      <div className="th-header-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={onBackHome}
                className="w-10 h-10 rounded-full hover:bg-white/15 flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Kembali ke beranda"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-base sm:text-lg font-extrabold truncate">
                  <span>
                    {originCity.name} ({originCity.code})
                  </span>
                  <ArrowRightLeft className="w-4 h-4 shrink-0 text-amber-300" />
                  <span className="truncate">
                    {destCity.name} ({destCity.code})
                  </span>
                </div>
                <div className="text-xs text-white/80">
                  {formatDateId(searchParams.date)} · {searchParams.passengers} Penumpang ·{' '}
                  {categoryTitleMap[searchParams.category]}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 max-w-2xl">
            {[
              { label: 'Kemarin', price: 'Rp 118 Miliar', active: false },
              { label: formatDateId(searchParams.date), price: 'Rp 125 Miliar', active: true },
              { label: 'Besok', price: 'Rp 139 Miliar', active: false },
            ].map((d) => (
              <div
                key={d.label}
                className={`rounded-xl px-3 py-2 text-center text-xs transition-colors ${
                  d.active
                    ? 'bg-white text-[var(--th-primary)] font-extrabold shadow-sm'
                    : 'bg-white/15 text-white/90 font-medium'
                }`}
              >
                <div className="truncate">{d.label}</div>
                <div className="font-mono-tabular mt-0.5">{d.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Sort Bar */}
      <div className="bg-white border-b border-slate-200 sticky top-14 sm:top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--th-primary)] text-[var(--th-primary)] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filter ({selectedFacilities.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setSortOrder(sortOrder === 'termurah' ? 'termahal' : 'termurah')}
            className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-800 whitespace-nowrap shrink-0 cursor-pointer hover:bg-slate-50"
          >
            Urutkan: {sortOrder === 'termurah' ? 'Termurah' : 'Paling Mewah'}
          </button>

          {categoryFacilities.slice(0, 2).map((fac) => (
            <button
              key={fac}
              type="button"
              onClick={() => toggleFacility(fac)}
              className={`px-3.5 py-2 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                selectedFacilities.includes(fac)
                  ? 'border-[var(--th-primary)] bg-[var(--th-primary-soft)] text-[var(--th-primary)]'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              {fac}
            </button>
          ))}
        </div>
      </div>

      {/* 2-Column Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm sticky top-32">
          {FilterPanel}
        </aside>

        <div className="lg:col-span-8 xl:col-span-9 space-y-4">
          {/* Dynamic Agent Briefing Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
            <div className="flex items-start gap-3">
              <MessageCircle className="w-5 h-5 text-[var(--th-primary)] shrink-0 mt-0.5" />
              <div className="text-xs text-slate-700 leading-relaxed">
                <span className="font-bold text-slate-900">{agentBriefing.agentName}:</span>{' '}
                {agentBriefing.message}
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenAgentChat}
              className="text-xs font-bold text-[var(--th-primary)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Chat Agen →
            </button>
          </div>

          {filteredListings.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-3">
              <p className="text-base font-bold text-slate-900">
                Tidak ada paket yang cocok dengan filter ini
              </p>
              <p className="text-xs text-slate-500">
                Coba naikkan batas harga atau kurangi filter fasilitas di sebelah kiri.
              </p>
              <button
                type="button"
                onClick={() => {
                  setMaxPriceMiliar(3000);
                  setSelectedFacilities([]);
                }}
                className="px-4 py-2 rounded-lg th-btn-primary text-xs font-bold cursor-pointer"
              >
                Reset Semua Filter
              </button>
            </div>
          ) : (
            filteredListings.map((item) => {
              const isSaved = savedIds.includes(item.id);
              const isExpanded = expandedDetailId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      {item.category === 'pesawat' || item.category === 'kereta' ? (
                        <div className="flex items-center gap-4 sm:gap-7">
                          <div>
                            <div className="text-xl sm:text-2xl font-extrabold text-slate-900 font-mono-tabular">
                              {item.departTime}
                            </div>
                            <div className="text-xs font-bold text-slate-500">{item.originCode}</div>
                          </div>

                          <div className="flex-1 max-w-[175px] text-center">
                            <div className="text-[11px] font-medium text-slate-500">
                              {item.duration}
                            </div>
                            <div className="relative my-1.5 h-px bg-slate-300">
                              {item.category === 'kereta' ? (
                                <TrainFront className="w-3.5 h-3.5 text-[var(--th-primary)] absolute left-1/2 -translate-x-1/2 -top-1.5 bg-white px-0.5" />
                              ) : (
                                <Plane className="w-3.5 h-3.5 text-[var(--th-primary)] absolute left-1/2 -translate-x-1/2 -top-1.5 bg-white px-0.5" />
                              )}
                            </div>
                            <div className="text-[11px] font-semibold text-slate-500 truncate">
                              {item.transitLabel}
                            </div>
                          </div>

                          <div>
                            <div className="flex items-baseline gap-1">
                              <span className="text-xl sm:text-2xl font-extrabold text-slate-900 font-mono-tabular">
                                {item.arriveTime}
                              </span>
                              {item.arrivalDayOffset > 0 && (
                                <span className="text-[11px] font-bold text-rose-600">
                                  +{item.arrivalDayOffset}h
                                </span>
                              )}
                            </div>
                            <div className="text-xs font-bold text-slate-500">
                              {item.destinationCode}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <div className="text-xs font-semibold text-slate-500">
                            {item.departTime} · {item.duration} · {item.transitLabel}
                          </div>
                          <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mt-1">
                            {item.title}
                          </h3>
                          <p className="text-xs text-slate-600 mt-0.5">{item.subtitle}</p>
                        </div>
                      )}

                      {/* Airline & LHAU flight number line */}
                      <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-600">
                        <span className="flex items-center gap-2 font-bold text-slate-800">
                          <span
                            className="px-1.5 h-6 rounded-md text-white text-[10px] font-extrabold font-mono-tabular flex items-center justify-center shrink-0"
                            style={{ backgroundColor: item.providerColor }}
                          >
                            {item.providerCode}
                          </span>
                          <span>{item.providerName}</span>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular font-bold text-slate-700">
                          {item.flightNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.aircraftType}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.baggage}</span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                            {item.promoTag}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                            <ShieldCheck className="w-3.5 h-3.5 text-[var(--th-primary)]" />
                            {item.guaranteeTag}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedDetailId(isExpanded ? null : item.id)
                          }
                          className="text-xs font-bold text-[var(--th-primary)] flex items-center gap-1 hover:underline cursor-pointer"
                        >
                          <span>
                            {isExpanded
                              ? 'Tutup Detail'
                              : item.category === 'kereta'
                                ? 'Detail Kereta & Stasiun'
                                : item.category === 'yacht'
                                  ? 'Detail Yacht & Dermaga'
                                  : item.category === 'hotel'
                                    ? 'Detail Hotel & Driver'
                                    : 'Detail Penerbangan & Info'}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="sm:text-right flex sm:flex-col items-center sm:items-end justify-between gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 sm:border-l border-slate-100 sm:pl-5 shrink-0">
                      <div>
                        <div className="text-[11px] text-slate-500">
                          Total ({searchParams.passengers} orang)
                        </div>
                        <div className="text-base sm:text-lg font-extrabold text-[var(--th-primary)] font-mono-tabular">
                          {formatMiliarToRupiah(item.priceMiliar * searchParams.passengers)}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {formatMiliarToRupiah(item.priceMiliar)} / orang
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onToggleSaveItem({
                              id: item.id,
                              title: item.title,
                              subtitle: `${item.providerName} · ${item.cabinClass}`,
                              location: `${item.originCode} → ${item.destinationCode}`,
                              priceMiliar: item.priceMiliar,
                              category: item.category,
                              image: item.image,
                            })
                          }
                          aria-label="Simpan ke wishlist"
                          className={`min-h-[42px] w-11 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                            isSaved
                              ? 'border-[var(--th-cta)] bg-orange-50 text-[var(--th-cta)]'
                              : 'border-slate-300 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {isSaved ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => onSelectListing(item)}
                          className="min-h-[42px] px-6 rounded-xl th-btn-cta font-bold text-sm shadow-sm transition-transform active:scale-[0.98] cursor-pointer whitespace-nowrap"
                        >
                          Pilih
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Expandable Realistic + Comedy Flight Details Panel */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-slate-50/70 rounded-xl p-4">
                      <div className="space-y-2">
                        <div className="font-extrabold text-slate-900">
                          {item.category === 'kereta'
                            ? `Rincian Rute & Stasiun (${item.flightNumber})`
                            : item.category === 'yacht'
                              ? `Rincian Pelayaran & Dermaga (${item.flightNumber})`
                              : item.category === 'hotel'
                                ? `Rincian Jemputan Driver & Hotel (${item.flightNumber})`
                                : `Rincian Rute & Terminal (${item.flightNumber})`}
                        </div>
                        <div className="text-slate-700">
                          <span className="font-semibold">Berangkat:</span> {item.departTime} ·{' '}
                          {originCity.airport} ({item.originTerminal})
                        </div>
                        <div className="text-slate-700">
                          <span className="font-semibold">Tiba:</span> {item.arriveTime}
                          {item.arrivalDayOffset > 0 ? ' (+1 hari)' : ''} · {destCity.airport} (
                          {item.destinationTerminal})
                        </div>
                        <div className="text-slate-600">
                          <span className="font-semibold">Info Transit:</span> {item.transitDetail}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="font-extrabold text-slate-900">
                          Kabin, Bagasi & Catatan Hiburan
                        </div>
                        <div className="flex items-start gap-2 text-slate-700">
                          <Luggage className="w-3.5 h-3.5 text-[var(--th-primary)] shrink-0 mt-0.5" />
                          <span>
                            {item.cabinBaggage} · {item.checkedBaggage} · Armada {item.aircraftType}
                          </span>
                        </div>
                        <div className="flex items-start gap-2 text-slate-700">
                          <Utensils className="w-3.5 h-3.5 text-[var(--th-cta)] shrink-0 mt-0.5" />
                          <span>{item.mealNote}</span>
                        </div>
                        <div className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-amber-900 font-medium">
                          Catatan Parodi: {item.comedyNote}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-end lg:hidden">
          <div className="w-full bg-white rounded-t-3xl p-5 max-h-[82vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
              <h3 className="text-base font-extrabold text-slate-900">Filter Pencarian</h3>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {FilterPanel}
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="mt-6 w-full min-h-[46px] rounded-xl th-btn-primary font-bold text-sm cursor-pointer"
            >
              Terapkan Filter ({filteredListings.length} hasil)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
