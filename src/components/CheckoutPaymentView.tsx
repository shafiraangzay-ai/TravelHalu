import React, { useMemo, useState } from 'react';
import {
  Anchor,
  Armchair,
  ArrowLeft,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  CreditCard,
  Lock,
  MessageCircle,
  Plane,
  QrCode,
  ShieldAlert,
  Smartphone,
  Sparkles,
  TrainFront,
  UserCheck,
  Wallet,
} from 'lucide-react';
import {
  ADDONS_BY_CATEGORY,
  JASA_ADDONS,
  LOCKED_CUSTOMER_ADDRESS,
  LOCKED_CUSTOMER_EMAIL,
  LOCKED_CUSTOMER_PHONE,
  PAYMENT_METHODS,
  getAgentBriefing,
  getDestinationPool,
  getOriginPool,
  resolveSeatsForPassengers,
} from '../data/travelData';
import {
  BookingDetailItem,
  BookingTicket,
  JasaSultanItem,
  PaymentGroup,
  SearchParams,
  SeatMapMode,
  ServiceContract,
  TravelListing,
} from '../types';
import {
  formatDateId,
  formatMiliarShort,
  formatMiliarToRupiah,
  formatTriliunBalance,
  generateBookingCode,
} from '../utils/formatters';
import { PaymentSimulationModal } from './PaymentSimulationModal';
import { SeatMapModal } from './SeatMapModal';

interface CheckoutPaymentViewProps {
  mode: 'travel' | 'jasa';
  step: 'checkout' | 'payment';
  listing?: TravelListing | null;
  jasaItem?: JasaSultanItem | null;
  searchParams: SearchParams;
  balanceTriliun: number;
  defaultClientName?: string;
  onBack: () => void;
  onProceedToPayment: () => void;
  onCompleteTravelPayment: (ticket: BookingTicket, deductedTriliun: number) => void;
  onCompleteJasaPayment: (contract: ServiceContract, deductedTriliun: number) => void;
  onGoToAkun?: () => void;
}

