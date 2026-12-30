import React, { useEffect, useState } from 'react';
import {
  X,
  Ticket,
  Minus,
  Plus,
  Printer,
  RotateCcw,
  Crown,
  Award,
} from 'lucide-react';
import { PRICING_TIERS } from '../data/eventData';
import { Translations } from '../data/translations';

interface TicketModalProps {
  isOpen: boolean;
  initialTierId: string;
  t: Translations['ticketModal'];
  localizedTiers: Translations['pricing']['tiers'];
  onClose: () => void;
  onSuccess: (message: string) => void;
  onFireworks: () => void;
}

interface BookingRecord {
  code: string;
  tierId: string;
  tierName: string;
  quantity: number;
  total: number;
  fullName: string;
  contact: string;
  createdAt: string;
}

function formatSom(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so'm`;
}

function generateTicketCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `#2027-UZ-${digits}`;
}

// Deterministic 11x11 QR-style matrix seeded from ticket code
function buildMatrix(seedStr: string): boolean[][] {
  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const size = 11;
  const grid: boolean[][] = [];
  for (let r = 0; r < size; r++) {
    const row: boolean[] = [];
    for (let c = 0; c < size; c++) {
      const inTL = r < 3 && c < 3;
      const inTR = r < 3 && c >= size - 3;
      const inBL = r >= size - 3 && c < 3;
      if (inTL || inTR || inBL) {
        const localR = inBL ? r - (size - 3) : r;
        const localC = inTR ? c - (size - 3) : c;
        const isBorder = localR === 0 || localR === 2 || localC === 0 || localC === 2;
        const isCenter = localR === 1 && localC === 1;
        row.push(isBorder || isCenter);
      } else {
        hash ^= (hash << 13) + r * 31 + c * 17;
        hash = Math.imul(hash, 1597334677);
        row.push((hash >>> 0) % 10 > 4);
      }
    }
    grid.push(row);
  }
  return grid;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, r);
  } else {
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
}

function drawSnowStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  alpha: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = `rgba(255, 226, 152, ${alpha})`;
  ctx.lineWidth = Math.max(1.2, radius * 0.08);
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((Math.PI / 3) * i);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -radius);
    ctx.stroke();

    const b = radius * 0.58;
    const len = radius * 0.3;
    ctx.beginPath();
    ctx.moveTo(0, -b);
    ctx.lineTo(-len * 0.75, -b - len * 0.58);
    ctx.moveTo(0, -b);
    ctx.lineTo(len * 0.75, -b - len * 0.58);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function downloadGoldenCrimsonTicketPng(
  record: BookingRecord,
  t: Translations['ticketModal']
) {
  const W = 1600;
  const H = 720;
  const tearX = 1140;
  const notchR = 26;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  // Clip boarding pass silhouette with semicircular punch-outs at tear line
  ctx.save();
  ctx.beginPath();
  const r = 38;
  ctx.moveTo(r, 0);
  ctx.lineTo(tearX - notchR, 0);
  ctx.arc(tearX, 0, notchR, Math.PI, 0, true);
  ctx.lineTo(W - r, 0);
  ctx.arcTo(W, 0, W, r, r);
  ctx.lineTo(W, H - r);
  ctx.arcTo(W, H, W - r, H, r);
  ctx.lineTo(tearX + notchR, H);
  ctx.arc(tearX, H, notchR, 0, Math.PI, true);
  ctx.lineTo(r, H);
  ctx.arcTo(0, H, 0, H - r, r);
  ctx.lineTo(0, r);
  ctx.arcTo(0, 0, r, 0, r);
  ctx.closePath();
  ctx.clip();

  // Deep golden-crimson luxury velvet gradient background
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#460a14');
  bg.addColorStop(0.42, '#7d1626');
  bg.addColorStop(0.72, '#5c0f1b');
  bg.addColorStop(1, '#26060b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Diagonal brushed crimson sheen
  const sheen = ctx.createLinearGradient(120, 0, 960, H);
  sheen.addColorStop(0, 'rgba(255, 224, 140, 0)');
  sheen.addColorStop(0.48, 'rgba(255, 218, 128, 0.08)');
  sheen.addColorStop(0.55, 'rgba(255, 240, 190, 0.14)');
  sheen.addColorStop(0.62, 'rgba(255, 218, 128, 0.05)');
  sheen.addColorStop(1, 'rgba(255, 224, 140, 0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, W, H);

  // Warm radial golden glow behind headline & seal
  const topGlow = ctx.createRadialGradient(240, 140, 20, 240, 140, 420);
  topGlow.addColorStop(0, 'rgba(245, 196, 105, 0.24)');
  topGlow.addColorStop(0.6, 'rgba(242, 76, 76, 0.12)');
  topGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, 900, 560);

  // Right stub slightly deeper tone for authentic boarding pass split
  ctx.fillStyle = 'rgba(20, 4, 8, 0.34)';
  ctx.fillRect(tearX, 0, W - tearX, H);

  // Subtle decorative crystalline snowflakes in background
  drawSnowStar(ctx, 980, 118, 52, 0.14);
  drawSnowStar(ctx, 1050, 250, 26, 0.12);
  drawSnowStar(ctx, 88, 585, 36, 0.12);
  drawSnowStar(ctx, 1490, 112, 34, 0.13);
  drawSnowStar(ctx, 1240, 620, 24, 0.11);

  // Subtle diagonal gold dots pattern on bottom-left
  ctx.fillStyle = 'rgba(255, 226, 152, 0.07)';
  for (let gx = 40; gx < tearX - 30; gx += 48) {
    for (let gy = 48; gy < H - 40; gy += 48) {
      ctx.beginPath();
      ctx.arc(gx, gy, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Brushed gold metallic gradient
  const goldGrad = ctx.createLinearGradient(0, 0, W, H);
  goldGrad.addColorStop(0, '#fff0b8');
  goldGrad.addColorStop(0.28, '#e3b24c');
  goldGrad.addColorStop(0.55, '#fff4cf');
  goldGrad.addColorStop(0.8, '#c9932c');
  goldGrad.addColorStop(1, '#f9e29c');

  // Outer & inner metallic gold frames
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 10;
  drawRoundedRect(ctx, 22, 22, W - 44, H - 44, 28);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 232, 168, 0.35)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 38, 38, W - 76, H - 76, 20);
  ctx.stroke();

  // Top gold accent ribbon bar
  ctx.fillStyle = goldGrad;
  ctx.fillRect(72, 76, 110, 6);

  // Eyebrow / Boarding Pass title
  ctx.fillStyle = '#f9e29c';
  ctx.font = 'bold 24px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`★  ${t.boardingTitle}  ·  ${t.vipBadge}`, 202, 88);

  // Main Headline
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 84px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.fillText('YANGI YIL 2027', 72, 190);

  // Venue & Date subtitle
  ctx.fillStyle = 'rgba(255, 240, 210, 0.9)';
  ctx.font = '600 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${t.venueValue.toUpperCase()}   •   ${t.dateLabel.toUpperCase()}`, 72, 244);

  // Hairline gold divider
  const divGrad = ctx.createLinearGradient(72, 0, tearX - 64, 0);
  divGrad.addColorStop(0, '#f9e29c');
  divGrad.addColorStop(0.7, 'rgba(249, 226, 156, 0.45)');
  divGrad.addColorStop(1, 'rgba(249, 226, 156, 0)');
  ctx.fillStyle = divGrad;
  ctx.fillRect(72, 282, tearX - 136, 2.5);

  // Boarding Pass Data Fields
  const drawField = (
    label: string,
    value: string,
    x: number,
    y: number,
    valueColor = '#ffffff',
    font = '700 38px "Outfit", "Plus Jakarta Sans", sans-serif'
  ) => {
    ctx.fillStyle = 'rgba(249, 226, 156, 0.85)';
    ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(label.toUpperCase(), x, y);
    ctx.fillStyle = valueColor;
    ctx.font = font;
    ctx.fillText(value, x, y + 48);
  };

  drawField(t.guestLabel, record.fullName.slice(0, 24), 72, 344, '#ffffff', '800 44px "Outfit", "Plus Jakarta Sans", sans-serif');
  drawField(t.tierLabel, `${record.tierName} (×${record.quantity})`, 680, 344, '#f9e29c');
  drawField(t.ticketIdLabel, record.code, 72, 476, '#f9e29c', '700 38px monospace');
  drawField(t.totalLabel, formatSom(record.total), 480, 476, '#ffffff');

  // Footer authenticity line
  ctx.fillStyle = 'rgba(255, 240, 210, 0.72)';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('JUNIOR IT ACADEMY 2027  •  OFFICIAL GOLDEN ENTRY PASS', 72, 640);

  // Embossed Golden Wax Seal: "Ahliddin — Yosh Ijodkor"
  const sealX = 960;
  const sealY = 532;
  const sealOuter = 112;

  ctx.save();
  ctx.translate(sealX, sealY);
  // Subtle seal glow shadow
  ctx.shadowColor = 'rgba(245, 196, 105, 0.45)';
  ctx.shadowBlur = 24;

  // Starburst outer rim
  const points = 24;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? sealOuter : sealOuter - 9;
    const ang = (Math.PI / points) * i;
    const px = Math.cos(ang) * rad;
    const py = Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  const sealGrad = ctx.createRadialGradient(-24, -24, 10, 0, 0, sealOuter);
  sealGrad.addColorStop(0, '#fff4cc');
  sealGrad.addColorStop(0.55, '#dfb043');
  sealGrad.addColorStop(1, '#9c6e17');
  ctx.fillStyle = sealGrad;
  ctx.fill();
  ctx.shadowBlur = 0;

  // Inner crimson enamel ring
  ctx.beginPath();
  ctx.arc(0, 0, 86, 0, Math.PI * 2);
  ctx.fillStyle = '#5c0f1b';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#f9e29c';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, 77, 0, Math.PI * 2);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(249, 226, 156, 0.55)';
  ctx.stroke();

  // Seal text
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f9e29c';
  ctx.font = '800 18px "Outfit", sans-serif';
  ctx.fillText('★ OFFICIAL SEAL ★', 0, -34);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 22px "Outfit", sans-serif';
  ctx.fillText('AHLIDDIN', 0, -2);

  ctx.fillStyle = '#f9e29c';
  ctx.font = '700 17px "Outfit", sans-serif';
  ctx.fillText('YOSH IJODKOR', 0, 24);

  ctx.fillStyle = 'rgba(255, 244, 204, 0.85)';
  ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('IT ACADEMY · 2027', 0, 48);
  ctx.restore();

  // Dashed golden perforation tear line
  ctx.save();
  ctx.strokeStyle = 'rgba(249, 226, 156, 0.55)';
  ctx.lineWidth = 3.5;
  ctx.setLineDash([12, 12]);
  ctx.beginPath();
  ctx.moveTo(tearX, notchR + 12);
  ctx.lineTo(tearX, H - notchR - 12);
  ctx.stroke();
  ctx.restore();

  // Right stub content: Route, QR Matrix, Barcode, VIP Verified Pill
  const stubCX = tearX + (W - tearX) / 2;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f9e29c';
  ctx.font = '800 22px "Outfit", sans-serif';
  ctx.fillText('SKD  ✈  TAS', stubCX, 108);
  ctx.fillStyle = 'rgba(255, 240, 210, 0.78)';
  ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('31 DEK 2026 · 20:00', stubCX, 138);

  // White rounded QR container
  const qrBoxSize = 276;
  const qrX = stubCX - qrBoxSize / 2;
  const qrY = 176;
  ctx.fillStyle = '#ffffff';
  drawRoundedRect(ctx, qrX, qrY, qrBoxSize, qrBoxSize, 26);
  ctx.fill();

  const matrix = buildMatrix(record.code);
  const cell = 20;
  const matStartX = stubCX - (cell * 11) / 2;
  const matStartY = qrY + (qrBoxSize - cell * 11) / 2;
  ctx.fillStyle = '#5c0f1b';
  for (let mr = 0; mr < 11; mr++) {
    for (let mc = 0; mc < 11; mc++) {
      if (matrix[mr][mc]) {
        drawRoundedRect(
          ctx,
          matStartX + mc * cell,
          matStartY + mr * cell,
          cell - 2,
          cell - 2,
          3
        );
        ctx.fill();
      }
    }
  }

  // Ticket code below QR
  ctx.fillStyle = '#f9e29c';
  ctx.font = '700 26px monospace';
  ctx.fillText(record.code, stubCX, 498);

  // Decorative crisp barcode strip
  const barStartX = stubCX - 122;
  const barY = 524;
  ctx.fillStyle = 'rgba(255, 244, 204, 0.85)';
  let bx = barStartX;
  for (let i = 0; i < 42; i++) {
    const bw = (i * 7 + record.code.charCodeAt(i % record.code.length)) % 4 === 0 ? 5 : 2;
    const gap = (i * 3) % 2 === 0 ? 3 : 2;
    if (bx + bw > stubCX + 122) break;
    ctx.fillRect(bx, barY, bw, 46);
    bx += bw + gap;
  }

  // Verified gold badge pill
  ctx.fillStyle = goldGrad;
  drawRoundedRect(ctx, stubCX - 118, 596, 236, 50, 25);
  ctx.fill();
  ctx.fillStyle = '#460a14';
  ctx.font = '800 20px "Outfit", sans-serif';
  ctx.fillText('VIP VERIFIED', stubCX, 629);

  ctx.restore();

  // Trigger download as VIP_Chipta_2027.png
  try {
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = 'VIP_Chipta_2027.png';
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch {
    return false;
  }
}

export const TicketModal: React.FC<TicketModalProps> = ({
  isOpen,
  initialTierId,
  t,
  localizedTiers,
  onClose,
  onSuccess,
  onFireworks,
}) => {
  const [tierId, setTierId] = useState(initialTierId);
  const [quantity, setQuantity] = useState(1);
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<BookingRecord | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTierId(initialTierId || 'kattalar');
      setQuantity(1);
      setError('');
      setConfirmation(null);
    }
  }, [isOpen, initialTierId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const baseTier = PRICING_TIERS.find((x) => x.id === tierId) || PRICING_TIERS[1];
  const locTier = localizedTiers.find((x) => x.id === tierId) || localizedTiers[1];
  const total = baseTier.price * quantity;

  const saveRecord = (record: BookingRecord) => {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem('yy2027_bookings') || '[]');
      const existing = Array.isArray(parsed) ? parsed : [];
      localStorage.setItem('yy2027_bookings', JSON.stringify([record, ...existing]));
    } catch {
      // ignore storage errors
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError(t.errorName);
      return;
    }
    if (contact.trim().length < 4) {
      setError(t.errorContact);
      return;
    }
    setError('');
    const code = generateTicketCode();
    const record: BookingRecord = {
      code,
      tierId: baseTier.id,
      tierName: locTier.name,
      quantity,
      total,
      fullName: fullName.trim(),
      contact: contact.trim(),
      createdAt: new Date().toISOString(),
    };
    saveRecord(record);
    setConfirmation(record);
    onFireworks();
    onSuccess(`${t.createdToast} (${code})`);
  };

  // Direct PNG generation & download right from the booking form
  const handleDirectDownload = () => {
    if (fullName.trim().length < 2) {
      setError(t.errorName);
      return;
    }
    setError('');
    const code = generateTicketCode();
    const record: BookingRecord = {
      code,
      tierId: baseTier.id,
      tierName: locTier.name,
      quantity,
      total,
      fullName: fullName.trim(),
      contact: contact.trim() || 'VIP Pass',
      createdAt: new Date().toISOString(),
    };
    saveRecord(record);
    setConfirmation(record);
    const ok = downloadGoldenCrimsonTicketPng(record, t);
    onFireworks();
    if (ok) {
      onSuccess(t.downloadedToast);
    } else {
      onSuccess(`${t.createdToast} (${code})`);
    }
  };

  const matrix = confirmation ? buildMatrix(confirmation.code) : [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ticket-modal-title"
    >
      <div
        className={`w-full ${
          confirmation ? 'max-w-2xl' : 'max-w-lg'
        } rounded-3xl bg-white shadow-2xl overflow-hidden my-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print bg-gradient-to-r from-[#7d1626] via-[#c42836] to-[#f24c4c] px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#f9e29c]/20 border border-[#f9e29c]/50 flex items-center justify-center shrink-0">
              {confirmation ? (
                <Crown className="w-5 h-5 text-[#f9e29c]" aria-hidden="true" />
              ) : (
                <Ticket className="w-5 h-5 text-[#f9e29c]" aria-hidden="true" />
              )}
            </div>
            <div>
              <h3
                id="ticket-modal-title"
                className="font-display text-lg sm:text-xl font-bold leading-tight"
              >
                {t.title}
              </h3>
              <p className="text-xs text-white/85">{t.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {confirmation ? (
            <div className="space-y-5">
              {/* Printable Golden-Crimson VIP 2027 Boarding Pass */}
              <div
                id="printable-vip-ticket"
                className="relative rounded-3xl bg-gradient-to-br from-[#460a14] via-[#7d1626] to-[#26060b] p-5 sm:p-6 text-white border-2 border-[#e3b24c] shadow-[0_24px_56px_-20px_rgba(92,15,27,0.72)] overflow-hidden"
              >
                <div
                  className="absolute -top-14 -left-10 w-48 h-48 rounded-full bg-[#f9e29c]/15 blur-2xl pointer-events-none"
                  aria-hidden="true"
                />
                <div
                  className="absolute -bottom-12 right-20 w-44 h-44 rounded-full bg-[#f24c4c]/25 blur-2xl pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-col sm:flex-row gap-5 items-stretch">
                  {/* Left Ticket Info */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-[#f9e29c]">
                        <Crown className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {t.boardingTitle} · {t.vipBadge}
                        </span>
                      </div>
                      <h4 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1.5 tracking-tight">
                        YANGI YIL 2027
                      </h4>
                      <p className="text-xs text-amber-100/85 mt-1">
                        {t.venueValue} · {t.dateLabel}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-3 pt-3 border-t border-[#f9e29c]/30 text-xs">
                      <div className="min-w-0">
                        <div className="text-[#f9e29c]/85 font-semibold uppercase text-[10px]">
                          {t.guestLabel}
                        </div>
                        <div className="font-bold text-sm text-white truncate mt-0.5">
                          {confirmation.fullName}
                        </div>
                      </div>
                      <div>
                        <div className="text-[#f9e29c]/85 font-semibold uppercase text-[10px]">
                          {t.tierLabel}
                        </div>
                        <div className="font-bold text-sm text-[#f9e29c] mt-0.5">
                          {confirmation.tierName} (×{confirmation.quantity})
                        </div>
                      </div>
                      <div>
                        <div className="text-[#f9e29c]/85 font-semibold uppercase text-[10px]">
                          {t.totalLabel}
                        </div>
                        <div className="font-bold text-sm text-white tabular-nums mt-0.5">
                          {formatSom(confirmation.total)}
                        </div>
                      </div>
                      <div>
                        <div className="text-[#f9e29c]/85 font-semibold uppercase text-[10px]">
                          {t.ticketIdLabel}
                        </div>
                        <div className="font-mono font-bold text-sm text-[#f9e29c] tabular-nums mt-0.5">
                          {confirmation.code}
                        </div>
                      </div>
                    </div>

                    {/* Official Creator Seal */}
                    <div className="flex items-center gap-2 pt-2 text-[11px] font-semibold text-amber-100/90">
                      <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#fff0b8] to-[#c9932c] text-[#460a14] flex items-center justify-center shrink-0">
                        <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span>
                        {t.sealTitle} · <span className="text-[#f9e29c]/80">{t.sealSubtitle}</span>
                      </span>
                    </div>
                  </div>

                  {/* Right Stub with Crisp SVG QR Badge */}
                  <div className="sm:w-[154px] shrink-0 sm:border-l sm:border-dashed sm:border-[#f9e29c]/45 sm:pl-5 flex sm:flex-col items-center justify-between sm:justify-center gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-dashed border-[#f9e29c]/45">
                    <div className="bg-white rounded-2xl p-2 shadow-inner">
                      <svg
                        viewBox="0 0 110 110"
                        className="w-24 h-24 sm:w-[104px] sm:h-[104px]"
                        aria-label={`QR ${confirmation.code}`}
                      >
                        {matrix.map((row, r) =>
                          row.map((on, c) =>
                            on ? (
                              <rect
                                key={`${r}-${c}`}
                                x={c * 10}
                                y={r * 10}
                                width="9"
                                height="9"
                                rx="1.5"
                                fill="#5c0f1b"
                              />
                            ) : null
                          )
                        )}
                      </svg>
                    </div>
                    <div className="text-center">
                      <div className="font-mono text-[11px] font-bold text-[#f9e29c] tabular-nums">
                        {confirmation.code}
                      </div>
                      <div className="mt-1.5 rounded-full bg-gradient-to-r from-[#fff0b8] via-[#e3b24c] to-[#f9e29c] px-3 py-1 text-[10px] font-extrabold tracking-wider text-[#460a14]">
                        VIP VERIFIED
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="no-print flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const ok = downloadGoldenCrimsonTicketPng(confirmation, t);
                    if (ok) onSuccess(t.downloadedToast);
                  }}
                  className="flex-1 min-w-[210px] inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7d1626] via-[#b82534] to-[#dc3b3b] hover:brightness-110 text-white font-bold text-xs tracking-wide py-3.5 px-5 transition-all shadow-md"
                >
                  <span>{t.downloadPng}</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#183336] hover:bg-[#264b4f] text-white font-bold text-xs tracking-wide py-3 px-5 transition-colors"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>{t.printBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmation(null)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-200 hover:bg-[#f7f8f9] text-[#1e242b] font-bold text-xs py-3 px-4 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.newTicket}</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#1e242b] mb-2">
                  {t.chooseTier}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {localizedTiers.map((tier) => {
                    const active = tier.id === tierId;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setTierId(tier.id)}
                        className={`rounded-2xl border p-3 text-left transition-all ${
                          active
                            ? 'border-[#f24c4c] bg-[#f24c4c]/5 ring-1 ring-[#f24c4c]'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="text-sm font-bold text-[#1e242b] truncate">{tier.name}</div>
                        <div className="text-xs font-semibold text-[#f24c4c] tabular-nums mt-0.5">
                          {tier.priceLabel}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl bg-[#f7f8f9] px-4 py-3">
                <div>
                  <div className="text-xs text-[#64707d]">{t.quantity}</div>
                  <div className="text-base font-bold text-[#1e242b] tabular-nums">
                    {formatSom(total)}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Kamaytirish"
                    className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:border-[#f24c4c] transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-6 text-center font-bold tabular-nums">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Oshirish"
                    className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:border-[#f24c4c] transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-semibold text-[#1e242b] mb-1.5"
                >
                  {t.nameLabel}
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#f24c4c] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-contact"
                  className="block text-xs font-semibold text-[#1e242b] mb-1.5"
                >
                  {t.contactLabel}
                </label>
                <input
                  id="booking-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={t.contactPlaceholder}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#f24c4c] focus:outline-none"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-[#dc3b3b]" role="alert">
                  {error}
                </p>
              )}

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleDirectDownload}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7d1626] via-[#c42836] to-[#e3a83c] hover:brightness-105 text-white font-bold py-3.5 px-5 text-xs tracking-wide transition-all shadow-[0_12px_26px_-10px_rgba(125,22,38,0.6)]"
                >
                  <span>{t.downloadDirectPng}</span>
                </button>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#183336] hover:bg-[#264b4f] text-white font-bold py-3 text-xs tracking-wider transition-colors"
                >
                  {t.submit}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
