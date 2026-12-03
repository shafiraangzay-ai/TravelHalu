export function formatMiliarToRupiah(miliar: number): string {
  const full = Math.round(miliar * 1_000_000_000);
  return 'Rp ' + full.toLocaleString('id-ID');
}

export function formatMiliarShort(miliar: number): string {
  if (miliar >= 1000) {
    const triliun = miliar / 1000;
    return `Rp ${triliun.toLocaleString('id-ID', { maximumFractionDigits: 2 })} Triliun`;
  }
  return `Rp ${miliar.toLocaleString('id-ID')} Miliar`;
}

export function formatTriliunBalance(triliun: number): string {
  if (triliun <= 0) return 'Rp 0';
  if (triliun >= 1) {
    return `Rp ${triliun.toLocaleString('id-ID', { maximumFractionDigits: 3 })} Triliun`;
  }
  const miliar = Math.round(triliun * 1_000_000) / 1_000;
  if (miliar >= 1) {
    return `Rp ${miliar.toLocaleString('id-ID', { maximumFractionDigits: 3 })} Miliar`;
  }
  const juta = Math.round(triliun * 1_000_000);
  if (juta >= 1) {
    return `Rp ${juta.toLocaleString('id-ID')} Juta`;
  }
  const full = Math.round(triliun * 1_000_000_000_000);
  return 'Rp ' + full.toLocaleString('id-ID');
}

export function generateBookingCode(): string {
  const num = Math.floor(100 + Math.random() * 899);
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const suffix = chars[Math.floor(Math.random() * chars.length)];
  return `HALU-${num}${suffix}`;
}

export function formatDateId(dateStr: string): string {
  if (!dateStr) return 'Senin, 14 Des 2026';
  try {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('id-ID', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}
