import { BookingTicket, ServiceContract } from '../types';
import { formatDateId, formatMiliarToRupiah } from './formatters';

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapTextLines(text: string, maxChars: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    if ((current + ' ' + w).trim().length <= maxChars) {
      current = (current + ' ' + w).trim();
    } else {
      if (current) lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function downloadTicketAsPng(ticket: BookingTicket, primaryHex = '#0CA6BA'): void {
  const width = 1200;
  const height = 1660;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#EEF3F8';
  ctx.fillRect(0, 0, width, height);

  const cardX = 60;
  const cardY = 60;
  const cardW = width - 120;
  const cardH = height - 120;

  ctx.save();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.14)';
  ctx.shadowBlur = 36;
  ctx.shadowOffsetY = 14;
  ctx.fillStyle = '#FFFFFF';
  roundRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.fill();
  ctx.restore();

  ctx.save();
  roundRect(ctx, cardX, cardY, cardW, 210, 32);
  ctx.clip();
  const grad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + 210);
  grad.addColorStop(0, '#0F172A');
  grad.addColorStop(1, primaryHex);
  ctx.fillStyle = grad;
  ctx.fillRect(cardX, cardY, cardW, 210);
  ctx.restore();

  ctx.fillStyle = grad;
  ctx.fillRect(cardX, cardY + 170, cardW, 40);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 48px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('TravelHalu', cardX + 54, cardY + 88);

  ctx.fillStyle = 'rgba(255,255,255,0.84)';
  ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `E-TICKET SIMULASI · NO. PENERBANGAN ${ticket.flightNumber || 'LHAU-888'}`,
    cardX + 54,
    cardY + 132
  );

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('KODE BOOKING', cardX + cardW - 54, cardY + 72);

  ctx.fillStyle = '#FCD34D';
  ctx.font = '700 44px "JetBrains Mono", monospace';
  ctx.fillText(ticket.bookingCode, cardX + cardW - 54, cardY + 126);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#D4AF37';
  ctx.fillRect(cardX, cardY + 210, cardW, 6);

  const routeY = cardY + 310;
  ctx.fillStyle = '#64748B';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(ticket.originTerminal || 'TERMINAL KEBERANGKATAN', cardX + 54, routeY - 40);
  ctx.textAlign = 'right';
  ctx.fillText(ticket.destinationTerminal || 'TERMINAL TUJUAN', cardX + cardW - 54, routeY - 40);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#0F172A';
  ctx.font = '800 84px "JetBrains Mono", monospace';
  ctx.fillText(ticket.originCode, cardX + 54, routeY + 40);

  ctx.textAlign = 'right';
  ctx.fillText(ticket.destinationCode, cardX + cardW - 54, routeY + 40);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#334155';
  ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(ticket.originName, cardX + 54, routeY + 84);
  ctx.textAlign = 'right';
  ctx.fillText(ticket.destinationName.slice(0, 28), cardX + cardW - 54, routeY + 84);
  ctx.textAlign = 'left';

  const midX = cardX + cardW / 2;
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(cardX + 290, routeY + 12);
  ctx.lineTo(cardX + cardW - 290, routeY + 12);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = primaryHex;
  ctx.beginPath();
  ctx.arc(midX, routeY + 12, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 26px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('✈', midX, routeY + 21);

  ctx.fillStyle = '#64748B';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(ticket.duration, midX, routeY + 64);
  ctx.textAlign = 'left';

  const divY = routeY + 135;
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 10]);
  ctx.beginPath();
  ctx.moveTo(cardX + 30, divY);
  ctx.lineTo(cardX + cardW - 30, divY);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#EEF3F8';
  ctx.beginPath();
  ctx.arc(cardX, divY, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cardX + cardW, divY, 24, 0, Math.PI * 2);
  ctx.fill();

  const gridY = divY + 70;
  const drawField = (label: string, value: string, x: number, y: number, mono = false) => {
    ctx.fillStyle = '#64748B';
    ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(label.toUpperCase(), x, y);
    ctx.fillStyle = '#0F172A';
    ctx.font = mono
      ? '700 26px "JetBrains Mono", monospace'
      : '700 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(value, x, y + 38);
  };

  drawField('Nama Penumpang', ticket.passengerName, cardX + 54, gridY);
  drawField('Tanggal Keberangkatan', formatDateId(ticket.travelDate), cardX + 580, gridY);

  drawField(
    'Maskapai / Armada',
    `${ticket.providerName.slice(0, 24)} (${ticket.flightNumber || 'LHAU'})`,
    cardX + 54,
    gridY + 100
  );
  drawField('Waktu & Jadwal', `${ticket.departTime} — ${ticket.arriveTime}`, cardX + 580, gridY + 100, true);

  drawField('Kursi & Gate', `${ticket.seat} · ${ticket.gate}`, cardX + 54, gridY + 200, true);
  drawField('Kontak Terdaftar', `${ticket.phone} · ${ticket.email}`, cardX + 580, gridY + 200);

  drawField('Alamat Terdaftar', ticket.address || 'Jln. ImajinasiKu No. 67', cardX + 54, gridY + 295);

  const addonY = gridY + 375;
  ctx.fillStyle = '#F8FAFC';
  roundRect(ctx, cardX + 54, addonY, cardW - 108, 175, 20);
  ctx.fill();
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#64748B';
  ctx.font = '700 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `RINCIAN KHUSUS (${ticket.aircraftType || ticket.cabinClass}) & FASILITAS`,
    cardX + 82,
    addonY + 38
  );

  const customLine =
    ticket.customDetails && ticket.customDetails.length > 0
      ? ticket.customDetails.map((d) => `${d.label}: ${d.value}`).join(' · ')
      : '';
  const addonSummary =
    (customLine ? customLine + ' | ' : '') +
    (ticket.addons.length > 0
      ? ticket.addons.join(' · ')
      : 'Layanan VVIP Standar + Jemputan Helikopter Imajinasi');
  ctx.fillStyle = '#1E293B';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';

  const lines = wrapTextLines(addonSummary, 72);
  ctx.fillText(lines[0] || '', cardX + 82, addonY + 80);
  if (lines[1]) {
    ctx.fillText(lines[1], cardX + 82, addonY + 114);
  }
  if (lines[2]) {
    ctx.fillText(lines[2], cardX + 82, addonY + 148);
  }

  const payY = addonY + 225;
  ctx.fillStyle = '#64748B';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`TOTAL PEMBAYARAN (${ticket.paymentMethod})`, cardX + 54, payY);

  ctx.fillStyle = primaryHex;
  ctx.font = '800 38px "JetBrains Mono", monospace';
  ctx.fillText(formatMiliarToRupiah(ticket.totalPriceMiliar), cardX + 54, payY + 48);

  const barY = payY + 95;
  const barX = cardX + 54;
  const barW = cardW - 108;
  const barH = 110;
  let cursor = barX;
  let seed = 0;
  for (let i = 0; i < ticket.bookingCode.length; i++) {
    seed += ticket.bookingCode.charCodeAt(i) * (i + 7);
  }
  ctx.fillStyle = '#0F172A';
  while (cursor < barX + barW - 12) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    const w = 3 + (seed % 9);
    const gap = 3 + ((seed >> 4) % 7);
    if (cursor + w <= barX + barW) {
      ctx.fillRect(cursor, barY, w, barH);
    }
    cursor += w + gap;
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = '#475569';
  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.fillText(
    `${ticket.bookingCode} · ${ticket.flightNumber || 'LHAU'} · TRAVELHALU`,
    width / 2,
    barY + barH + 36
  );

  ctx.fillStyle = '#64748B';
  ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    'Dokumen ini adalah e-ticket simulasi dari TravelHalu.',
    width / 2,
    cardY + cardH - 58
  );
  ctx.fillText(
    'Tidak berlaku untuk penerbangan atau check-in sungguhan.',
    width / 2,
    cardY + cardH - 30
  );

  triggerCanvasDownload(canvas, `TravelHalu-ETicket-${ticket.bookingCode}.png`);
}

