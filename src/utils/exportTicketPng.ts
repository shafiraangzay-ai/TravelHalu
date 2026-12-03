import { BookingTicket, SearchCategory, ServiceContract } from '../types';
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

function wrapTextByWidth(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const clean = text.trim();
  if (!clean) return [];

  const paragraphs = clean.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/);
    let current = '';

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) {
          lines.push(current);
          current = '';
        }
        // Handle single very long unbroken word (e.g., email/URL)
        if (ctx.measureText(word).width > maxWidth) {
          let chunk = '';
          for (const ch of word) {
            if (ctx.measureText(chunk + ch).width <= maxWidth) {
              chunk += ch;
            } else {
              if (chunk) lines.push(chunk);
              chunk = ch;
            }
          }
          current = chunk;
        } else {
          current = word;
        }
      }
    }
    if (current) lines.push(current);
  }

  return lines;
}

function getHeaderColors(primaryHex: string): { from: string; to: string } {
  if (typeof window !== 'undefined' && document?.documentElement) {
    const style = getComputedStyle(document.documentElement);
    const cssFrom = style.getPropertyValue('--th-header-from').trim();
    const cssTo = style.getPropertyValue('--th-primary-dark').trim();
    if (cssFrom && cssTo) {
      return { from: cssFrom, to: cssTo };
    }
  }
  const normalized = primaryHex.toLowerCase();
  if (normalized === '#b48a28') {
    return { from: '#0F172A', to: '#1E293B' };
  }
  if (normalized === '#6d28d9') {
    return { from: '#3B1D7A', to: '#5B21B6' };
  }
  if (normalized === '#059669') {
    return { from: '#064E3B', to: '#047857' };
  }
  return { from: '#0062B8', to: '#0194F3' };
}

function getCategorySubtitle(category: SearchCategory): string {
  switch (category) {
    case 'kereta':
      return 'E-TICKET • TIKET KERETA';
    case 'yacht':
      return 'E-TICKET • SEWA YACHT';
    case 'hotel':
      return 'E-TICKET • HOTEL MEWAH';
    case 'xperience':
      return 'E-TICKET • XPERIENCE VIP';
    default:
      return 'E-TICKET • TIKET PESAWAT';
  }
}

function drawRouteVectorIcon(
  ctx: CanvasRenderingContext2D,
  category: SearchCategory,
  cx: number,
  cy: number,
  color: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;

  if (category === 'pesawat') {
    // Crisp silhouette airplane pointing right
    ctx.beginPath();
    ctx.moveTo(13, 0);
    ctx.lineTo(4, -2.5);
    ctx.lineTo(-4, -12);
    ctx.lineTo(-7.5, -12);
    ctx.lineTo(-2.5, -2.5);
    ctx.lineTo(-9, -2);
    ctx.lineTo(-12, -6);
    ctx.lineTo(-14, -6);
    ctx.lineTo(-11.5, 0);
    ctx.lineTo(-14, 6);
    ctx.lineTo(-12, 6);
    ctx.lineTo(-9, 2);
    ctx.lineTo(-2.5, 2.5);
    ctx.lineTo(-7.5, 12);
    ctx.lineTo(-4, 12);
    ctx.lineTo(4, 2.5);
    ctx.closePath();
    ctx.fill();
  } else {
    // Clean crisp forward arrow for train / yacht / hotel / xperience
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-11, 0);
    ctx.lineTo(10, 0);
    ctx.moveTo(4, -6);
    ctx.lineTo(11, 0);
    ctx.lineTo(4, 6);
    ctx.stroke();
  }

  ctx.restore();
}

