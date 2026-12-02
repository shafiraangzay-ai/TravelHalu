import React, { useState } from 'react';
import {
  Bookmark,
  Briefcase,
  FileText,
  Home,
  MessageCircle,
  Palette,
  User,
  Wallet,
} from 'lucide-react';
import { THEME_OPTIONS } from '../data/travelData';
import { MainTab, ThemeKey } from '../types';
import { formatTriliunBalance } from '../utils/formatters';

interface HeaderNavProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
  onJumpToPromo: () => void;
  onOpenAgentChat: () => void;
  theme: ThemeKey;
  onChangeTheme: (theme: ThemeKey) => void;
  balanceTriliun: number;
  bookingsCount: number;
  savedCount: number;
}

export const TravelHaluLogo: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M27.5 5.5C22.2 6.3 17.6 9.5 14.5 13.7L5.6 10.6L3.2 12.8L10.7 17.7L8.1 22.1L4.4 21.8L3 23.4L8.4 25.3L10.3 30.7L11.9 29.3L11.6 25.6L16 23L20.9 30.5L23.1 28.1L20 19.2C24.2 16.1 27.4 11.5 28.2 6.2L27.5 5.5Z"
      fill="currentColor"
    />
  </svg>
);

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeTab,
  onSelectTab,
  onJumpToPromo,
  onOpenAgentChat,
  theme,
  onChangeTheme,
  balanceTriliun,
  bookingsCount,
  savedCount,
}) => {
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const currentTheme = THEME_OPTIONS.find((t) => t.id === theme) ?? THEME_OPTIONS[0];

  return (
    <>
      <div className="bg-slate-900 text-slate-100 text-[11px] sm:text-xs py-1.5 px-3 text-center font-medium">
        Traveling saja di imajinasi mu, semuanya di aplikasi ini hanya untuk haluan ya!
      </div>

      <header className="sticky top-0 z-30 th-header-gradient text-white shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onSelectTab('awal')}
            className="flex items-center gap-2 text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded-lg py-1"
          >
            <TravelHaluLogo className="w-6 h-6 sm:w-7 sm:h-7 text-amber-300" />
            <span className="text-base sm:text-xl font-extrabold tracking-tight">TravelHalu</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-white/90">
            <button
              type="button"
              onClick={() => onSelectTab('awal')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                activeTab === 'awal'
                  ? 'border-amber-300 text-white'
                  : 'border-transparent hover:text-white'
              }`}
            >
              Awal
            </button>
            <button
              type="button"
              onClick={onJumpToPromo}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-white transition-colors cursor-pointer"
            >
              Promo Halu
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('jasa')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                activeTab === 'jasa'
                  ? 'border-amber-300 text-white'
                  : 'border-transparent hover:text-white'
              }`}
            >
              Jasa
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('pesanan')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                activeTab === 'pesanan'
                  ? 'border-amber-300 text-white'
                  : 'border-transparent hover:text-white'
              }`}
            >
              Cek Pesanan {bookingsCount > 0 ? `(${bookingsCount})` : ''}
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('simpan')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                activeTab === 'simpan'
                  ? 'border-amber-300 text-white'
                  : 'border-transparent hover:text-white'
              }`}
            >
              Simpan {savedCount > 0 ? `(${savedCount})` : ''}
            </button>
          </nav>

          {/* Right Actions: Saldo + Square Chat Icon + Square Theme Box */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelectTab('akun')}
              className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 transition-colors px-2.5 sm:px-3 h-9 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              title="Buka Akun Orang Kaya & Isi Saldo"
            >
              <Wallet className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span className="hidden md:inline text-white/85">Saldo:</span>
              <span className="font-mono-tabular font-bold text-amber-200">
                {formatTriliunBalance(balanceTriliun)}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenAgentChat}
              className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 transition-colors flex items-center justify-center shrink-0 cursor-pointer"
              title="Info & Dialog Agen TravelHalu"
              aria-label="Info Agen TravelHalu"
            >
              <MessageCircle className="w-4 h-4 text-amber-200" />
            </button>

            {/* Square 1:1 Theme Switcher Button */}
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => setThemeMenuOpen((prev) => !prev)}
                className="w-9 h-9 rounded-lg bg-white text-slate-900 hover:bg-slate-100 transition-colors flex items-center justify-center shadow-sm cursor-pointer relative"
                aria-expanded={themeMenuOpen}
                aria-label="Ganti Tema Warna"
                title={`Ganti Tema Warna (${currentTheme.name})`}
              >
                <Palette className="w-4 h-4 text-[var(--th-primary)]" />
                <span
                  className="absolute bottom-1 right-1 w-2 h-2 rounded-xs border border-white"
                  style={{ backgroundColor: currentTheme.swatch }}
                />
              </button>

              {themeMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setThemeMenuOpen(false)}
                    aria-hidden="true"
                  />
                  <div className="absolute right-0 mt-2 w-60 rounded-xl bg-white text-slate-900 shadow-xl border border-slate-200 p-2 z-50">
                    <div className="px-3 py-1.5 text-[11px] font-bold text-slate-500 border-b border-slate-100 mb-1">
                      Ganti Tema Warna
                    </div>
                    {THEME_OPTIONS.map((t) => {
                      const active = t.id === theme;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            onChangeTheme(t.id);
                            setThemeMenuOpen(false);
                          }}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                            active ? 'bg-slate-100 font-bold' : 'hover:bg-slate-50'
                          }`}
                        >
                          <span
                            className="w-5 h-5 rounded-md shrink-0 border border-black/10"
                            style={{ backgroundColor: t.swatch }}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold text-slate-900 truncate">{t.name}</div>
                            <div className="text-[11px] text-slate-500 truncate">{t.desc}</div>
                          </div>
                          {active && (
                            <span className="text-[11px] font-bold text-[var(--th-primary)]">Aktif</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Tab Bar */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-5 h-16"
        aria-label="Navigasi utama"
      >
        {[
          { id: 'awal' as MainTab, label: 'Awal', icon: Home },
          { id: 'jasa' as MainTab, label: 'Jasa', icon: Briefcase },
          { id: 'pesanan' as MainTab, label: 'Pesanan', icon: FileText, count: bookingsCount },
          { id: 'simpan' as MainTab, label: 'Simpan', icon: Bookmark, count: savedCount },
          { id: 'akun' as MainTab, label: 'Akun Saya', icon: User },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] cursor-pointer transition-colors ${
                isActive ? 'text-[var(--th-primary)] font-bold' : 'text-slate-500 font-medium'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.4 : 1.8} />
                {item.count !== undefined && item.count > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[var(--th-cta)] text-white text-[10px] font-bold flex items-center justify-center">
                    {item.count}
                  </span>
                )}
              </div>
              <span className="text-[11px] tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