export function downloadServiceContractAsPng(
  contract: ServiceContract,
  primaryHex = '#0CA6BA'
): void {
  const width = 1200;
  const height = 1680;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#EEF3F8';
  ctx.fillRect(0, 0, width, height);

  const cardX = 60;
  const cardY = 60;
  const cardW = width - 120;
  const cardH = height - 120;

  ctx.save();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.14)';
  ctx.shadowBlur = 36;
  ctx.shadowOffsetY = 14;
  ctx.fillStyle = '#FFFFFF';
  roundRect(ctx, cardX, cardY, cardW, cardH, 28);
  ctx.fill();
  ctx.restore();

  ctx.save();
  roundRect(ctx, cardX, cardY, cardW, 220, 28);
  ctx.clip();
  const grad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + 220);
  grad.addColorStop(0, '#0F172A');
  grad.addColorStop(1, primaryHex);
  ctx.fillStyle = grad;
  ctx.fillRect(cardX, cardY, cardW, 220);
  ctx.restore();

  ctx.fillStyle = grad;
  ctx.fillRect(cardX, cardY + 180, cardW, 40);

  ctx.fillStyle = '#FCD34D';
  ctx.font = '700 20px "JetBrains Mono", monospace';
  ctx.fillText('SURAT TUGAS & KONTRAK LAYANAN JASA RESMI', cardX + 54, cardY + 64);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 38px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(contract.companyName, cardX + 54, cardY + 114);

  ctx.fillStyle = 'rgba(255,255,255,0.82)';
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillText(
    `NO. SURAT: ${contract.contractNumber} · REG: ${contract.companyReg}`,
    cardX + 54,
    cardY + 158
  );

  ctx.fillStyle = '#D4AF37';
  ctx.fillRect(cardX, cardY + 220, cardW, 6);

  let y = cardY + 280;
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 30px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(contract.serviceName, cardX + 54, y);
  y += 38;
  ctx.fillStyle = '#64748B';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Kategori: ${contract.serviceCategory} · Mitra Resmi TravelHalu`, cardX + 54, y);

  y += 50;
  ctx.fillStyle = '#F8FAFC';
  roundRect(ctx, cardX + 54, y, cardW - 108, 250, 18);
  ctx.fill();
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.stroke();

  const col1 = cardX + 84;
  const col2 = cardX + 570;

  ctx.fillStyle = '#64748B';
  ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('PIHAK PERTAMA (PENYEDIA JASA)', col1, y + 42);
  ctx.fillText('PIHAK KEDUA (PEMESAN)', col2, y + 42);

  ctx.fillStyle = '#0F172A';
  ctx.font = '800 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(contract.personName, col1, y + 78);
  ctx.fillText(contract.clientName, col2, y + 78);

  ctx.fillStyle = '#334155';
  ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(contract.companyName.slice(0, 34), col1, y + 112);
  ctx.fillText(`${contract.phone} · ${contract.email}`, col2, y + 112);

  ctx.fillStyle = '#64748B';
  ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('ALAMAT / LOKASI PENUGASAN', col1, y + 162);
  ctx.fillText('TANGGAL & DURASI', col2, y + 162);

  ctx.fillStyle = '#0F172A';
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText((contract.address || contract.assignmentLocation).slice(0, 34), col1, y + 196);
  ctx.fillText(`${formatDateId(contract.startDate)} (${contract.durationDays} Hari)`, col2, y + 196);

  y += 305;
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('PASAL 1 — RUANG LINGKUP PENUGASAN RESMI', cardX + 54, y);

  y += 36;
  ctx.fillStyle = '#334155';
  ctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
  contract.serviceScope.forEach((item, idx) => {
    const lines = wrapTextLines(`${idx + 1}. ${item}`, 68);
    lines.forEach((line) => {
      ctx.fillText(line, cardX + 54, y);
      y += 30;
    });
    y += 6;
  });

  y += 18;
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('PASAL 2 — FASILITAS TAMBAHAN & INSTRUKSI KHUSUS', cardX + 54, y);
  y += 36;

  const extraText =
    (contract.addons.length > 0 ? contract.addons.join(', ') : 'Paket Layanan Standar') +
    (contract.specialInstructions ? ` | Catatan: ${contract.specialInstructions}` : '');
  ctx.fillStyle = '#334155';
  ctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
  wrapTextLines(extraText, 68)
    .slice(0, 3)
    .forEach((line) => {
      ctx.fillText(line, cardX + 54, y);
      y += 30;
    });

  const footerBoxY = cardY + cardH - 360;
  ctx.fillStyle = '#F8FAFC';
  roundRect(ctx, cardX + 54, footerBoxY, cardW - 108, 170, 18);
  ctx.fill();
  ctx.strokeStyle = '#E2E8F0';
  ctx.stroke();

  ctx.fillStyle = '#64748B';
  ctx.font = '700 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`NILAI KONTRAK SIMULASI (${contract.paymentMethod})`, cardX + 84, footerBoxY + 48);

  ctx.fillStyle = primaryHex;
  ctx.font = '800 36px "JetBrains Mono", monospace';
  ctx.fillText(formatMiliarToRupiah(contract.totalPriceMiliar), cardX + 84, footerBoxY + 98);

  ctx.fillStyle = '#475569';
  ctx.font = '600 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Status: LUNAS & PERSONEL SIAP BERTUGAS', cardX + 84, footerBoxY + 138);

  ctx.save();
  ctx.translate(cardX + cardW - 210, footerBoxY + 85);
  ctx.rotate(-0.14);
  ctx.strokeStyle = '#059669';
  ctx.lineWidth = 4;
  roundRect(ctx, -110, -40, 220, 80, 12);
  ctx.stroke();
  ctx.fillStyle = '#059669';
  ctx.textAlign = 'center';
  ctx.font = '800 20px "JetBrains Mono", monospace';
  ctx.fillText('DISAHKAN RESMI', 0, -4);
  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillText('PARODI TRAVELHALU', 0, 22);
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#64748B';
  ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    'Dokumen ini adalah kontrak & surat tugas simulasi dari TravelHalu.',
    width / 2,
    cardY + cardH - 64
  );
  ctx.fillText(
    'Nama perusahaan dan perjanjian bersifat fiktif/parodi hiburan tanpa ikatan hukum sungguhan.',
    width / 2,
    cardY + cardH - 34
  );

  triggerCanvasDownload(canvas, `TravelHalu-Kontrak-${contract.contractNumber}.png`);
}

function triggerCanvasDownload(canvas: HTMLCanvasElement, filename: string) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
