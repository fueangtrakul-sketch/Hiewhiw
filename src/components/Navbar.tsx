import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { BrandFaceIcon } from './MascotArtwork';

interface NavbarProps {
  totalItems: number;
  activeSection: 'menu' | 'why';
  activeOrdersCount: number;
  onJumpToSection: (section: 'menu' | 'why') => void;
  onOpenOrders: () => void;
  onOpenRunner: () => void;
  onOpenBag: () => void;
}

export function Navbar({
  totalItems,
  activeSection,
  activeOrdersCount,
  onJumpToSection,
  onOpenOrders,
  onOpenRunner,
  onOpenBag,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-surface">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        <a
          href="#menu"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex shrink-0 items-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          aria-label="หิ๊วหิว หน้าแรก"
        >
          <BrandFaceIcon className="size-10 shrink-0 sm:size-11" />
          <span className="font-display text-[1.75rem] leading-none text-ink">หิ๊วหิว</span>
        </a>

        <nav aria-label="เมนูหลัก" className="hidden items-center gap-6 md:flex">
          <button
            type="button"
            onClick={() => onJumpToSection('menu')}
            className={`cursor-pointer whitespace-nowrap shrink-0 px-1 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-orange ${
              activeSection === 'menu'
                ? 'text-ink underline decoration-orange decoration-2 underline-offset-8'
                : 'text-ink-soft hover:text-ink'
            }`}
          >
            สั่งอาหาร
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('why')}
            className={`cursor-pointer whitespace-nowrap shrink-0 px-1 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-orange ${
              activeSection === 'why'
                ? 'text-ink underline decoration-orange decoration-2 underline-offset-8'
                : 'text-ink-soft hover:text-ink'
            }`}
          >
            เทียบราคา
          </button>
          <button
            type="button"
            onClick={onOpenOrders}
            className="cursor-pointer whitespace-nowrap shrink-0 px-1 py-1.5 text-sm font-semibold text-ink-soft transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-orange"
          >
            ออเดอร์{activeOrdersCount > 0 ? ` (${activeOrdersCount})` : ''}
          </button>
          <button
            type="button"
            onClick={onOpenRunner}
            className="cursor-pointer whitespace-nowrap shrink-0 px-1 py-1.5 text-sm font-semibold text-ink-soft transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-orange"
          >
            สมัครน้องหิ้ว
          </button>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenBag}
            className="btn btn-primary min-h-10 px-4 py-1.5 text-sm"
            aria-label={`ถุงหิ้ว ${totalItems} ชิ้น`}
          >
            <ShoppingBag className="size-4 shrink-0" strokeWidth={2.4} aria-hidden="true" />
            <span>ถุงหิ้ว</span>
            <span className="tnum inline-grid min-w-5 place-items-center rounded-full bg-surface px-1.5 text-xs font-bold text-ink border border-ink">
              {totalItems}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