export function downloadTicketAsPng(ticket: BookingTicket, primaryHex = '#0194F3'): void {
  const width = 900;
  const padX = 52;
  const contentW = width - padX * 2;
  const headerH = 176;

  // Offscreen canvas for accurate pixel text measurement before setting final height
  const measureCanvas = document.createElement('canvas');
  const mCtx = measureCanvas.getContext('2d');
  if (!mCtx) return;

  const LABEL_FONT = '500 22px "Plus Jakarta Sans", -apple-system, sans-serif';
  const VALUE_FONT = '700 31px "Plus Jakarta Sans", -apple-system, sans-serif';
  const VALUE_MONO_FONT = '700 31px "JetBrains Mono", "Plus Jakarta Sans", monospace';
  const SUB_FONT = '500 23px "Plus Jakarta Sans", -apple-system, sans-serif';
  const MICRO_FONT = '500 20px "Plus Jakarta Sans", -apple-system, sans-serif';

  const VALUE_LH = 42;
  const SUB_LH = 32;
  const MICRO_LH = 28;
  const BLOCK_GAP = 36;

  interface TextBlock {
    label: string;
    valueLines: string[];
    valueMono?: boolean;
    subLines?: string[];
    microLines?: string[];
    isRoute?: boolean;
    routeInline?: boolean;
    originLabel?: string;
    destLabel?: string;
  }

  const passengerLabel =
    ticket.category === 'hotel' || ticket.category === 'xperience'
      ? 'Nama Tamu'
      : 'Nama Penumpang';

  const originText = `${ticket.originName} (${ticket.originCode})`;
  const destText = `${ticket.destinationName} (${ticket.destinationCode})`;
  mCtx.font = VALUE_FONT;
  const originW = mCtx.measureText(originText).width;
  const destW = mCtx.measureText(destText).width;
  const iconSlotW = 46;
  const routeInline = originW + iconSlotW + destW <= contentW;

  const routeMeta = `${ticket.cabinClass} • ${ticket.providerName}${
    ticket.flightNumber ? ` (${ticket.flightNumber})` : ''
  }`;
  const hubText =
    ticket.originTerminal && ticket.destinationTerminal
      ? `${ticket.originTerminal} → ${ticket.destinationTerminal}`
      : ticket.originTerminal || ticket.destinationTerminal || '';

  const seatInfo = [
    ticket.seat,
    ticket.gate,
    ticket.aircraftType && ticket.aircraftType !== ticket.cabinClass ? ticket.aircraftType : '',
  ]
    .filter(Boolean)
    .join(' • ');

  const addonSummary =
    ticket.addons.length > 0
      ? ticket.addons.join(' • ')
      : 'Layanan VVIP Standar TravelHalu';

  const customSummary =
    ticket.customDetails && ticket.customDetails.length > 0
      ? ticket.customDetails.map((d) => `${d.label}: ${d.value}`).join(' • ')
      : '';

  const blocks: TextBlock[] = [];

  const pushBlock = (
    label: string,
    value: string,
    opts?: {
      valueMono?: boolean;
      sub?: string;
      micro?: string;
    }
  ) => {
    mCtx.font = opts?.valueMono ? VALUE_MONO_FONT : VALUE_FONT;
    const valueLines = wrapTextByWidth(mCtx, value, contentW);
    mCtx.font = SUB_FONT;
    const subLines = opts?.sub ? wrapTextByWidth(mCtx, opts.sub, contentW) : undefined;
    mCtx.font = MICRO_FONT;
    const microLines = opts?.micro ? wrapTextByWidth(mCtx, opts.micro, contentW) : undefined;

    blocks.push({
      label,
      valueLines,
      valueMono: opts?.valueMono,
      subLines,
      microLines,
    });
  };

  pushBlock(passengerLabel, ticket.passengerName);

  pushBlock('Tanggal', formatDateId(ticket.travelDate), {
    sub: `${ticket.departTime} – ${ticket.arriveTime} • ${ticket.duration}`,
  });

  // Route block
  mCtx.font = SUB_FONT;
  const routeSubLines = wrapTextByWidth(mCtx, routeMeta, contentW);
  mCtx.font = MICRO_FONT;
  const routeMicroLines = hubText ? wrapTextByWidth(mCtx, hubText, contentW) : undefined;
  mCtx.font = VALUE_FONT;
  blocks.push({
    label: 'Rute',
    valueLines: routeInline
      ? [`${originText}  →  ${destText}`]
      : [...wrapTextByWidth(mCtx, originText, contentW - 36), ...wrapTextByWidth(mCtx, destText, contentW)],
    subLines: routeSubLines,
    microLines: routeMicroLines,
    isRoute: true,
    routeInline,
    originLabel: originText,
    destLabel: destText,
  });

  pushBlock(
    'Jumlah',
    `${ticket.passengers} ${ticket.category === 'hotel' || ticket.category === 'xperience' ? 'tamu' : 'orang'}`,
    {
      sub: seatInfo,
    }
  );

  pushBlock('Total Dibayar (virtual)', formatMiliarToRupiah(ticket.totalPriceMiliar), {
    valueMono: true,
  });

  if (customSummary) {
    pushBlock('Rincian Khusus', customSummary);
  }

  pushBlock('Add-ons', addonSummary);

  pushBlock('Metode pembayaran', ticket.paymentMethod);

  pushBlock('Kontak & Alamat', `${ticket.phone} • ${ticket.email}`, {
    sub: ticket.address || 'Jln. ImajinasiKu No. 67',
  });

  // Calculate exact height dynamically
  let yCursor = headerH + 54;
  for (const b of blocks) {
    yCursor += 30; // label height + gap to value
    if (b.isRoute && !b.routeInline) {
      mCtx.font = VALUE_FONT;
      const oLines = wrapTextByWidth(mCtx, b.originLabel || '', contentW - 36);
      const dLines = wrapTextByWidth(mCtx, b.destLabel || '', contentW);
      yCursor += (oLines.length + dLines.length) * VALUE_LH;
    } else {
      yCursor += Math.max(1, b.valueLines.length) * VALUE_LH;
    }
    if (b.subLines && b.subLines.length > 0) {
      yCursor += 6 + b.subLines.length * SUB_LH;
    }
    if (b.microLines && b.microLines.length > 0) {
      yCursor += 4 + b.microLines.length * MICRO_LH;
    }
    yCursor += BLOCK_GAP;
  }

  const divY = yCursor + 8;
  const barY = divY + 46;
  const barH = 122;
  const codeY = barY + barH + 40;
  const footNoteY = codeY + 42;
  const totalHeight = footNoteY + 44;

  // Create actual export canvas with exact measured dimensions
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = totalHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Clean crisp white ticket surface
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, totalHeight);

  // Header banner
  const { from, to } = getHeaderColors(primaryHex);
  const headerGrad = ctx.createLinearGradient(0, 0, width, headerH);
  headerGrad.addColorStop(0, from);
  headerGrad.addColorStop(1, to);
  ctx.fillStyle = headerGrad;
  ctx.fillRect(0, 0, width, headerH);

  // Brand title & subtitle (left)
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 44px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('TravelHalu', padX, 78);

  ctx.fillStyle = 'rgba(255,255,255,0.84)';
  ctx.font = '500 20px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText(getCategorySubtitle(ticket.category), padX, 122);

  // Booking code (right)
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255,255,255,0.84)';
  ctx.font = '500 21px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('Kode Booking', width - padX, 68);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 40px "Plus Jakarta Sans", "JetBrains Mono", sans-serif';
  ctx.fillText(ticket.bookingCode, width - padX, 122);
  ctx.textAlign = 'left';

  // Render all stacked field blocks
  let y = headerH + 54;
  for (const b of blocks) {
    ctx.fillStyle = '#64748B';
    ctx.font = LABEL_FONT;
    ctx.fillText(b.label, padX, y);
    y += 38;

    ctx.fillStyle = '#0F172A';
    ctx.font = b.valueMono ? VALUE_MONO_FONT : VALUE_FONT;

    if (b.isRoute) {
      if (b.routeInline) {
        const originStr = b.originLabel || '';
        const destStr = b.destLabel || '';
        ctx.fillText(originStr, padX, y);
        const oWidth = ctx.measureText(originStr).width;
        drawRouteVectorIcon(ctx, ticket.category, padX + oWidth + 23, y - 10, '#0F172A');
        ctx.fillText(destStr, padX + oWidth + 46, y);
        y += VALUE_LH;
      } else {
        const oLines = wrapTextByWidth(ctx, b.originLabel || '', contentW - 36);
        for (let i = 0; i < oLines.length; i++) {
          ctx.fillText(oLines[i], padX, y);
          if (i === oLines.length - 1) {
            const lineW = ctx.measureText(oLines[i]).width;
            drawRouteVectorIcon(ctx, ticket.category, padX + lineW + 22, y - 10, '#0F172A');
          }
          y += VALUE_LH;
        }
        const dLines = wrapTextByWidth(ctx, b.destLabel || '', contentW);
        for (const dLine of dLines) {
          ctx.fillText(dLine, padX, y);
          y += VALUE_LH;
        }
      }
      y -= 8; // align baseline gap cleanly before subtext
    } else {
      for (const line of b.valueLines) {
        ctx.fillText(line, padX, y);
        y += VALUE_LH;
      }
      y -= 8;
    }

    if (b.subLines && b.subLines.length > 0) {
      y += 6;
      ctx.fillStyle = '#475569';
      ctx.font = SUB_FONT;
      for (const sLine of b.subLines) {
        ctx.fillText(sLine, padX, y);
        y += SUB_LH;
      }
      y -= 4;
    }

    if (b.microLines && b.microLines.length > 0) {
      y += 4;
      ctx.fillStyle = '#64748B';
      ctx.font = MICRO_FONT;
      for (const mLine of b.microLines) {
        ctx.fillText(mLine, padX, y);
        y += MICRO_LH;
      }
      y -= 4;
    }

    y += BLOCK_GAP;
  }

  // Perforated dashed tear-off divider + side cutout notches
  ctx.save();
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(22, divY);
  ctx.lineTo(width - 22, divY);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#E2E8F0';
  ctx.beginPath();
  ctx.arc(0, divY, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(width, divY, 18, 0, Math.PI * 2);
  ctx.fill();

  // Crisp centered barcode
  const barW = 540;
  const barX = (width - barW) / 2;
  let cursor = barX;
  let seed = 0;
  for (let i = 0; i < ticket.bookingCode.length; i++) {
    seed += ticket.bookingCode.charCodeAt(i) * (i + 7);
  }
  ctx.fillStyle = '#0F172A';
  while (cursor < barX + barW - 8) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    const w = 3 + (seed % 9);
    const gap = 3 + ((seed >> 4) % 7);
    if (cursor + w <= barX + barW) {
      ctx.fillRect(cursor, barY, w, barH);
    }
    cursor += w + gap;
  }

  // Spaced tracking code below barcode
  ctx.textAlign = 'center';
  ctx.fillStyle = '#1E293B';
  ctx.font = '500 24px "Plus Jakarta Sans", "JetBrains Mono", sans-serif';
  ctx.fillText(ticket.bookingCode.split('').join(' '), width / 2, codeY);

  // Clean subtle simulation note
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 17px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText(
    'Dokumen simulasi TravelHalu · Tidak berlaku untuk perjalanan sungguhan',
    width / 2,
    footNoteY
  );

  triggerCanvasDownload(canvas, `TravelHalu-ETicket-${ticket.bookingCode}.png`);
}

