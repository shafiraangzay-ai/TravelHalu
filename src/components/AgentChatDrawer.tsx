import React, { useEffect, useState } from 'react';
import { Bot, MessageCircle, Send, X } from 'lucide-react';
import {
  getAgentBriefing,
  getDestinationPool,
} from '../data/travelData';
import { BookingTicket, SearchParams, ServiceContract } from '../types';

interface ChatMessage {
  id: string;
  sender: 'agent' | 'user';
  text: string;
  time: string;
}

interface AgentChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  searchParams: SearchParams;
  latestTicket: BookingTicket | null;
  latestContract: ServiceContract | null;
}

export const AgentChatDrawer: React.FC<AgentChatDrawerProps> = ({
  isOpen,
  onClose,
  searchParams,
  latestTicket,
  latestContract,
}) => {
  const destPool = getDestinationPool(searchParams.category);
  const destCity =
    destPool.find((d) => d.code === searchParams.destinationCode) ?? destPool[0];

  const activeCategory = latestContract
    ? 'jasa'
    : latestTicket
      ? latestTicket.category
      : searchParams.category;

  const activeProvider = latestContract
    ? latestContract.companyName
    : latestTicket
      ? latestTicket.providerName
      : 'Mitra Eksekutif TravelHalu';

  const activeDest = latestContract
    ? latestContract.assignmentLocation
    : latestTicket
      ? latestTicket.destinationName
      : destCity.name;

  const activeClient = latestContract
    ? latestContract.clientName
    : latestTicket
      ? latestTicket.passengerName
      : 'Orang Kaya';

  const briefing = getAgentBriefing({
    category: activeCategory,
    providerName: activeProvider,
    destinationName: activeDest,
    clientName: activeClient,
  });

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [customInput, setCustomInput] = useState('');

  useEffect(() => {
    if (isOpen) {
      setMessages([
        {
          id: 'init-1',
          sender: 'agent',
          text: `${briefing.message} (${briefing.helicopterStatus})`,
          time: 'Baru saja',
        },
      ]);
    }
  }, [isOpen, briefing.message, briefing.helicopterStatus]);

  const sendReply = (userText: string, mode: 'ready' | 'heli' | 'info' | 'custom') => {
    const nowTime = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });

    let agentAnswer = '';
    if (mode === 'ready') {
      if (activeCategory === 'hotel') {
        agentAnswer = `Kamar dan suite di ${activeProvider} (${activeDest}) sudah 100% ready! Kasur empuk sudah dirapikan, pendingin ruangan 18°C, dan buah sambutan segar sudah diletakkan di meja.`;
      } else if (activeCategory === 'jasa') {
        agentAnswer = `Personel dari ${activeProvider} sudah berpakaian rapi, perlengkapan lengkap, dan siap bekerja di ${activeDest} sesuai surat tugas resmi.`;
      } else {
        agentAnswer = `Unit ${activeProvider} menuju ${activeDest} sudah selesai dicek teknis dan siap berangkat untuk ${searchParams.passengers} penumpang.`;
      }
    } else if (mode === 'heli') {
      agentAnswer = `Helikopter jemputan di imajinasi Anda sudah siaga dengan baling-baling berputar pelan di titik jemput terdekat menuju ${activeDest}. Tinggal bawa koper dan kacamata hitam saja!`;
    } else if (mode === 'info') {
      agentAnswer = `Untuk tujuan ${activeDest}, cuaca imajinasi hari ini diprediksi cerah 22°C tanpa macet. Agen ${briefing.agentName} memantau penuh perjalanan Anda.`;
    } else {
      agentAnswer = `Siap ${activeClient}! Permintaan "${userText}" sudah kami catat ke tim koordinasi ${activeProvider} di ${activeDest}. Semua sudah beres di imajinasi Anda.`;
    }

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: userText, time: nowTime },
      { id: `a-${Date.now() + 1}`, sender: 'agent', text: agentAnswer, time: nowTime },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim()) return;
    sendReply(customInput.trim(), 'custom');
    setCustomInput('');
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Pusat Informasi & Dialog Agen TravelHalu"
    >
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        {/* Top Header */}
        <div className="th-header-gradient text-white px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5 text-amber-300" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-extrabold truncate">{briefing.agentName}</h2>
              <p className="text-[11px] text-white/80 truncate">{briefing.agencyTitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
            aria-label="Tutup dialog agen"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Bar */}
        <div className="bg-slate-50 border-b border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-700 flex items-center gap-2">
          <Bot className="w-4 h-4 text-[var(--th-primary)] shrink-0" />
          <span className="truncate">{briefing.helicopterStatus}</span>
        </div>

        {/* Messages Feed */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                  m.sender === 'user'
                    ? 'th-btn-primary text-white rounded-br-sm'
                    : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm shadow-sm'
                }`}
              >
                {m.text}
              </div>
              <span className="text-[10px] text-slate-400 mt-1 px-1">{m.time}</span>
            </div>
          ))}
        </div>

        {/* Quick Questions */}
        <div className="px-4 py-2.5 border-t border-slate-200 bg-white flex gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => sendReply('Apakah kamar & unit sudah siap?', 'ready')}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cek kesiapan unit
          </button>
          <button
            type="button"
            onClick={() => sendReply('Bagaimana status helikopter jemputan?', 'heli')}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Status helikopter
          </button>
          <button
            type="button"
            onClick={() => sendReply('Info kondisi tujuan saat ini', 'info')}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Info destinasi
          </button>
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="p-3 border-t border-slate-200 bg-white flex items-center gap-2"
        >
          <input
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder="Tanya agen soal kamar, rute, atau helikopter..."
            className="flex-1 min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--th-primary)]"
          />
          <button
            type="submit"
            className="w-11 h-11 rounded-xl th-btn-cta flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Kirim pesan ke agen"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