export const CheckoutPaymentView: React.FC<CheckoutPaymentViewProps> = ({
  mode,
  step,
  listing,
  jasaItem,
  searchParams,
  balanceTriliun,
  defaultClientName = 'Orang Kaya',
  onBack,
  onProceedToPayment,
  onCompleteTravelPayment,
  onCompleteJasaPayment,
  onGoToAkun,
}) => {
  const [clientName, setClientName] = useState(defaultClientName);
  const email = LOCKED_CUSTOMER_EMAIL;
  const phone = LOCKED_CUSTOMER_PHONE;
  const address = LOCKED_CUSTOMER_ADDRESS;

  const [selectedPayId, setSelectedPayId] = useState<string>('kris-pay');
  const [simModalOpen, setSimModalOpen] = useState(false);
  const [formError, setFormError] = useState('');

  // Jasa-specific state
  const assignmentLocation = LOCKED_CUSTOMER_ADDRESS;
  const [startDate, setStartDate] = useState(searchParams.date || '2026-12-14');
  const [durationDaysInput, setDurationDaysInput] = useState('3');
  const effectiveDurationDays = Math.max(1, Math.min(365, parseInt(durationDaysInput, 10) || 1));
  const [specialInstructions, setSpecialInstructions] = useState(
    'Harap hadir tepat waktu dan jaga privasi penuh selama bertugas.'
  );

  // Category-specific travel booking format state
  const defaultCheckIn = searchParams.date || '2026-12-14';
  const computeDefaultCheckOut = (inDate: string) => {
    const dt = new Date(inDate);
    if (Number.isNaN(dt.getTime())) return '2026-12-16';
    dt.setDate(dt.getDate() + 2);
    return dt.toISOString().split('T')[0];
  };

  const activeTravelCategory = listing?.category ?? searchParams.category;
  const originPool = getOriginPool(activeTravelCategory);
  const destPool = getDestinationPool(activeTravelCategory);

  const originCity =
    originPool.find((c) => c.code === (listing?.originCode ?? searchParams.originCode)) ??
    originPool[0];
  const destCity =
    destPool.find(
      (d) => d.code === (listing?.destinationCode ?? searchParams.destinationCode)
    ) ?? destPool[0];

  // Hotel format
  const [hotelCheckIn, setHotelCheckIn] = useState(defaultCheckIn);
  const [hotelCheckOut, setHotelCheckOut] = useState(() => computeDefaultCheckOut(defaultCheckIn));
  const [hotelSuiteType, setHotelSuiteType] = useState('1 Suite Eksekutif (Lantai Tertinggi)');
  const [hotelBedPref, setHotelBedPref] = useState('King Size + Balkon Pemandangan Kota');
  const [hotelCheckInTime, setHotelCheckInTime] = useState('Early Check-in 10:00 · Suhu 18°C');
  const [hotelChauffeur, setHotelChauffeur] = useState('Rolls-Royce Phantom + Driver Pribadi');

  const hotelNights = useMemo(() => {
    const d1 = new Date(hotelCheckIn);
    const d2 = new Date(hotelCheckOut);
    if (Number.isNaN(d1.getTime()) || Number.isNaN(d2.getTime())) return 2;
    const diff = Math.round((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
    return Math.max(1, Math.min(60, diff));
  }, [hotelCheckIn, hotelCheckOut]);

  // Xperience format
  const [xpSession, setXpSession] = useState('Sesi Senja Golden Hour (17:00 – 22:00)');
  const [xpPickupPoint, setXpPickupPoint] = useState(`Helipad Dekat ${LOCKED_CUSTOMER_ADDRESS}`);
  const [xpDocStyle, setXpDocStyle] = useState('Tim Fotografer + Drone Sinematik 4K');

  // Sewa Jet format
  const [jetTakeoffTime, setJetTakeoffTime] = useState('09:00 Pagi (Bisa Mundur Sesuai Mood)');
  const [jetMissionType, setJetMissionType] = useState('Pulang-Pergi (Kru Standby)');
  const [jetFboTerminal, setJetFboTerminal] = useState('Apron FBO VVIP & Karpet Merah');

  // Sewa Yacht format
  const chosenYachtRoute = `${originCity.airport} → ${destCity.airport}`;
  const [yachtMarina, setYachtMarina] = useState(chosenYachtRoute);
  const [yachtDurationDays, setYachtDurationDays] = useState<number>(3);
  const [yachtDeckActivity, setYachtDeckActivity] = useState('Jacuzzi Dek Atas + Jet Ski & BBQ Laut');

  // Kereta Api format
  const [trainCarriageType, setTrainCarriageType] = useState('Gerbong Panoramic Kaca 360°');
  const [trainLoungeAccess, setTrainLoungeAccess] = useState('Karpet Merah Peron + Lounge Teh Melati');
  const [trainDiningMenu, setTrainDiningMenu] = useState('Steik Wagyu A5 & Kopi Luwak Hangat');

  // Pesawat format
  const [flightPassportNo, setFlightPassportNo] = useState('PASPOR-VIP-889900');
  const [flightImmigration, setFlightImmigration] = useState('Fast-Track Imigrasi + Porter Khusus');
  const [flightMealPref, setFlightMealPref] = useState('Menu Chef Michelin + Kaviar Kabin');

  const availableAddons =
    mode === 'jasa'
      ? JASA_ADDONS
      : listing
        ? ADDONS_BY_CATEGORY[listing.category]
        : ADDONS_BY_CATEGORY.pesawat;

  const [selectedAddons, setSelectedAddons] = useState<string[]>(
    availableAddons.length > 0 ? [availableAddons[0].id] : []
  );

  const isTransportSeatCategory =
    mode === 'travel' &&
    (activeTravelCategory === 'pesawat' ||
      activeTravelCategory === 'kereta' ||
      activeTravelCategory === 'jet' ||
      activeTravelCategory === 'yacht');

  const activeSeatMode: SeatMapMode =
    activeTravelCategory === 'kereta'
      ? 'kereta'
      : activeTravelCategory === 'jet'
        ? 'jet'
        : activeTravelCategory === 'yacht'
          ? 'yacht'
          : 'pesawat';

  const [seatModalOpen, setSeatModalOpen] = useState(false);
  const [chosenSeat, setChosenSeat] = useState<string>(() =>
    resolveSeatsForPassengers(
      activeSeatMode,
      searchParams.passengers,
      searchParams.preferredSeat
    )
  );

  const addonsCostMiliar = availableAddons
    .filter((a) => selectedAddons.includes(a.id))
    .reduce((sum, a) => sum + a.priceMiliar, 0);

  const basePriceMiliar =
    mode === 'jasa'
      ? (jasaItem?.priceMiliar ?? 30) * effectiveDurationDays
      : activeTravelCategory === 'hotel'
        ? (listing?.priceMiliar ?? 100) * hotelNights
        : activeTravelCategory === 'yacht'
          ? (listing?.priceMiliar ?? 690) * Math.max(1, Math.round(yachtDurationDays / 2))
          : (listing?.priceMiliar ?? 100) * Math.max(1, searchParams.passengers);

  const totalPriceMiliar = basePriceMiliar + addonsCostMiliar;
  const totalInTriliun = totalPriceMiliar / 1000;

  const selectedMethod =
    PAYMENT_METHODS.find((m) => m.id === selectedPayId) ?? PAYMENT_METHODS[0];
  const isBlackCard = selectedMethod.id === 'blackcard';
  const isBalanceInsufficient = !isBlackCard && balanceTriliun < totalInTriliun;

  const agentBriefing = getAgentBriefing({
    category: mode === 'jasa' ? 'jasa' : (listing?.category ?? 'pesawat'),
    providerName:
      mode === 'jasa'
        ? (jasaItem?.companyName ?? 'Mitra Jasa TravelHalu')
        : (listing?.providerName ?? 'Mitra TravelHalu'),
    destinationName: mode === 'jasa' ? assignmentLocation : destCity.name,
    clientName,
  });

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCheckoutContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) {
      setFormError('Mohon isi Nama Lengkap pemesan terlebih dahulu.');
      return;
    }
    if (mode === 'jasa' && !assignmentLocation.trim()) {
      setFormError('Mohon isi Lokasi Penugasan Jasa.');
      return;
    }
    setFormError('');
    onProceedToPayment();
  };

  const finalizeBooking = () => {
    const chosenAddonNames = availableAddons
      .filter((a) => selectedAddons.includes(a.id))
      .map((a) => a.name);

    const paymentLabel = selectedMethod.name;
    const deduct = isBlackCard ? 0 : totalInTriliun;

    if (mode === 'jasa' && jasaItem) {
      const contract: ServiceContract = {
        id: `ctr-${Date.now()}`,
        contractNumber: `KONTRAK-${generateBookingCode()}`,
        clientName: clientName.trim() || 'Orang Kaya',
        email,
        phone,
        address,
        jasaId: jasaItem.id,
        serviceName: jasaItem.name,
        personName: jasaItem.personName,
        companyName: jasaItem.companyName,
        companyReg: jasaItem.companyReg,
        serviceCategory: jasaItem.category,
        assignmentLocation,
        startDate,
        durationDays: effectiveDurationDays,
        specialInstructions: specialInstructions.trim(),
        serviceScope: jasaItem.serviceScope,
        addons: chosenAddonNames,
        agentBriefing: agentBriefing.message,
        basePriceMiliar,
        addonsPriceMiliar: addonsCostMiliar,
        totalPriceMiliar,
        paymentMethod: paymentLabel,
        createdAt: new Date().toISOString(),
        isNewBooking: true,
      };
      onCompleteJasaPayment(contract, deduct);
      return;
    }

    if (listing) {
      const gates =
        listing.category === 'yacht'
          ? ['Dermaga Marina VVIP 1', 'Pier Utama Sultan', 'Helipad Dek Utama']
          : listing.category === 'kereta'
            ? ['Peron Karpet Merah 1', 'Peron VVIP Wushhh', 'Jalur Panoramic 2']
            : listing.category === 'jet'
              ? ['Apron FBO Jet 1', 'Hanggar Privat VVIP', 'Landasan Charter 88']
              : ['VVIP Hangar 1', 'Gate Eksekutif 88', 'Terminal Lounge'];

      const ticketSeat = isTransportSeatCategory
        ? chosenSeat
        : listing.category === 'hotel'
          ? hotelSuiteType
          : 'Akses VIP Privat';

      let customDetails: BookingDetailItem[] = [];
      let effectiveTravelDate = searchParams.date;
      let effectiveDepartTime = listing.departTime;
      let effectiveArriveTime = listing.arriveTime;
      let effectiveDuration = listing.duration;

      if (listing.category === 'hotel') {
        effectiveTravelDate = hotelCheckIn;
        effectiveDepartTime = '14:00 Check-in';
        effectiveArriveTime = `${formatDateId(hotelCheckOut)} (12:00)`;
        effectiveDuration = `${hotelNights} Malam Menginap`;
        customDetails = [
          { label: 'Check-in & Check-out', value: `${formatDateId(hotelCheckIn)} – ${formatDateId(hotelCheckOut)} (${hotelNights} Malam)` },
          { label: 'Penjemputan Driver Pribadi', value: `Dari ${originCity.name} (${hotelChauffeur})` },
          { label: 'Tipe Kamar / Suite', value: hotelSuiteType },
          { label: 'Preferensi Ranjang', value: hotelBedPref },
          { label: 'Jam Kedatangan & Suhu', value: hotelCheckInTime },
        ];
      } else if (listing.category === 'xperience') {
        customDetails = [
          { label: 'Sesi Kunjungan', value: xpSession },
          { label: 'Titik Penjemputan', value: xpPickupPoint },
          { label: 'Tim Dokumentasi', value: xpDocStyle },
        ];
      } else if (listing.category === 'jet') {
        effectiveDepartTime = jetTakeoffTime.split(' ')[0];
        customDetails = [
          { label: 'Jam Lepas Landas', value: jetTakeoffTime },
          { label: 'Tipe Misi Charter', value: jetMissionType },
          { label: 'Akses FBO / Hanggar', value: jetFboTerminal },
        ];
      } else if (listing.category === 'yacht') {
        effectiveDuration = `${yachtDurationDays} Hari Pelayaran`;
        customDetails = [
          { label: 'Rute Dermaga Yacht', value: yachtMarina },
          { label: 'Durasi Pelayaran', value: `${yachtDurationDays} Hari Berlayar` },
          { label: 'Fasilitas Dek & Laut', value: yachtDeckActivity },
        ];
      } else if (listing.category === 'kereta') {
        customDetails = [
          { label: 'Tipe Gerbong', value: trainCarriageType },
          { label: 'Layanan Peron', value: trainLoungeAccess },
          { label: 'Menu Restorasi', value: trainDiningMenu },
        ];
      } else {
        customDetails = [
          { label: 'No. Paspor / ID VIP', value: flightPassportNo.trim() || 'PASPOR-VIP-889900' },
          { label: 'Jalur Imigrasi', value: flightImmigration },
          { label: 'Menu Kabin', value: flightMealPref },
        ];
      }

      const ticket: BookingTicket = {
        id: `tkt-${Date.now()}`,
        bookingCode: generateBookingCode(),
        flightNumber: listing.flightNumber,
        aircraftType: listing.aircraftType,
        originTerminal: listing.originTerminal,
        destinationTerminal: listing.destinationTerminal,
        passengerName: clientName.trim() || 'Orang Kaya',
        email,
        phone,
        address,
        category: listing.category,
        providerName: listing.providerName,
        providerCode: listing.providerCode,
        title: listing.title,
        originCode: listing.originCode,
        originName: originCity.name,
        destinationCode: listing.destinationCode,
        destinationName: destCity.name,
        departTime: effectiveDepartTime,
        arriveTime: effectiveArriveTime,
        duration: effectiveDuration,
        travelDate: effectiveTravelDate,
        passengers: searchParams.passengers,
        seat: ticketSeat,
        gate: gates[Math.floor(Math.random() * gates.length)],
        cabinClass: listing.cabinClass,
        addons: chosenAddonNames,
        customDetails,
        agentNote: agentBriefing.message,
        basePriceMiliar,
        addonsPriceMiliar: addonsCostMiliar,
        totalPriceMiliar,
        paymentMethod: paymentLabel,
        createdAt: new Date().toISOString(),
        isNewBooking: true,
      };
      onCompleteTravelPayment(ticket, deduct);
    }
  };

  const handlePayClick = () => {
    if (isBalanceInsufficient) return;
    if (
      selectedMethod.group === 'qris' ||
      selectedMethod.group === 'bank' ||
      selectedMethod.group === 'ewallet'
    ) {
      setSimModalOpen(true);
    } else {
      finalizeBooking();
    }
  };

  const renderGroupIcon = (group: PaymentGroup) => {
    if (group === 'qris') return QrCode;
    if (group === 'ewallet') return Smartphone;
    if (group === 'bank') return Building2;
    if (group === 'wallet') return Wallet;
    return CreditCard;
  };

  const paymentGroups: { group: PaymentGroup; title: string }[] = [
    { group: 'qris', title: 'QRIS Parodi (Scan Cepat)' },
    { group: 'ewallet', title: 'E-Wallet Pelesetan' },
    { group: 'bank', title: 'Transfer Bank Parodi' },
    { group: 'wallet', title: 'Saldo Aplikasi' },
    { group: 'card', title: 'Kartu Kredit (Opsional)' },
  ];

  return (
    <div className="pb-24 lg:pb-12">
      <div className="th-header-gradient text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="w-10 h-10 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
              aria-label="Kembali"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold">
                {step === 'checkout'
                  ? mode === 'jasa'
                    ? 'Detail Kontrak Layanan Jasa'
                    : 'Detail Pemesanan Perjalanan'
                  : 'Kasir Pembayaran Parodi'}
              </h1>
              <p className="text-xs text-white/80">
                Langkah {step === 'checkout' ? '1 dari 2' : '2 dari 2'} ·{' '}
                {mode === 'jasa' ? jasaItem?.companyName : listing?.providerName}
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs font-bold">
            <span className={step === 'checkout' ? 'text-amber-300' : 'text-white/75'}>
              1. {mode === 'jasa' ? 'Data Kontrak' : 'Data & Sewa Tambahan'}
            </span>
            <span className="text-white/40">→</span>
            <span className={step === 'payment' ? 'text-amber-300' : 'text-white/75'}>
              2. Pilih Pembayaran
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-5">
          {/* Live Agent Briefing Info */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--th-primary-soft)] text-[var(--th-primary)] flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-[var(--th-primary)]">
                Informasi Agen · {agentBriefing.agentName}
              </div>
              <p className="text-xs sm:text-sm text-slate-700 mt-0.5 leading-relaxed">
                {agentBriefing.message}
              </p>
            </div>
          </div>

          {step === 'checkout' ? (
            <form onSubmit={handleCheckoutContinue} className="space-y-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                  {mode === 'jasa' ? (
                    <Briefcase className="w-5 h-5 text-[var(--th-primary)]" />
                  ) : (
                    <UserCheck className="w-5 h-5 text-[var(--th-primary)]" />
                  )}
                  <h2 className="text-base font-extrabold text-slate-900">
                    {mode === 'jasa' ? 'Data Pihak Pemesan & Lokasi Penugasan' : 'Data Pemesan'}
                  </h2>
                </div>

                {formError && (
                  <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-semibold text-rose-700">
                    {formError}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Contoh: Orang Kaya"
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center justify-between text-xs font-bold text-slate-600 mb-1.5">
                      <span>Email Menuju (Penerima)</span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500">
                        <Lock className="w-3 h-3" />
                        Terkunci
                      </span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      readOnly
                      aria-readonly="true"
                      className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 bg-slate-100 text-sm font-semibold text-slate-600 cursor-not-allowed focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="flex items-center justify-between text-xs font-bold text-slate-600 mb-1.5">
                      <span>Nomor Telepon Konfirmasi</span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500">
                        <Lock className="w-3 h-3" />
                        Terkunci
                      </span>
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      readOnly
                      aria-readonly="true"
                      className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 bg-slate-100 text-sm font-semibold text-slate-600 font-mono-tabular cursor-not-allowed focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-center justify-between text-xs font-bold text-slate-600 mb-1.5">
                    <span>
                      {mode === 'jasa'
                        ? 'Alamat / Lokasi Penugasan Resmi'
                        : 'Alamat Terdaftar & Titik Jemput'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500">
                      <Lock className="w-3 h-3" />
                      Tidak dapat diubah
                    </span>
                  </label>
                  <input
                    type="text"
                    value={address}
                    readOnly
                    aria-readonly="true"
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 bg-slate-100 text-sm font-bold text-slate-700 cursor-not-allowed focus:outline-none"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    Email, telepon, dan alamat resmi terkunci otomatis untuk seluruh e-ticket dan surat kontrak.
                  </p>
                </div>

                {mode === 'jasa' && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1.5">
                          Tanggal Mulai Kontrak
                        </label>
                        <input
                          type="date"
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1.5">
                          Hari Bekerja / Durasi Jasa (Hari)
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          value={durationDaysInput}
                          onChange={(e) => {
                            const digits = e.target.value.replace(/\D/g, '');
                            if (digits === '') {
                              setDurationDaysInput('');
                              return;
                            }
                            const capped = Math.min(365, parseInt(digits, 10));
                            setDurationDaysInput(String(capped));
                          }}
                          onBlur={() => {
                            if (!durationDaysInput || parseInt(durationDaysInput, 10) < 1) {
                              setDurationDaysInput('1');
                            }
                          }}
                          placeholder="Ketik jumlah hari, misal: 7"
                          className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm font-bold font-mono-tabular text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                        />
                        <p className="text-[11px] text-slate-400 mt-1">
                          Ketik langsung jumlah hari kerja (1–365 hari)
                        </p>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">
                        Instruksi Tugas Khusus (Opsional)
                      </label>
                      <textarea
                        rows={2}
                        value={specialInstructions}
                        onChange={(e) => setSpecialInstructions(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Category-Specific Booking Format Card */}
              {mode === 'travel' && listing && (
                <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
                  <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                    {listing.category === 'hotel' ? (
                      <Building2 className="w-5 h-5 text-[var(--th-primary)]" />
                    ) : listing.category === 'xperience' ? (
                      <Compass className="w-5 h-5 text-[var(--th-primary)]" />
                    ) : listing.category === 'yacht' ? (
                      <Anchor className="w-5 h-5 text-[var(--th-primary)]" />
                    ) : listing.category === 'kereta' ? (
                      <TrainFront className="w-5 h-5 text-[var(--th-primary)]" />
                    ) : (
                      <Plane className="w-5 h-5 text-[var(--th-primary)]" />
                    )}
                    <div>
                      <h2 className="text-base font-extrabold text-slate-900">
                        {listing.category === 'hotel'
                          ? 'Format Reservasi Hotel & Villa'
                          : listing.category === 'xperience'
                            ? 'Format Sesi & Akses Xperience'
                            : listing.category === 'jet'
                              ? 'Format Misi Penerbangan Private Jet'
                              : listing.category === 'yacht'
                                ? 'Format Pelayaran & Dermaga Superyacht'
                                : listing.category === 'kereta'
                                  ? 'Format Gerbong & Layanan Peron Kereta'
                                  : 'Format Penerbangan & Bagasi First Class'}
                      </h2>
                      <p className="text-xs text-slate-500">
                        Detail ini khusus disesuaikan untuk layanan {listing.providerName}
                      </p>
                    </div>
                  </div>

                  {listing.category === 'hotel' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1.5">
                            Tanggal Check-in
                          </label>
                          <input
                            type="date"
                            value={hotelCheckIn}
                            onChange={(e) => {
                              const nextIn = e.target.value;
                              setHotelCheckIn(nextIn);
                              if (nextIn >= hotelCheckOut) {
                                setHotelCheckOut(computeDefaultCheckOut(nextIn));
                              }
                            }}
                            className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1.5">
                            Tanggal Check-out ({hotelNights} Malam)
                          </label>
                          <input
                            type="date"
                            value={hotelCheckOut}
                            min={hotelCheckIn}
                            onChange={(e) => setHotelCheckOut(e.target.value)}
                            className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1.5">
                            Jumlah Kamar / Tipe Suite
                          </label>
                          <select
                            value={hotelSuiteType}
                            onChange={(e) => setHotelSuiteType(e.target.value)}
                            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                          >
                            <option value="1 Suite Eksekutif (Lantai Tertinggi)">
                              1 Suite Eksekutif (Lantai Tertinggi)
                            </option>
                            <option value="2 Suite Terhubung Untuk Keluarga">
                              2 Suite Terhubung Untuk Keluarga
                            </option>
                            <option value="1 Lantai Penthouse Penuh (950 m²)">
                              1 Lantai Penthouse Penuh (950 m²)
                            </option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1.5">
                            Preferensi Ranjang & Pemandangan
                          </label>
                          <select
                            value={hotelBedPref}
                            onChange={(e) => setHotelBedPref(e.target.value)}
                            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                          >
                            <option value="King Size + Balkon Pemandangan Kota">
                              King Size + Balkon Pemandangan Kota
                            </option>
                            <option value="Twin Luxury + Akses Kolam Hangat">
                              Twin Luxury + Akses Kolam Hangat
                            </option>
                            <option value="Royal Canopy Bed + Jacuzzi Privat">
                              Royal Canopy Bed + Jacuzzi Privat
                            </option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1.5">
                            Jam Kedatangan & Kondisi Kamar
                          </label>
                          <select
                            value={hotelCheckInTime}
                            onChange={(e) => setHotelCheckInTime(e.target.value)}
                            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                          >
                            <option value="Early Check-in 10:00 · Suhu 18°C">
                              Early Check-in 10:00 · Kamar Dingin 18°C
                            </option>
                            <option value="Standar 14:00 · Bunga Mawar & Buah Segar">
                              Standar 14:00 · Bunga Mawar & Buah Segar
                            </option>
                            <option value="Tengah Malam · Bak Air Hangat Siap Pakai">
                              Tengah Malam · Bak Air Hangat Siap Pakai
                            </option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1.5">
                            Armada Driver Penjemputan (No Capek-Capek)
                          </label>
                          <select
                            value={hotelChauffeur}
                            onChange={(e) => setHotelChauffeur(e.target.value)}
                            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                          >
                            <option value="Rolls-Royce Phantom + Driver Pribadi">
                              Rolls-Royce Phantom + Driver Pribadi
                            </option>
                            <option value="Mercedes-Maybach S680 + Driver">
                              Mercedes-Maybach S680 + Driver
                            </option>
                            <option value="Toyota Alphard Executive Lounge + Driver">
                              Toyota Alphard Executive Lounge + Driver
                            </option>
                          </select>
                        </div>
                      </div>

                      <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-700">
                        <span className="font-bold text-slate-900">Rute Jemput Driver:</span> Dari{' '}
                        <span className="font-bold">{originCity.name}</span> ({originCity.airport}) langsung menuju lobby{' '}
                        <span className="font-bold">{listing.providerName}</span>, {destCity.name}.
                      </div>
                    </div>
                  )}

                  {listing.category === 'xperience' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1.5">
                            Sesi Waktu Kunjungan Privat
                          </label>
                          <select
                            value={xpSession}
                            onChange={(e) => setXpSession(e.target.value)}
                            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                          >
                            <option value="Sesi Pagi Eksklusif (09:00 – 13:00)">
                              Sesi Pagi Eksklusif (09:00 – 13:00)
                            </option>
                            <option value="Sesi Senja Golden Hour (17:00 – 22:00)">
                              Sesi Senja Golden Hour (17:00 – 22:00)
                            </option>
                            <option value="Sesi Malam Tertutup (20:00 – 01:00)">
                              Sesi Malam Tertutup (20:00 – 01:00)
                            </option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1.5">
                            Titik Penjemputan Rombongan
                          </label>
                          <select
                            value={xpPickupPoint}
                            onChange={(e) => setXpPickupPoint(e.target.value)}
                            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                          >
                            <option value={`Helipad Dekat ${LOCKED_CUSTOMER_ADDRESS}`}>
                              Helipad Dekat {LOCKED_CUSTOMER_ADDRESS}
                            </option>
                            <option value="Lobi Utama Hotel Menginap">
                              Lobi Utama Hotel Menginap
                            </option>
                            <option value="Gerbang VVIP Lokasi Acara">
                              Gerbang VVIP Lokasi Acara
                            </option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1.5">
                          Gaya Dokumentasi & Pemandu
                        </label>
                        <select
                          value={xpDocStyle}
                          onChange={(e) => setXpDocStyle(e.target.value)}
                          className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                        >
                          <option value="Tim Fotografer + Drone Sinematik 4K">
                            Tim Fotografer + Drone Sinematik 4K
                          </option>
                          <option value="Pemandu VVIP Bahasa Indonesia + Sejarawan">
                            Pemandu VVIP Bahasa Indonesia + Sejarawan
                          </option>
                          <option value="Tanpa Kamera (Privasi Total Tertutup)">
                            Tanpa Kamera (Privasi Total Tertutup)
                          </option>
                        </select>
                      </div>
                    </div>
                  )}

                  {listing.category === 'jet' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1.5">
                            Jam Lepas Landas Bebas
                          </label>
                          <select
                            value={jetTakeoffTime}
                            onChange={(e) => setJetTakeoffTime(e.target.value)}
                            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                          >
                            <option value="09:00 Pagi (Bisa Mundur Sesuai Mood)">
                              09:00 Pagi (Bisa Mundur Sesuai Mood)
                            </option>
                            <option value="14:00 Siang (Berangkat Santai)">
                              14:00 Siang (Berangkat Santai)
                            </option>
                            <option value="21:00 Malam (Tidur Nyenyak di Awan)">
                              21:00 Malam (Tidur Nyenyak di Awan)
                            </option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1.5">
                            Tipe Misi Penerbangan
                          </label>
                          <select
                            value={jetMissionType}
                            onChange={(e) => setJetMissionType(e.target.value)}
                            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                          >
                            <option value="Pulang-Pergi (Kru Standby)">
                              Pulang-Pergi (Kru Standby)
                            </option>
                            <option value="Sekali Jalan (One-Way Charter)">
                              Sekali Jalan (One-Way Charter)
                            </option>
                            <option value="Tur Multi-Kota Lintas Negara">
                              Tur Multi-Kota Lintas Negara
                            </option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1.5">
                          Hanggar / Terminal Jet Privat (FBO)
                        </label>
                        <select
                          value={jetFboTerminal}
                          onChange={(e) => setJetFboTerminal(e.target.value)}
                          className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                        >
                          <option value="Apron FBO VVIP & Karpet Merah">
                            Apron FBO VVIP & Karpet Merah
                          </option>
                          <option value="Transfer Helikopter Langsung ke Tangga Jet">
                            Transfer Helikopter Langsung ke Tangga Jet
                          </option>
                          <option value="Terminal Charter Privat Bebas Imigrasi Umum">
                            Terminal Charter Privat Bebas Imigrasi Umum
                          </option>
                        </select>
                      </div>
                    </div>
                  )}

                  {listing.category === 'yacht' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1.5">
                            Rute Dermaga Keberangkatan → Tujuan
                          </label>
                          <select
                            value={yachtMarina}
                            onChange={(e) => setYachtMarina(e.target.value)}
                            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                          >
                            <option value={chosenYachtRoute}>
                              {chosenYachtRoute} (Sesuai Pilihan)
                            </option>
                            <option value="Dermaga Marina Ancol → Dermaga Teluk Padar VIP">
                              Dermaga Marina Ancol → Dermaga Teluk Padar VIP
                            </option>
                            <option value="Pelabuhan Benoa Royal Yacht Pier → Port Hercule Superyacht Pier">
                              Pelabuhan Benoa Royal Yacht Pier → Port Hercule Superyacht Pier
                            </option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1.5">
                            Durasi Pelayaran Privat
                          </label>
                          <select
                            value={yachtDurationDays}
                            onChange={(e) => setYachtDurationDays(Number(e.target.value))}
                            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                          >
                            <option value={1}>1 Hari Sunset Cruise</option>
                            <option value={3}>3 Hari 2 Malam Island Hopping</option>
                            <option value={7}>7 Hari Pelayaran Samudra Penuh</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1.5">
                          Aktivitas Dek & Wahana Air Utama
                        </label>
                        <select
                          value={yachtDeckActivity}
                          onChange={(e) => setYachtDeckActivity(e.target.value)}
                          className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                        >
                          <option value="Jacuzzi Dek Atas + Jet Ski & BBQ Laut">
                            Jacuzzi Dek Atas + Jet Ski & BBQ Laut
                          </option>
                          <option value="Snorkeling Laguna Privat + Kapal Selam Mini">
                            Snorkeling Laguna Privat + Kapal Selam Mini
                          </option>
                          <option value="Bioskop Terbuka Dek Malam & Live Akustik">
                            Bioskop Terbuka Dek Malam & Live Akustik
                          </option>
                        </select>
                      </div>
                    </div>
                  )}

                  {listing.category === 'kereta' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1.5">
                            Tipe Gerbong Kereta
                          </label>
                          <select
                            value={trainCarriageType}
                            onChange={(e) => setTrainCarriageType(e.target.value)}
                            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                          >
                            <option value="Gerbong Panoramic Kaca 360°">
                              Gerbong Panoramic Kaca 360°
                            </option>
                            <option value="Kabin Sleeper Datar 180°">
                              Kabin Sleeper Datar 180°
                            </option>
                            <option value="Gerbong Restorasi Kayu Mahoni Privat">
                              Gerbong Restorasi Kayu Mahoni Privat
                            </option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1.5">
                            Layanan Peron Stasiun
                          </label>
                          <select
                            value={trainLoungeAccess}
                            onChange={(e) => setTrainLoungeAccess(e.target.value)}
                            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                          >
                            <option value="Karpet Merah Peron + Lounge Teh Melati">
                              Karpet Merah Peron + Lounge Teh Melati
                            </option>
                            <option value="Jemputan Limousine Tepat di Pintu Stasiun">
                              Jemputan Limousine Tepat di Pintu Stasiun
                            </option>
                            <option value="Boarding VVIP Tanpa Antre Tiket">
                              Boarding VVIP Tanpa Antre Tiket
                            </option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1.5">
                          Sajian Restorasi Di Atas Rel
                        </label>
                        <select
                          value={trainDiningMenu}
                          onChange={(e) => setTrainDiningMenu(e.target.value)}
                          className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                        >
                          <option value="Steik Wagyu A5 & Kopi Luwak Hangat">
                            Steik Wagyu A5 & Kopi Luwak Hangat
                          </option>
                          <option value="Bento Eksekutif & Teh Hijau Ceremonial">
                            Bento Eksekutif & Teh Hijau Ceremonial
                          </option>
                          <option value="Nasi Liwet Keraton & Teh Poci Hangat">
                            Nasi Liwet Keraton & Teh Poci Hangat
                          </option>
                        </select>
                      </div>
                    </div>
                  )}

                  {listing.category === 'pesawat' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1.5">
                            Nomor Paspor / Identitas Terbang
                          </label>
                          <input
                            type="text"
                            value={flightPassportNo}
                            onChange={(e) => setFlightPassportNo(e.target.value)}
                            className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm font-mono-tabular font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1.5">
                            Jalur Imigrasi & Bagasi
                          </label>
                          <select
                            value={flightImmigration}
                            onChange={(e) => setFlightImmigration(e.target.value)}
                            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                          >
                            <option value="Fast-Track Imigrasi + Porter Khusus">
                              Fast-Track Imigrasi + Porter Khusus
                            </option>
                            <option value="Bagasi Diantar Langsung ke Jln. ImajinasiKu No. 67">
                              Bagasi Diantar Langsung ke Alamat
                            </option>
                            <option value="Kargo Koper Belanja Unlimited 500 kg">
                              Kargo Koper Belanja Unlimited 500 kg
                            </option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1.5">
                          Preferensi Hidangan Kabin First Class
                        </label>
                        <select
                          value={flightMealPref}
                          onChange={(e) => setFlightMealPref(e.target.value)}
                          className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
                        >
                          <option value="Menu Chef Michelin + Kaviar Kabin">
                            Menu Chef Michelin + Kaviar Kabin
                          </option>
                          <option value="Wagyu A5 + Mi Instan Telur Tengah Malam">
                            Wagyu A5 + Mi Instan Telur Tengah Malam
                          </option>
                          <option value="Hidangan Nusantara Royal Rijsttafel">
                            Hidangan Nusantara Royal Rijsttafel
                          </option>
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {isTransportSeatCategory && (
                <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[var(--th-primary-soft)] text-[var(--th-primary)] flex items-center justify-center shrink-0">
                      <Armchair className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold text-slate-900">
                        {activeTravelCategory === 'yacht'
                          ? 'Pilihan Suite / Spot Dek Kapal'
                          : 'Pilihan Kursi Kabin'}
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {searchParams.passengers > 1
                          ? `Kursi terpilih (${searchParams.passengers} penumpang): `
                          : 'Kursi terkunci: '}
                        <span className="font-mono-tabular font-extrabold text-[var(--th-primary)]">
                          {chosenSeat}
                        </span>
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSeatModalOpen(true)}
                    className="min-h-[42px] px-4 rounded-xl border border-[var(--th-primary)] text-[var(--th-primary)] hover:bg-[var(--th-primary-soft)] text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Pilih / Ganti Kursi
                  </button>
                </div>
              )}

              <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                  <Sparkles className="w-5 h-5 text-[var(--th-cta)]" />
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      {mode === 'jasa'
                        ? 'Opsi Tambahan Kontrak Jasa'
                        : 'Sewa Tambahan & Fasilitas Khusus'}
                    </h2>
                    <p className="text-xs text-slate-500">
                      Disesuaikan khusus dengan jenis pesanan yang Anda pilih
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {availableAddons.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex items-start justify-between gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                          checked
                            ? 'border-[var(--th-primary)] bg-[var(--th-primary-soft)]/50'
                            : 'border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className="mt-1 w-4 h-4 accent-[var(--th-primary)] cursor-pointer"
                          />
                          <div>
                            <div className="text-sm font-bold text-slate-900">{addon.name}</div>
                            <div className="text-xs text-slate-600 mt-0.5">{addon.description}</div>
                          </div>
                        </div>
                        <div className="text-xs font-extrabold text-[var(--th-primary)] font-mono-tabular whitespace-nowrap shrink-0">
                          + {formatMiliarShort(addon.priceMiliar)}
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[50px] rounded-xl th-btn-cta font-extrabold text-sm shadow-md transition-transform active:scale-[0.99] cursor-pointer"
              >
                Lanjut ke Pemilihan Pembayaran
              </button>
            </form>
          ) : (
            /* MULTI-METHOD PARODY PAYMENT SELECTOR */
            <div className="space-y-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    Pilih Metode Pembayaran
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Bebas pilih pakai QRIS, E-Wallet, Transfer Bank Parodi, Saldo HaluPay, atau Black Card.
                  </p>
                </div>

                {paymentGroups.map((pg) => {
                  const methods = PAYMENT_METHODS.filter((m) => m.group === pg.group);
                  const GroupIcon = renderGroupIcon(pg.group);
                  return (
                    <div key={pg.group} className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-extrabold text-slate-500">
                        <GroupIcon className="w-3.5 h-3.5 text-[var(--th-primary)]" />
                        <span>{pg.title}</span>
                      </div>

                      <div className="space-y-2">
                        {methods.map((m) => {
                          const isSelected = selectedPayId === m.id;
                          return (
                            <label
                              key={m.id}
                              className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                                isSelected
                                  ? 'border-[var(--th-primary)] bg-[var(--th-primary-soft)]/50'
                                  : 'border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <input
                                  type="radio"
                                  name="payMethod"
                                  checked={isSelected}
                                  onChange={() => setSelectedPayId(m.id)}
                                  className="w-4 h-4 accent-[var(--th-primary)] shrink-0"
                                />
                                <div className="min-w-0">
                                  <div className="text-sm font-bold text-slate-900 truncate">
                                    {m.name}
                                  </div>
                                  <div className="text-xs text-slate-500 truncate">
                                    {m.id === 'halupay'
                                      ? `Tersedia: ${formatTriliunBalance(balanceTriliun)}`
                                      : m.subtitle}
                                  </div>
                                </div>
                              </div>
                              <span
                                className="px-2 py-1 rounded-md text-[10px] font-extrabold text-white shrink-0"
                                style={{ backgroundColor: m.badgeColor }}
                              >
                                {m.shortName.split(' ')[0]}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}

                <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 flex items-center justify-between gap-2.5 text-xs font-bold text-amber-900">
                  <div className="flex items-center gap-2.5">
                    <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Simulasi Pembayaran Virtual — Rp 0 (Hanya Hiburan)</span>
                  </div>
                  <span className="font-mono-tabular text-amber-800 shrink-0">
                    Saldo: {formatTriliunBalance(balanceTriliun)}
                  </span>
                </div>

                {isBalanceInsufficient && (
                  <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 space-y-2 text-xs text-rose-900">
                    <div className="text-sm font-extrabold text-rose-950">
                      Waduh.. kamu lagi miskin!
                    </div>
                    <p className="text-rose-800 leading-relaxed">
                      Isi dompet mu di bagian akun agar bisa menyelesaikan transaksi!
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {onGoToAkun && (
                        <button
                          type="button"
                          onClick={onGoToAkun}
                          className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer"
                        >
                          Isi Dompet di Bagian Akun →
                        </button>
                      )}
                      <span className="text-[11px] font-semibold text-rose-700">
                        Atau pilih Black Card Unlimited di atas.
                      </span>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  disabled={isBalanceInsufficient}
                  onClick={handlePayClick}
                  className={`w-full min-h-[52px] rounded-xl font-extrabold text-sm sm:text-base shadow-md flex items-center justify-center gap-2 transition-transform ${
                    isBalanceInsufficient
                      ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      : 'th-btn-cta active:scale-[0.99] cursor-pointer'
                  }`}
                >
                  <Lock className="w-4 h-4" />
                  <span>{selectedMethod.ctaLabel}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Summary Column */}
        <aside className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4 lg:sticky lg:top-24">
          <h3 className="text-sm font-extrabold text-slate-900 pb-3 border-b border-slate-100">
            {mode === 'jasa' ? 'Ringkasan Kontrak Jasa' : 'Ringkasan Perjalanan'}
          </h3>

          {mode === 'jasa' && jasaItem ? (
            <div className="space-y-1.5">
              <div className="text-xs font-bold text-[var(--th-primary)]">
                {jasaItem.companyName}
              </div>
              <div className="text-sm font-extrabold text-slate-900">{jasaItem.name}</div>
              <div className="text-xs text-slate-600">Personel: {jasaItem.personName}</div>
              <div className="text-xs text-slate-500">
                Lokasi: {assignmentLocation} · Mulai {formatDateId(startDate)} ({effectiveDurationDays} Hari)
              </div>
            </div>
          ) : (
            listing && (
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-[var(--th-primary)]">
                  {listing.providerName} · {listing.flightNumber}
                </div>
                <div className="text-sm font-extrabold text-slate-900">{listing.title}</div>
                <div className="text-xs text-slate-600">
                  {originCity.name} ({listing.originCode}) → {destCity.name} (
                  {listing.destinationCode})
                </div>
                <div className="text-xs text-slate-500">
                  {activeTravelCategory === 'hotel'
                    ? `${formatDateId(hotelCheckIn)} – ${formatDateId(hotelCheckOut)} (${hotelNights} Malam)`
                    : activeTravelCategory === 'yacht'
                      ? `${formatDateId(searchParams.date)} · ${yachtDurationDays} Hari · ${yachtMarina}`
                      : `${formatDateId(searchParams.date)} · ${listing.departTime} – ${listing.arriveTime} · ${searchParams.passengers} Penumpang`}
                </div>
                <div className="text-xs text-slate-500">
                  Alamat: <span className="font-semibold text-slate-700">{address}</span>
                </div>
                {isTransportSeatCategory && (
                  <div className="text-xs font-bold text-slate-700">
                    Kursi: <span className="font-mono-tabular text-[var(--th-primary)]">{chosenSeat}</span>
                  </div>
                )}
              </div>
            )
          )}

          <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
            <div className="flex justify-between gap-2 text-slate-600">
              <span>
                {mode === 'jasa'
                  ? `Biaya Layanan (${effectiveDurationDays} hari)`
                  : activeTravelCategory === 'hotel'
                    ? `Tarif Kamar (${hotelNights} malam)`
                    : activeTravelCategory === 'yacht'
                      ? `Sewa Yacht (${yachtDurationDays} hari)`
                      : `Tarif Dasar (${searchParams.passengers} orang)`}
              </span>
              <span className="font-mono-tabular font-bold text-slate-900">
                {formatMiliarShort(basePriceMiliar)}
              </span>
            </div>
            <div className="flex justify-between gap-2 text-slate-600">
              <span>Opsi Tambahan ({selectedAddons.length} item)</span>
              <span className="font-mono-tabular font-bold text-slate-900">
                {formatMiliarShort(addonsCostMiliar)}
              </span>
            </div>
            <div className="flex justify-between gap-2 text-emerald-700">
              <span>Pajak Imajinasi & Administrasi</span>
              <span className="font-bold">Gratis</span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200">
            <div className="text-xs text-slate-500">Total Tagihan Simulasi</div>
            <div className="text-lg sm:text-xl font-extrabold text-[var(--th-cta)] font-mono-tabular mt-0.5">
              {formatMiliarToRupiah(totalPriceMiliar)}
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              {mode === 'jasa'
                ? 'Menerbitkan Surat Tugas & Kontrak Resmi (bisa diunduh PNG).'
                : 'Menerbitkan E-Ticket resmi berkode LHAU (bisa diunduh PNG).'}
            </span>
          </div>
        </aside>
      </div>

      <PaymentSimulationModal
        isOpen={simModalOpen}
        method={selectedMethod}
        totalPriceMiliar={totalPriceMiliar}
        clientName={clientName.trim() || 'Orang Kaya'}
        onCancel={() => setSimModalOpen(false)}
        onConfirmPaid={() => {
          setSimModalOpen(false);
          finalizeBooking();
        }}
      />

      <SeatMapModal
        key={`checkout-seat-${seatModalOpen}-${activeTravelCategory}-${searchParams.passengers}`}
        isOpen={seatModalOpen}
        initialMode={activeSeatMode}
        initialSeat={chosenSeat}
        passengerCount={searchParams.passengers}
        confirmButtonLabel="Gunakan Kursi"
        onConfirmSeat={(seatCode) => {
          setChosenSeat(seatCode);
          setSeatModalOpen(false);
        }}
        onClose={() => setSeatModalOpen(false)}
      />
    </div>
  );
};