export function downloadServiceContractAsPng(
  contract: ServiceContract,
  primaryHex = '#0194F3'
): void {
  const width = 960;
  const padX = 52;
  const contentW = width - padX * 2;
  const headerH = 196;

  const measureCanvas = document.createElement('canvas');
  const mCtx = measureCanvas.getContext('2d');
  if (!mCtx) return;

  const LABEL_FONT = '600 20px "Plus Jakarta Sans", -apple-system, sans-serif';
  const TITLE_FONT = '800 32px "Plus Jakarta Sans", -apple-system, sans-serif';
  const VALUE_FONT = '700 26px "Plus Jakarta Sans", -apple-system, sans-serif';
  const BODY_FONT = '500 22px "Plus Jakarta Sans", -apple-system, sans-serif';

  mCtx.font = TITLE_FONT;
  const serviceTitleLines = wrapTextByWidth(mCtx, contract.serviceName, contentW);

  mCtx.font = BODY_FONT;
  const scopeBlocks = contract.serviceScope.map((item, idx) =>
    wrapTextByWidth(mCtx, `${idx + 1}. ${item}`, contentW)
  );

  const extraText =
    (contract.addons.length > 0 ? contract.addons.join(' • ') : 'Paket Layanan Standar Perusahaan') +
    (contract.specialInstructions ? ` • Catatan: ${contract.specialInstructions}` : '');
  const extraLines = wrapTextByWidth(mCtx, extraText, contentW);

  mCtx.font = VALUE_FONT;
  const addressLines = wrapTextByWidth(
    mCtx,
    contract.address || contract.assignmentLocation,
    contentW
  );
  const contactLines = wrapTextByWidth(mCtx, `${contract.phone} • ${contract.email}`, contentW);

  // Measure vertical cursor cleanly
  let yCursor = headerH + 48;
  yCursor += serviceTitleLines.length * 40 + 36; // title + category subtitle
  yCursor += 38;

  // Party & details stacked blocks
  yCursor += 28 + 36 + 32 + 28; // Pihak Pertama
  yCursor += 28 + 36 + contactLines.length * 30 + 28; // Pihak Kedua
  yCursor += 28 + addressLines.length * 34 + 28; // Lokasi / Alamat
  yCursor += 28 + 36 + 36; // Tanggal & Durasi

  // Pasal 1
  yCursor += 38;
  for (const sLines of scopeBlocks) {
    yCursor += sLines.length * 31 + 10;
  }
  yCursor += 26;

  // Pasal 2
  yCursor += 38 + extraLines.length * 31 + 36;

  const summaryBoxY = yCursor;
  const summaryBoxH = 180;
  const totalHeight = summaryBoxY + summaryBoxH + 110;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = totalHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, totalHeight);

  // Header
  const { from, to } = getHeaderColors(primaryHex);
  const grad = ctx.createLinearGradient(0, 0, width, headerH);
  grad.addColorStop(0, from);
  grad.addColorStop(1, to);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, headerH);

  ctx.fillStyle = '#FCD34D';
  ctx.font = '700 18px "JetBrains Mono", monospace';
  ctx.fillText('SURAT TUGAS & KONTRAK LAYANAN JASA RESMI', padX, 54);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 34px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText(contract.companyName, padX, 102);

  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.font = '500 19px "JetBrains Mono", monospace';
  ctx.fillText(
    `NO. SURAT: ${contract.contractNumber} • REG: ${contract.companyReg}`,
    padX,
    146
  );

  // Title & Category
  let y = headerH + 48;
  ctx.fillStyle = '#0F172A';
  ctx.font = TITLE_FONT;
  for (const line of serviceTitleLines) {
    ctx.fillText(line, padX, y);
    y += 40;
  }
  ctx.fillStyle = '#64748B';
  ctx.font = '600 21px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText(`Kategori: ${contract.serviceCategory} • Mitra Resmi TravelHalu`, padX, y);
  y += 46;

  const drawContractField = (label: string, lines: string[], subLines?: string[]) => {
    ctx.fillStyle = '#64748B';
    ctx.font = LABEL_FONT;
    ctx.fillText(label, padX, y);
    y += 32;

    ctx.fillStyle = '#0F172A';
    ctx.font = VALUE_FONT;
    for (const line of lines) {
      ctx.fillText(line, padX, y);
      y += 34;
    }

    if (subLines && subLines.length > 0) {
      ctx.fillStyle = '#475569';
      ctx.font = BODY_FONT;
      for (const s of subLines) {
        ctx.fillText(s, padX, y);
        y += 30;
      }
    }
    y += 18;
  };

  drawContractField('Pihak Pertama (Penyedia Jasa)', [contract.personName], [contract.companyName]);
  drawContractField('Pihak Kedua (Pemesan)', [contract.clientName], contactLines);
  drawContractField('Alamat / Lokasi Penugasan', addressLines);
  drawContractField('Tanggal & Durasi', [
    `${formatDateId(contract.startDate)} (${contract.durationDays} Hari Bertugas)`,
  ]);

  y += 8;
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 22px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('PASAL 1 — RUANG LINGKUP PENUGASAN RESMI', padX, y);
  y += 34;

  ctx.fillStyle = '#334155';
  ctx.font = BODY_FONT;
  for (const sLines of scopeBlocks) {
    for (const line of sLines) {
      ctx.fillText(line, padX, y);
      y += 31;
    }
    y += 10;
  }

  y += 16;
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 22px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('PASAL 2 — FASILITAS TAMBAHAN & INSTRUKSI KHUSUS', padX, y);
  y += 34;

  ctx.fillStyle = '#334155';
  ctx.font = BODY_FONT;
  for (const line of extraLines) {
    ctx.fillText(line, padX, y);
    y += 31;
  }

  // Summary box + official stamp
  const boxY = Math.max(y + 24, summaryBoxY);
  ctx.fillStyle = '#F8FAFC';
  roundRect(ctx, padX, boxY, contentW, summaryBoxH, 20);
  ctx.fill();
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#64748B';
  ctx.font = '600 19px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText(`NILAI KONTRAK SIMULASI (${contract.paymentMethod})`, padX + 30, boxY + 46);

  ctx.fillStyle = primaryHex;
  ctx.font = '800 34px "JetBrains Mono", monospace';
  ctx.fillText(formatMiliarToRupiah(contract.totalPriceMiliar), padX + 30, boxY + 98);

  ctx.fillStyle = '#059669';
  ctx.font = '700 19px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('Status: LUNAS & PERSONEL SIAP BERTUGAS', padX + 30, boxY + 142);

  ctx.save();
  ctx.translate(width - padX - 135, boxY + 92);
  ctx.rotate(-0.12);
  ctx.strokeStyle = '#059669';
  ctx.lineWidth = 4;
  roundRect(ctx, -104, -38, 208, 76, 12);
  ctx.stroke();
  ctx.fillStyle = '#059669';
  ctx.textAlign = 'center';
  ctx.font = '800 19px "JetBrains Mono", monospace';
  ctx.fillText('DISAHKAN RESMI', 0, -4);
  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.fillText('PARODI TRAVELHALU', 0, 20);
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 17px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText(
    'Dokumen simulasi TravelHalu · Nama perusahaan dan perjanjian bersifat fiktif/parodi hiburan.',
    width / 2,
    boxY + summaryBoxH + 54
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
