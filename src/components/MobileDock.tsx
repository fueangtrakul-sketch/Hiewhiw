import React from 'react';
import { ClipboardList, Receipt, ShoppingBag, UtensilsCrossed } from 'lucide-react';

interface MobileDockProps {
  activeSection: 'menu' | 'why';
  totalItems: number;
  activeOrdersCount: number;
  onJumpToSection: (section: 'menu' | 'why') => void;
  onOpenOrders: () => void;
  onOpenBag: () => void;
}

export function MobileDock({
  activeSection,
  totalItems,
  activeOrdersCount,
  onJumpToSection,
  onOpenOrders,
  onOpenBag,
}: MobileDockProps) {
  return (
    <nav
      aria-label="เมนูหลัก (มือถือ)"
      className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-ink bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="mx-auto flex max-w-lg items-center gap-1.5 px-2 py-1.5">
        <ul className="flex min-w-0 flex-1">
          <li className="flex-1">
            <button
              type="button"
              aria-current={activeSection === 'menu' ? 'page' : undefined}
              onClick={() => onJumpToSection('menu')}
              className="press flex h-12 w-full cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold text-ink-soft aria-[current=page]:bg-orange-wash aria-[current=page]:text-ink"
            >
              <UtensilsCrossed className="size-5" strokeWidth={2.2} aria-hidden="true" />
              <span>สั่งอาหาร</span>
            </button>
          </li>
          <li className="flex-1">
            <button
              type="button"
              aria-current={activeSection === 'why' ? 'page' : undefined}
              onClick={() => onJumpToSection('why')}
              className="press flex h-12 w-full cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold text-ink-soft aria-[current=page]:bg-orange-wash aria-[current=page]:text-ink"
            >
              <Receipt className="size-5" strokeWidth={1.9} aria-hidden="true" />
              <span>เทียบราคา</span>
            </button>
          </li>
          <li className="flex-1">
            <button
              type="button"
              onClick={onOpenOrders}
              className="press relative flex h-12 w-full cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold text-ink-soft hover:bg-peel hover:text-ink"
            >
              <ClipboardList className="size-5" strokeWidth={1.9} aria-hidden="true" />
              <span>
                ออเดอร์{activeOrdersCount > 0 ? ` (${activeOrdersCount})` : ''}
              </span>
            </button>
          </li>
        </ul>

        <button
          type="button"
          onClick={onOpenBag}
          aria-label={`ถุงหิ้ว ${totalItems} ชิ้น`}
          className="sticker flex h-12 shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-orange px-3.5 text-ink"
        >
          <ShoppingBag className="size-5" strokeWidth={2.3} aria-hidden="true" />
          <span className="text-xs font-bold">ถุงหิ้ว</span>
          {totalItems > 0 && (
            <span className="tnum inline-grid min-w-5 place-items-center rounded-full border border-ink bg-surface px-1 text-[11px] font-bold">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
