import React, { useEffect, useRef, useState } from 'react';
import { AgentChatDrawer } from './components/AgentChatDrawer';
import { CheckoutPaymentView } from './components/CheckoutPaymentView';
import { ConciergeCallModal } from './components/ConciergeCallModal';
import { ETicketView } from './components/ETicketView';
import { HeaderNav, TravelHaluLogo } from './components/HeaderNav';
import { HomeView } from './components/HomeView';
import { SearchResultsView } from './components/SearchResultsView';
import {
  AkunView,
  JasaView,
  PesananView,
  SimpanView,
} from './components/SecondaryTabsView';
import { ServiceContractView } from './components/ServiceContractView';
import { WelcomeModal } from './components/WelcomeModal';
import { THEME_OPTIONS, getConciergeCallScript } from './data/travelData';
import {
  AppScreen,
  AppSettings,
  BookingTicket,
  JasaSultanItem,
  MainTab,
  SavedItem,
  SavedPlan,
  SearchParams,
  ServiceContract,
  ThemeKey,
  TravelListing,
} from './types';

const DEFAULT_SETTINGS: AppSettings = {
  profileName: 'Orang Kaya',
  autoVipCall: true,
  vipSoundEnabled: true,
};

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeKey>(() => {
    const saved = loadStorage<string>('travelhalu_theme', 'biru-healing');
    if (
      saved === 'biru-traveloka' ||
      saved === 'diamond-minecraft' ||
      saved === 'biru-travelalu'
    ) {
      return 'biru-healing';
    }
    return (saved as ThemeKey) || 'biru-healing';
  });
  const [showWelcome, setShowWelcome] = useState<boolean>(true);

  const [activeTab, setActiveTab] = useState<MainTab>('awal');
  const [screen, setScreen] = useState<AppScreen>('home');

  const [balanceTriliun, setBalanceTriliun] = useState<number>(() =>
    loadStorage<number>('travelhalu_balance', 999)
  );
  const [bookings, setBookings] = useState<BookingTicket[]>(() =>
    loadStorage<BookingTicket[]>('travelhalu_bookings', [])
  );
  const [contracts, setContracts] = useState<ServiceContract[]>(() =>
    loadStorage<ServiceContract[]>('travelhalu_contracts', [])
  );
  const [savedItems, setSavedItems] = useState<SavedItem[]>(() =>
    loadStorage<SavedItem[]>('travelhalu_saved', [])
  );
  const [plans, setPlans] = useState<SavedPlan[]>(() =>
    loadStorage<SavedPlan[]>('travelhalu_plans', [])
  );
  const [claimedPromos, setClaimedPromos] = useState<string[]>(() =>
    loadStorage<string[]>('travelhalu_promos', [])
  );
  const [appSettings, setAppSettings] = useState<AppSettings>(() => {
    const saved = loadStorage<AppSettings>('travelhalu_settings', DEFAULT_SETTINGS);
    return { ...DEFAULT_SETTINGS, ...saved, profileName: 'Orang Kaya' };
  });

  const [searchParams, setSearchParams] = useState<SearchParams>({
    category: 'pesawat',
    originCode: 'CGK',
    destinationCode: 'CDG',
    date: '2026-12-14',
    passengers: 1,
  });

  const [selectedListing, setSelectedListing] = useState<TravelListing | null>(null);
  const [selectedJasa, setSelectedJasa] = useState<JasaSultanItem | null>(null);
  const [activeTicket, setActiveTicket] = useState<BookingTicket | null>(null);
  const [activeContract, setActiveContract] = useState<ServiceContract | null>(null);
  const [conciergeCallOpen, setConciergeCallOpen] = useState(false);
  const [agentChatOpen, setAgentChatOpen] = useState(false);

  const promoSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('travelhalu_theme', JSON.stringify(theme));
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('travelhalu_balance', JSON.stringify(balanceTriliun));
    } catch {
      // ignore
    }
  }, [balanceTriliun]);

  useEffect(() => {
    try {
      localStorage.setItem('travelhalu_bookings', JSON.stringify(bookings));
    } catch {
      // ignore
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem('travelhalu_contracts', JSON.stringify(contracts));
    } catch {
      // ignore
    }
  }, [contracts]);

  useEffect(() => {
    try {
      localStorage.setItem('travelhalu_saved', JSON.stringify(savedItems));
    } catch {
      // ignore
    }
  }, [savedItems]);

  useEffect(() => {
    try {
      localStorage.setItem('travelhalu_plans', JSON.stringify(plans));
    } catch {
      // ignore
    }
  }, [plans]);

  useEffect(() => {
    try {
      localStorage.setItem('travelhalu_promos', JSON.stringify(claimedPromos));
    } catch {
      // ignore
    }
  }, [claimedPromos]);

  useEffect(() => {
    try {
      localStorage.setItem('travelhalu_settings', JSON.stringify(appSettings));
    } catch {
      // ignore
    }
  }, [appSettings]);

  // Automatically trigger VIP Travel Concierge incoming call 2 seconds after landing on a new E-Ticket or Service Contract
  useEffect(() => {
    if (!appSettings.autoVipCall) return;

    if (screen === 'eticket' && activeTicket?.isNewBooking) {
      const timer = window.setTimeout(() => {
        setConciergeCallOpen(true);
        setActiveTicket((prev) => (prev ? { ...prev, isNewBooking: false } : null));
      }, 2000);
      return () => window.clearTimeout(timer);
    }

    if (screen === 'contract' && activeContract?.isNewBooking) {
      const timer = window.setTimeout(() => {
        setConciergeCallOpen(true);
        setActiveContract((prev) => (prev ? { ...prev, isNewBooking: false } : null));
      }, 2000);
      return () => window.clearTimeout(timer);
    }
  }, [screen, activeTicket, activeContract, appSettings.autoVipCall]);

  const handleCloseWelcome = () => {
    setShowWelcome(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTab = (tab: MainTab) => {
    setActiveTab(tab);
    if (tab === 'awal') {
      setScreen('home');
    }
    scrollToTop();
  };

  const handleJumpToPromo = () => {
    setActiveTab('awal');
    setScreen('home');
    window.setTimeout(() => {
      promoSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleExecuteSearch = (params: SearchParams) => {
    setSearchParams(params);
    setActiveTab('awal');
    setScreen('results');
    scrollToTop();
  };

  const handleSelectListing = (listing: TravelListing) => {
    setSelectedListing(listing);
    setSelectedJasa(null);
    setActiveTab('awal');
    setScreen('checkout');
    scrollToTop();
  };

  const handleSelectJasa = (jasa: JasaSultanItem) => {
    setSelectedJasa(jasa);
    setSelectedListing(null);
    setActiveTab('awal');
    setScreen('jasa-checkout');
    scrollToTop();
  };

  const handleCompleteTravelPayment = (ticket: BookingTicket, deductedTriliun: number) => {
    if (deductedTriliun > 0) {
      setBalanceTriliun((prev) => Math.max(0, Number((prev - deductedTriliun).toFixed(6))));
    }
    setBookings((prev) => [ticket, ...prev]);
    setActiveTicket(ticket);
    setActiveContract(null);
    setActiveTab('awal');
    setScreen('eticket');
    scrollToTop();
  };

  const handleCompleteJasaPayment = (contract: ServiceContract, deductedTriliun: number) => {
    if (deductedTriliun > 0) {
      setBalanceTriliun((prev) => Math.max(0, Number((prev - deductedTriliun).toFixed(6))));
    }
    setContracts((prev) => [contract, ...prev]);
    setActiveContract(contract);
    setActiveTicket(null);
    setActiveTab('awal');
    setScreen('contract');
    scrollToTop();
  };

  const handleToggleSaveItem = (item: Omit<SavedItem, 'savedAt'>) => {
    setSavedItems((prev) => {
      const exists = prev.some((s) => s.id === item.id);
      if (exists) {
        return prev.filter((s) => s.id !== item.id);
      }
      return [{ ...item, savedAt: new Date().toISOString() }, ...prev];
    });
  };

  const handleCreatePlan = (plan: Omit<SavedPlan, 'id' | 'createdAt'>) => {
    setPlans((prev) => [
      {
        ...plan,
        id: `plan-${Date.now()}`,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  const handleResetBalanceZero = () => {
    setBalanceTriliun(0);
  };

  const handleClearOrders = () => {
    setBookings([]);
    setContracts([]);
    setActiveTicket(null);
    setActiveContract(null);
    try {
      localStorage.removeItem('travelhalu_bookings');
      localStorage.removeItem('travelhalu_contracts');
    } catch {
      // ignore
    }
  };

  const handleClearSavedAndPlans = () => {
    setSavedItems([]);
    setPlans([]);
    try {
      localStorage.removeItem('travelhalu_saved');
      localStorage.removeItem('travelhalu_plans');
    } catch {
      // ignore
    }
  };

  const handleResetPromos = () => {
    setClaimedPromos([]);
    try {
      localStorage.removeItem('travelhalu_promos');
    } catch {
      // ignore
    }
  };

  const handleReopenWelcome = () => {
    setShowWelcome(true);
  };

  const handleResetAllAppData = () => {
    setBookings([]);
    setContracts([]);
    setSavedItems([]);
    setPlans([]);
    setClaimedPromos([]);
    setActiveTicket(null);
    setActiveContract(null);
    setSelectedListing(null);
    setSelectedJasa(null);
    setBalanceTriliun(0);
    setTheme('biru-healing');
    setAppSettings(DEFAULT_SETTINGS);
    setSearchParams({
      category: 'pesawat',
      originCode: 'CGK',
      destinationCode: 'CDG',
      date: '2026-12-14',
      passengers: 1,
    });
    try {
      localStorage.setItem('travelhalu_balance', '0');
      localStorage.removeItem('travelhalu_bookings');
      localStorage.removeItem('travelhalu_contracts');
      localStorage.removeItem('travelhalu_saved');
      localStorage.removeItem('travelhalu_plans');
      localStorage.removeItem('travelhalu_promos');
      localStorage.removeItem('travelhalu_recent_origins');
      localStorage.removeItem('travelhalu_recent_dests');
      localStorage.removeItem('travelhalu_welcomed');
    } catch {
      // ignore
    }
  };

  const activeThemeSwatch = THEME_OPTIONS.find((t) => t.id === theme)?.swatch ?? '#0194F3';
  const savedIds = savedItems.map((s) => s.id);
  const totalOrdersCount = bookings.length + contracts.length;

  // Dynamic Concierge Call script based on active view/document
  const callClientName =
    screen === 'contract' && activeContract
      ? activeContract.clientName
      : activeTicket?.passengerName ?? appSettings.profileName;

  const callScript =
    screen === 'contract' && activeContract
      ? getConciergeCallScript({
          type: 'contract',
          category: 'jasa',
          clientName: activeContract.clientName,
          providerName: activeContract.companyName,
          destinationOrLocation: activeContract.assignmentLocation,
        })
      : getConciergeCallScript({
          type: 'ticket',
          category: activeTicket?.category ?? searchParams.category,
          clientName: activeTicket?.passengerName ?? 'Orang Kaya',
          providerName: activeTicket?.providerName ?? 'Mitra TravelHalu',
          destinationOrLocation: activeTicket?.destinationName ?? 'Paris',
        });

  const callSubtitle =
    screen === 'contract' && activeContract
      ? activeContract.companyName
      : activeTicket?.providerName ?? '+62 888-TRAVELHALU';

  const renderMainContent = () => {
    if (activeTab === 'jasa') {
      return (
        <JasaView
          onSelectJasa={handleSelectJasa}
          onToggleSaveItem={handleToggleSaveItem}
          savedIds={savedIds}
        />
      );
    }

    if (activeTab === 'pesanan') {
      return (
        <PesananView
          bookings={bookings}
          contracts={contracts}
          onOpenTicket={(ticket) => {
            setActiveTicket({ ...ticket, isNewBooking: false });
            setActiveContract(null);
            setActiveTab('awal');
            setScreen('eticket');
            scrollToTop();
          }}
          onOpenContract={(contract) => {
            setActiveContract({ ...contract, isNewBooking: false });
            setActiveTicket(null);
            setActiveTab('awal');
            setScreen('contract');
            scrollToTop();
          }}
          onGoExplore={() => handleSelectTab('awal')}
        />
      );
    }

    if (activeTab === 'simpan') {
      return (
        <SimpanView
          savedItems={savedItems}
          plans={plans}
          onRemoveSavedItem={(id) =>
            setSavedItems((prev) => prev.filter((item) => item.id !== id))
          }
          onCreatePlan={handleCreatePlan}
          onDeletePlan={(id) => setPlans((prev) => prev.filter((p) => p.id !== id))}
          onQuickSearchDest={(destCode) =>
            handleExecuteSearch({
              ...searchParams,
              category: 'pesawat',
              destinationCode: destCode,
            })
          }
        />
      );
    }

    if (activeTab === 'akun') {
      return (
        <AkunView
          balanceTriliun={balanceTriliun}
          onTopUpBalance={(amt) => setBalanceTriliun((prev) => prev + amt)}
          theme={theme}
          onChangeTheme={setTheme}
          bookingsCount={totalOrdersCount}
          ticketsCount={bookings.length}
          contractsCount={contracts.length}
          savedCount={savedItems.length}
          plansCount={plans.length}
          claimedPromosCount={claimedPromos.length}
          settings={appSettings}
          onUpdateSettings={(next) =>
            setAppSettings({ ...next, profileName: 'Orang Kaya' })
          }
          onResetBalanceZero={handleResetBalanceZero}
          onClearOrders={handleClearOrders}
          onClearSavedAndPlans={handleClearSavedAndPlans}
          onResetPromos={handleResetPromos}
          onResetAllAppData={handleResetAllAppData}
          onReopenWelcome={handleReopenWelcome}
        />
      );
    }

    if (screen === 'results') {
      return (
        <SearchResultsView
          searchParams={searchParams}
          onBackHome={() => {
            setScreen('home');
            scrollToTop();
          }}
          onSelectListing={handleSelectListing}
          onOpenAgentChat={() => setAgentChatOpen(true)}
          onToggleSaveItem={handleToggleSaveItem}
          savedIds={savedIds}
        />
      );
    }

    if ((screen === 'checkout' || screen === 'payment') && selectedListing) {
      return (
        <CheckoutPaymentView
          mode="travel"
          step={screen === 'checkout' ? 'checkout' : 'payment'}
          listing={selectedListing}
          searchParams={searchParams}
          balanceTriliun={balanceTriliun}
          defaultClientName={appSettings.profileName}
          onBack={() => {
            setScreen(screen === 'payment' ? 'checkout' : 'results');
            scrollToTop();
          }}
          onProceedToPayment={() => {
            setScreen('payment');
            scrollToTop();
          }}
          onCompleteTravelPayment={handleCompleteTravelPayment}
          onCompleteJasaPayment={handleCompleteJasaPayment}
          onGoToAkun={() => handleSelectTab('akun')}
        />
      );
    }

    if ((screen === 'jasa-checkout' || screen === 'jasa-payment') && selectedJasa) {
      return (
        <CheckoutPaymentView
          mode="jasa"
          step={screen === 'jasa-checkout' ? 'checkout' : 'payment'}
          jasaItem={selectedJasa}
          searchParams={searchParams}
          balanceTriliun={balanceTriliun}
          defaultClientName={appSettings.profileName}
          onBack={() => {
            if (screen === 'jasa-payment') {
              setScreen('jasa-checkout');
            } else {
              setActiveTab('jasa');
            }
            scrollToTop();
          }}
          onProceedToPayment={() => {
            setScreen('jasa-payment');
            scrollToTop();
          }}
          onCompleteTravelPayment={handleCompleteTravelPayment}
          onCompleteJasaPayment={handleCompleteJasaPayment}
          onGoToAkun={() => handleSelectTab('akun')}
        />
      );
    }

    if (screen === 'eticket' && activeTicket) {
      return (
        <ETicketView
          ticket={activeTicket}
          primaryHex={activeThemeSwatch}
          onBackToOrders={() => handleSelectTab('pesanan')}
          onTriggerConciergeCall={() => setConciergeCallOpen(true)}
          onOpenAgentChat={() => setAgentChatOpen(true)}
        />
      );
    }

    if (screen === 'contract' && activeContract) {
      return (
        <ServiceContractView
          contract={activeContract}
          primaryHex={activeThemeSwatch}
          onBackToOrders={() => handleSelectTab('pesanan')}
          onTriggerConciergeCall={() => setConciergeCallOpen(true)}
          onOpenAgentChat={() => setAgentChatOpen(true)}
        />
      );
    }

    return (
      <HomeView
        searchParams={searchParams}
        onUpdateSearch={setSearchParams}
        onExecuteSearch={handleExecuteSearch}
        onNavigateTab={handleSelectTab}
        onOpenAgentChat={() => setAgentChatOpen(true)}
        balanceTriliun={balanceTriliun}
        profileName={appSettings.profileName}
        onToggleSaveItem={handleToggleSaveItem}
        savedIds={savedIds}
        claimedPromos={claimedPromos}
        onClaimPromo={(code) =>
          setClaimedPromos((prev) => (prev.includes(code) ? prev : [...prev, code]))
        }
        promoSectionRef={promoSectionRef}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <HeaderNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onJumpToPromo={handleJumpToPromo}
        onOpenAgentChat={() => setAgentChatOpen(true)}
        theme={theme}
        onChangeTheme={setTheme}
        balanceTriliun={balanceTriliun}
        bookingsCount={totalOrdersCount}
        savedCount={savedItems.length}
      />

      <main className="flex-1">{renderMainContent()}</main>

      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pb-20 lg:pb-8 pt-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-white font-extrabold text-lg">
              <TravelHaluLogo className="w-5 h-5 text-amber-300" />
              <span>TravelHalu</span>
            </div>
            <p className="text-xs text-slate-400">
              Wujudkan Liburan Sultan Tanpa Batas Saldo · Parodi Agen Perjalanan Mewah
            </p>
          </div>

          <div className="text-xs text-slate-400 max-w-xl md:text-right leading-relaxed">
            <p className="text-slate-200 font-semibold">
              Dokumen ini adalah e-ticket simulasi dari TravelHalu. Tidak berlaku untuk penerbangan atau check-in sungguhan.
            </p>
            <p className="mt-1">
              © 2026 TravelHalu Entertainment Simulation. Seluruh harga, saldo triliunan, dan nama perusahaan bersifat parodi fiktif.
            </p>
          </div>
        </div>
      </footer>

      <WelcomeModal isOpen={showWelcome} onClose={handleCloseWelcome} />

      <AgentChatDrawer
        isOpen={agentChatOpen}
        onClose={() => setAgentChatOpen(false)}
        searchParams={searchParams}
        latestTicket={activeTicket ?? bookings[0] ?? null}
        latestContract={activeContract ?? contracts[0] ?? null}
      />

      <ConciergeCallModal
        isOpen={conciergeCallOpen}
        clientName={callClientName}
        scriptText={callScript}
        callerSubtitle={callSubtitle}
        soundEnabled={appSettings.vipSoundEnabled}
        onClose={() => setConciergeCallOpen(false)}
      />
    </div>
  );
}
