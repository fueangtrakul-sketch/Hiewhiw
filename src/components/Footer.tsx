import React from 'react';

interface FooterProps {
  onJumpToCompare: () => void;
  onOpenRunner: () => void;
  onOpenOrders: () => void;
}

export function Footer({ onJumpToCompare, onOpenRunner, onOpenOrders }: FooterProps) {
  return (
    <footer className="border-t-2 border-ink bg-peel">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 pb-24 text-sm text-ink-soft sm:px-6 md:flex-row md:items-center md:justify-between md:pb-6">
        <p>
          หิ๊วหิว — บริการฝากหิ้วข้าวโรงอาหาร สจล. ส่งตรงถึงตึกเรียน
        </p>
        <nav aria-label="ลิงก์ท้ายเว็บ" className="flex flex-wrap gap-x-5 gap-y-2">
          <button
            type="button"
            onClick={onJumpToCompare}
            className="cursor-pointer font-semibold text-ink underline underline-offset-4 hover:text-orange-ink"
          >
            เทียบกับแอปส่งอาหาร
          </button>
          <button
            type="button"
            onClick={onOpenRunner}
            className="cursor-pointer font-semibold text-ink underline underline-offset-4 hover:text-orange-ink"
          >
            สมัครเป็นน้องหิ้ว
          </button>
          <button
            type="button"
            onClick={onOpenOrders}
            className="cursor-pointer font-medium text-ink underline underline-offset-4 hover:text-orange-ink"
          >
            ติดตามออเดอร์
          </button>
        </nav>
      </div>
    </footer>
  );
}
