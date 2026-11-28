import React, { useState } from 'react';
import { Clock, MapPin, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import {
  CAMPUS_BUILDINGS,
  CartItem,
  DELIVERY_ROUNDS,
  calculateCarryFee,
} from '../data/catalog';
import { BrandFaceIcon } from './MascotArtwork';

interface CarryBagPanelProps {
  items: CartItem[];
  selectedBuilding: string;
  onBuildingChange: (building: string) => void;
  roomNote: string;
  onRoomNoteChange: (note: string) => void;
  selectedRound: string;
  onRoundChange: (round: string) => void;
  onUpdateCartKeyQty: (cartKey: string, delta: number) => void;
  onClearBag: () => void;
  onSubmitOrder: () => void;
}

export function CarryBagPanel({
  items,
  selectedBuilding,
  onBuildingChange,
  roomNote,
  onRoomNoteChange,
  selectedRound,
  onRoundChange,
  onUpdateCartKeyQty,
  onClearBag,
  onSubmitOrder,
}: CarryBagPanelProps) {
  const [validationError, setValidationError] = useState<string | null>(null);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const foodSubtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const carryFee = calculateCarryFee(items);
  const grandTotal = foodSubtotal + carryFee;
  const shopCount = new Set(items.map((item) => item.shopId)).size;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      setValidationError('เลือกอาหารอย่างน้อย 1 อย่างก่อนน้า');
      return;
    }
    if (!selectedBuilding) {
      setValidationError('กรุณาเลือกตึกที่ให้ไปส่ง');
      return;
    }
    setValidationError(null);
    onSubmitOrder();
  };

  return (
    <div className="card p-5 shadow-[4px_4px_0_var(--ink)]">
      <div className="flex items-center gap-3">
        <BrandFaceIcon className="size-10 shrink-0" />
        <h2 className="flex-1 font-display text-2xl text-ink">ถุงหิ้วของคุณ</h2>
        <span className="font-display tnum grid min-w-9 place-items-center rounded-full border-2 border-ink bg-orange px-2 text-lg font-bold text-ink">
          {totalCount}
        </span>
      </div>

      {items.length === 0 ? (
        <div className="mt-4 rounded-xl border-2 border-dashed border-line bg-peel/60 p-5 text-center">
          <ShoppingBag className="mx-auto size-8 text-ink-soft" aria-hidden="true" />
          <p className="mt-2 font-semibold text-ink">ถุงหิ้วยังว่างอยู่เลย</p>
          <p className="mt-1 text-xs leading-relaxed text-ink-soft">
            กด <span className="font-bold text-orange-ink">+ ใส่ถุง</span>{' '}
            จากเมนูฝั่งซ้ายเพื่อฝากน้องหิ๊วไปต่อคิวให้ได้เลย ค่าหิ้วร้านแรก ฿15
          </p>
        </div>
      ) : (
        <form onSubmit={handleCheckout} className="mt-4 space-y-4">
          <div className="flex items-center justify-between text-xs text-ink-soft">
            <span>จาก {shopCount} ร้านในโรงอาหาร</span>
            <button
              type="button"
              onClick={onClearBag}
              className="inline-flex cursor-pointer items-center gap-1 font-semibold text-ink-soft hover:text-orange-ink"
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
              ล้างถุง
            </button>
          </div>

          <ul className="max-h-60 space-y-2.5 overflow-y-auto pr-1">
            {items.map((item) => (
              <li
                key={item.cartKey}
                className="flex items-start justify-between gap-2.5 rounded-xl border-2 border-line bg-sunken/60 p-2.5"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">{item.name}</p>
                  <p className="text-xs text-ink-soft">
                    {item.shopName}
                    {item.note ? ` · ${item.note}` : ''}
                  </p>
                  <p className="tnum mt-0.5 text-sm font-bold text-orange-ink">
                    ฿{item.unitPrice * item.quantity}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1 rounded-lg border-2 border-ink bg-surface p-0.5">
                  <button
                    type="button"
                    onClick={() => onUpdateCartKeyQty(item.cartKey, -1)}
                    aria-label={`ลด ${item.name}`}
                    className="grid size-7 cursor-pointer place-items-center rounded hover:bg-peel"
                  >
                    <Minus className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                  </button>
                  <span className="tnum min-w-5 text-center text-xs font-bold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateCartKeyQty(item.cartKey, 1)}
                    aria-label={`เพิ่ม ${item.name}`}
                    className="grid size-7 cursor-pointer place-items-center rounded hover:bg-peel"
                  >
                    <Plus className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="space-y-3 border-t-2 border-line pt-3">
            <div>
              <label
                htmlFor="building-select"
                className="mb-1 flex items-center gap-1.5 text-xs font-bold text-ink"
              >
                <MapPin className="size-3.5 text-orange-ink" aria-hidden="true" />
                ส่งที่ตึกไหนใน สจล.
              </label>
              <select
                id="building-select"
                value={selectedBuilding}
                onChange={(e) => {
                  onBuildingChange(e.target.value);
                  setValidationError(null);
                }}
                aria-invalid={Boolean(validationError && !selectedBuilding)}
                className="field min-h-10 py-2 text-sm font-medium"
              >
                {CAMPUS_BUILDINGS.map((b) => (
                  <option key={b.id} value={b.name}>
                    {b.name} (~{b.etaMinutes} นาที)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="room-note" className="mb-1 block text-xs font-bold text-ink">
                ชั้น / ห้อง / จุดนัดรับ
              </label>
              <input
                id="room-note"
                type="text"
                value={roomNote}
                onChange={(e) => onRoomNoteChange(e.target.value)}
                placeholder="เช่น ชั้น 4 หน้าห้อง 402 หรือโถงล่าง"
                className="field min-h-10 py-2 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="round-select"
                className="mb-1 flex items-center gap-1.5 text-xs font-bold text-ink"
              >
                <Clock className="size-3.5 text-orange-ink" aria-hidden="true" />
                รอบเวลาจัดส่ง
              </label>
              <select
                id="round-select"
                value={selectedRound}
                onChange={(e) => onRoundChange(e.target.value)}
                className="field min-h-10 py-2 text-sm font-medium"
              >
                {DELIVERY_ROUNDS.map((r) => (
                  <option key={r.id} value={r.label}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <dl className="space-y-1.5 border-t-2 border-dashed border-ink pt-3 text-sm">
            <div className="flex justify-between text-ink-soft">
              <dt>ค่าอาหาร (ราคาหน้าร้าน)</dt>
              <dd className="tnum font-semibold text-ink">฿{foodSubtotal}</dd>
            </div>
            <div className="flex justify-between text-ink-soft">
              <dt>
                ค่าหิ้ว ({shopCount} ร้าน{shopCount > 1 ? ` · ฿15 + ${shopCount - 1}×฿10` : ''})
              </dt>
              <dd className="tnum font-semibold text-ink">฿{carryFee}</dd>
            </div>
            <div className="flex items-baseline justify-between pt-1 text-base font-bold text-ink">
              <dt>ยอดรวมสุทธิ</dt>
              <dd className="tnum font-display text-2xl text-orange-ink">฿{grandTotal}</dd>
            </div>
          </dl>

          {validationError && (
            <p role="alert" className="text-xs font-semibold text-orange-ink">
              {validationError}
            </p>
          )}

          <button type="submit" className="btn btn-primary w-full text-base">
            ยืนยันฝากหิ้ว · ฿{grandTotal}
          </button>
        </form>
      )}
    </div>
  );
}
