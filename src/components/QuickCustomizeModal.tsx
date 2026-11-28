import React, { useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { MenuItem, SHOPS } from '../data/catalog';
import { FoodVisual } from './MascotArtwork';

interface QuickCustomizeModalProps {
  dish: MenuItem | null;
  onClose: () => void;
  onConfirmAdd: (item: MenuItem, quantity: number, extraPrice: number, note: string) => void;
}

export function QuickCustomizeModal({ dish, onClose, onConfirmAdd }: QuickCustomizeModalProps) {
  const [size, setSize] = useState<'normal' | 'special'>('normal');
  const [addEgg, setAddEgg] = useState(false);
  const [sweetness, setSweetness] = useState('หวาน 50%');
  const [spice, setSpice] = useState('เผ็ดกลาง');
  const [customNote, setCustomNote] = useState('');
  const [qty, setQty] = useState(1);

  if (!dish) return null;

  const shop = SHOPS.find((s) => s.id === dish.shopId);
  const extraPrice =
    (dish.options?.hasSizeOption && size === 'special' ? 10 : 0) +
    (dish.options?.hasEggOption && addEgg ? 10 : 0);

  const unitPrice = dish.price + extraPrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parts: string[] = [];
    if (dish.options?.hasSizeOption && size === 'special') parts.push('พิเศษ');
    if (dish.options?.hasEggOption && addEgg) parts.push('เพิ่มไข่ดาว');
    if (dish.options?.hasSpice) parts.push(spice);
    if (dish.options?.hasSweetness) parts.push(sweetness);
    if (customNote.trim()) parts.push(customNote.trim());
    onConfirmAdd(dish, qty, extraPrice, parts.join(', '));
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-t-[1.5rem] border-2 border-ink bg-surface shadow-[6px_6px_0_var(--ink)] sm:rounded-[1.5rem]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-48 w-full border-b-2 border-ink bg-sunken">
          <FoodVisual artwork={dish.artwork} alt={dish.name} className="size-full object-cover" />
          <span className="price-tag absolute bottom-3 left-3 bg-orange text-ink">
            ฿{unitPrice}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="absolute top-3 right-3 grid size-10 cursor-pointer place-items-center rounded-full border-2 border-ink bg-surface text-ink shadow-[2px_2px_0_var(--ink)] hover:bg-peel"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div>
            <p className="text-xs font-semibold text-ink-soft">
              {shop?.name} · {shop?.canteen}
            </p>
            <h3 id="customize-title" className="mt-0.5 text-xl font-bold text-ink">
              {dish.name}
            </h3>
          </div>

          {dish.options?.hasSizeOption && (
            <div>
              <p className="mb-1.5 text-xs font-bold text-ink">ปริมาณ</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-pressed={size === 'normal'}
                  onClick={() => setSize('normal')}
                  className="chip min-h-9 flex-1 justify-center text-sm"
                >
                  ธรรมดา (฿{dish.price})
                </button>
                <button
                  type="button"
                  aria-pressed={size === 'special'}
                  onClick={() => setSize('special')}
                  className="chip min-h-9 flex-1 justify-center text-sm"
                >
                  พิเศษ (+฿10)
                </button>
              </div>
            </div>
          )}

          {dish.options?.hasEggOption && (
            <label className="flex cursor-pointer items-center justify-between rounded-xl border-2 border-ink bg-peel/50 px-3.5 py-2.5">
              <span className="text-sm font-semibold text-ink">เพิ่มไข่ดาวกรอบ (+฿10)</span>
              <input
                type="checkbox"
                checked={addEgg}
                onChange={(e) => setAddEgg(e.target.checked)}
                className="size-5 accent-orange"
              />
            </label>
          )}

          {dish.options?.hasSpice && (
            <div>
              <p className="mb-1.5 text-xs font-bold text-ink">ระดับความเผ็ด</p>
              <div className="flex flex-wrap gap-2">
                {['ไม่เผ็ด', 'เผ็ดน้อย', 'เผ็ดกลาง', 'เผ็ดมาก'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    aria-pressed={spice === lvl}
                    onClick={() => setSpice(lvl)}
                    className="chip min-h-9 px-3 text-xs"
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          )}

          {dish.options?.hasSweetness && (
            <div>
              <p className="mb-1.5 text-xs font-bold text-ink">ระดับความหวาน</p>
              <div className="flex flex-wrap gap-2">
                {['ไม่หวาน 0%', 'หวานน้อย 25%', 'หวาน 50%', 'ปกติ 100%'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    aria-pressed={sweetness === lvl}
                    onClick={() => setSweetness(lvl)}
                    className="chip min-h-9 px-3 text-xs"
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <label htmlFor="dish-note" className="mb-1 block text-xs font-bold text-ink">
              หมายเหตุถึงร้าน / น้องหิ้ว (ถ้ามี)
            </label>
            <input
              id="dish-note"
              type="text"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="เช่น ไม่ใส่ถั่ว ไม่ใส่ผักชี แยกน้ำ"
              className="field min-h-10 py-2 text-sm"
            />
          </div>

          <div className="flex items-center gap-3 pt-1">
            <div className="flex items-center gap-1 rounded-full border-2 border-ink bg-surface px-1.5 py-1">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="ลดจำนวน"
                className="grid size-8 cursor-pointer place-items-center rounded-full hover:bg-peel"
              >
                <Minus className="size-4" strokeWidth={2.5} aria-hidden="true" />
              </button>
              <span className="tnum min-w-6 text-center text-sm font-bold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="เพิ่มจำนวน"
                className="grid size-8 cursor-pointer place-items-center rounded-full hover:bg-peel"
              >
                <Plus className="size-4" strokeWidth={2.5} aria-hidden="true" />
              </button>
            </div>

            <button type="submit" className="btn btn-primary flex-1 text-sm">
              ใส่ถุง · ฿{unitPrice * qty}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
