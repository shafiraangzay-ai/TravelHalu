import React, { useMemo, useState } from 'react';
import {
  Anchor,
  Building2,
  Car,
  CheckCircle2,
  Clock,
  Globe2,
  MapPin,
  Plane,
  Search,
  Sparkles,
  TrainFront,
  X,
} from 'lucide-react';
import { CityOption, SearchCategory } from '../types';

interface LocationPickerModalProps {
  isOpen: boolean;
  mode: 'origin' | 'destination';
  category?: SearchCategory;
  cities: CityOption[];
  selectedCode: string;
  recentCodes: string[];
  onSelect: (city: CityOption) => void;
  onClose: () => void;
}

export const LocationPickerModal: React.FC<LocationPickerModalProps> = ({
  isOpen,
  mode,
  category = 'pesawat',
  cities,
  selectedCode,
  recentCodes,
  onSelect,
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<'semua' | 'internasional' | 'indonesia'>('semua');

  const isDestination = mode === 'destination';
  const showRegionTabs = isDestination;

  const isYacht = category === 'yacht';
  const isHotel = category === 'hotel';
  const isTrain = category === 'kereta';

  const modalTitle = isYacht
    ? isDestination
      ? 'Pilih Dermaga & Perairan Tujuan'
      : 'Pilih Dermaga Keberangkatan'
    : isHotel
      ? isDestination
        ? 'Pilih Kota & Kawasan Hotel Tujuan'
        : 'Pilih Kota Penjemputan Driver'
      : isTrain
        ? isDestination
          ? 'Pilih Stasiun & Rute Tujuan'
          : 'Pilih Stasiun Keberangkatan'
        : isDestination
          ? 'Pilih Tujuan Liburan Mewah'
          : 'Pilih Kota Keberangkatan';

  const modalSubtitle = isYacht
    ? isDestination
      ? 'Pilih pelabuhan marina & teluk eksklusif untuk rute pelayaran superyacht'
      : 'Pilih dermaga atau pelabuhan tempat yacht bersandar'
    : isHotel
      ? isDestination
        ? 'Pilih kawasan hotel & resor bintang lima lengkap antar-jemput driver pribadi'
        : 'Pilih kota asal agar driver pribadi menjemput Anda langsung tanpa capek-capek'
      : isTrain
        ? isDestination
          ? 'Pilih stasiun tujuan kereta cepat & panoramic mewah Indonesia hingga dunia'
          : 'Pilih stasiun keberangkatan kereta Sultan di Indonesia'
        : isDestination
          ? 'Semua destinasi nyata dunia & Indonesia dengan bandara parodi eksklusif'
          : 'Pilih bandara keberangkatan awal Anda di Indonesia';

  const searchPlaceholder = isYacht
    ? 'Cari nama dermaga, pulau, teluk, atau kode pier (ANC, MCO, KMD)...'
    : isHotel
      ? isDestination
        ? 'Cari kota, kawasan resor, atau kode area hotel...'
        : 'Cari kota atau titik penjemputan driver pribadi...'
      : isTrain
        ? 'Cari stasiun, rute kereta, atau kode stasiun (GMR, ZRM)...'
        : isDestination
          ? 'Cari kota, negara, kode IATA (CDG), atau bandara...'
          : 'Cari kota atau bandara keberangkatan (misal: CGK, Jakarta)...';

  const popularHeading = isYacht
    ? isDestination
      ? 'Dermaga & Perairan Populer'
      : 'Dermaga Keberangkatan Utama'
    : isHotel
      ? isDestination
        ? 'Kawasan Hotel Populer'
        : 'Titik Jemput Driver Populer'
      : isTrain
        ? isDestination
          ? 'Rute Kereta Populer'
          : 'Stasiun Utama'
        : isDestination
          ? 'Destinasi Populer Pilihan Warga'
          : 'Bandara Utama';

  const listHeading = isYacht
    ? isDestination
      ? `Daftar Dermaga Tujuan (${cities.length})`
      : `Daftar Dermaga Asal (${cities.length})`
    : isHotel
      ? isDestination
        ? `Daftar Kawasan Hotel (${cities.length})`
        : `Daftar Titik Jemput Driver (${cities.length})`
      : isTrain
        ? isDestination
          ? `Daftar Stasiun Tujuan (${cities.length})`
          : `Daftar Stasiun Keberangkatan (${cities.length})`
        : isDestination
          ? `Daftar Destinasi (${cities.length})`
          : `Daftar Kota Keberangkatan (${cities.length})`;

  const codeColumnLabel = isYacht
    ? 'Kode Dermaga'
    : isHotel
      ? 'Kode Area'
      : isTrain
        ? 'Kode Stasiun'
        : 'Kode Bandara';

  const recentCities = useMemo(() => {
    return recentCodes
      .map((code) => cities.find((c) => c.code === code))
      .filter((c): c is CityOption => Boolean(c))
      .slice(0, 4);
  }, [cities, recentCodes]);

  const popularCities = useMemo(() => {
    const filtered = cities.filter((c) => {
      if (!c.isPopular) return false;
      if (regionFilter !== 'semua' && c.region !== regionFilter) return false;
      return true;
    });
    return filtered.slice(0, 6);
  }, [cities, regionFilter]);

  const filteredCities = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cities.filter((c) => {
      if (showRegionTabs && regionFilter !== 'semua' && c.region !== regionFilter) {
        return false;
      }
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.airport.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q)
      );
    });
  }, [cities, query, regionFilter, showRegionTabs]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={modalTitle}
    >
      <div className="bg-white w-full h-[94dvh] sm:h-auto sm:max-h-[86vh] sm:max-w-2xl rounded-t-3xl sm:rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        {/* Sticky OTA Picker Header */}
        <div className="th-header-gradient text-white px-4 sm:px-6 pt-4 pb-4 shrink-0 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-extrabold truncate">
                {modalTitle}
              </h2>
              <p className="text-xs text-white/85 truncate">
                {modalSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer"
              aria-label="Tutup pemilih kota"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full min-h-[44px] pl-10 pr-10 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-300 shadow-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="w-8 h-8 rounded-full hover:bg-slate-100 text-slate-500 flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer"
                aria-label="Hapus pencarian"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Region Tabs */}
          {showRegionTabs && (
            <div className="flex items-center gap-1.5 bg-black/15 p-1 rounded-xl">
              {[
                { id: 'semua', label: 'Semua Destinasi' },
                { id: 'internasional', label: 'Dunia Mewah' },
                { id: 'indonesia', label: 'Indonesia Eksklusif' },
              ].map((tab) => {
                const active = regionFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() =>
                      setRegionFilter(tab.id as 'semua' | 'internasional' | 'indonesia')
                    }
                    className={`flex-1 py-2 px-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-white/90 hover:bg-white/10'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
          {/* Quick Pick: Recent + Popular when search is empty */}
          {!query.trim() && (recentCities.length > 0 || popularCities.length > 0) && (
            <div className="p-4 sm:px-6 bg-slate-50/70 space-y-4">
              {recentCities.length > 0 && (
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-500 mb-2">
                    <Clock className="w-3.5 h-3.5 text-[var(--th-primary)]" />
                    <span>Terakhir Dipilih</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {recentCities.map((city) => {
                      const active = city.code === selectedCode;
                      return (
                        <button
                          key={`recent-${city.code}`}
                          type="button"
                          onClick={() => onSelect(city)}
                          className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[var(--th-primary)] bg-[var(--th-primary-soft)]/70'
                              : 'border-slate-200 bg-white hover:border-[var(--th-primary)]/60'
                          }`}
                        >
                          <span className="text-xs font-bold text-slate-900 truncate">
                            {city.name.split('(')[0].trim()}
                          </span>
                          <span className="font-mono-tabular text-[11px] font-extrabold text-[var(--th-primary)] shrink-0">
                            {city.code}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {popularCities.length > 0 && (
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-500 mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>{popularHeading}</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {popularCities.map((city) => {
                      const active = city.code === selectedCode;
                      return (
                        <button
                          key={`pop-${city.code}`}
                          type="button"
                          onClick={() => onSelect(city)}
                          className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[var(--th-primary)] bg-[var(--th-primary-soft)]/70'
                              : 'border-slate-200 bg-white hover:border-[var(--th-primary)]/60'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 truncate">
                              {city.name.split('(')[0].trim()}
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">{city.country}</div>
                          </div>
                          <span className="font-mono-tabular text-xs font-extrabold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded shrink-0">
                            {city.code}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Full Structured City List */}
          <div>
            <div className="px-4 sm:px-6 py-2.5 bg-slate-50 border-b border-slate-100 text-xs font-extrabold text-slate-500 flex items-center justify-between">
              <span>
                {query.trim()
                  ? `Hasil Pencarian (${filteredCities.length})`
                  : listHeading.replace(/\(\d+\)/, `(${filteredCities.length})`)}
              </span>
              <span className="font-mono-tabular">{codeColumnLabel}</span>
            </div>

            {filteredCities.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <Globe2 className="w-9 h-9 text-slate-300 mx-auto" />
                <div className="text-sm font-extrabold text-slate-800">
                  Kota atau bandara tidak ditemukan
                </div>
                <p className="text-xs text-slate-500">
                  Coba kata kunci lain seperti Paris, Tokyo, Bali, Raja Ampat, atau kode IATA seperti CDG.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {filteredCities.map((city) => {
                  const active = city.code === selectedCode;
                  return (
                    <button
                      key={city.code}
                      type="button"
                      onClick={() => onSelect(city)}
                      className={`w-full min-h-[68px] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[var(--th-primary-soft)]/60'
                          : 'bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                            active
                              ? 'bg-[var(--th-primary)] text-white'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {isYacht ? (
                            <Anchor className="w-4 h-4" />
                          ) : isTrain ? (
                            <TrainFront className="w-4 h-4" />
                          ) : isHotel ? (
                            isDestination ? (
                              <Building2 className="w-4 h-4" />
                            ) : (
                              <Car className="w-4 h-4" />
                            )
                          ) : isDestination ? (
                            <MapPin className="w-4 h-4" />
                          ) : (
                            <Plane className="w-4 h-4" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline gap-1.5 flex-wrap">
                            <span className="text-sm font-extrabold text-slate-900">
                              {city.name}
                            </span>
                            <span className="text-xs font-semibold text-slate-500">
                              · {city.country}
                            </span>
                          </div>
                          <div className="text-xs font-medium text-slate-600 truncate mt-0.5">
                            {city.airport}
                          </div>
                          <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                            {city.tagline}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`font-mono-tabular text-xs font-extrabold px-2.5 py-1 rounded-lg border whitespace-nowrap ${
                            active
                              ? 'bg-[var(--th-primary)] text-white border-[var(--th-primary)]'
                              : 'bg-slate-100 text-slate-800 border-slate-200'
                          }`}
                        >
                          {city.code}
                        </span>
                        {active && (
                          <CheckCircle2 className="w-4 h-4 text-[var(--th-primary)] shrink-0" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
