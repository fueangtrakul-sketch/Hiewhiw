import React, { useState } from 'react';
import { GENERATED_IMAGES } from '../data/catalog';
import { BrandFaceIcon, RiderScooterIcon } from './MascotArtwork';

interface HeroProps {
  onJumpToCompare: () => void;
  onJumpToMenu: () => void;
}

export function Hero({ onJumpToCompare, onJumpToMenu }: HeroProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <section className="border-b-2 border-ink bg-peel" aria-labelledby="hero-heading">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-6 sm:gap-8 sm:px-6 sm:py-10">
        <div className="relative w-24 shrink-0 min-[380px]:w-28 sm:w-48">
          {!logoError ? (
            <img
              src={GENERATED_IMAGES.mascot}
              alt="โลโก้น้องส้มหิ๊วหิวถือถุงอาหาร"
              width={224}
              height={224}
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="aspect-square w-full rounded-[1.5rem] border-2 border-ink bg-surface object-cover shadow-[4px_4px_0_var(--ink)]"
            />
          ) : (
            <div className="grid aspect-square w-full place-items-center rounded-[1.5rem] border-2 border-ink bg-surface p-3 shadow-[4px_4px_0_var(--ink)]">
              <BrandFaceIcon className="size-full" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h1
            id="hero-heading"
            className="font-display text-[2.25rem] leading-[1.12] text-ink sm:text-6xl"
          >
            หิวอะไร บอกมา
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-ink-soft sm:mt-2 sm:text-lg">
            <span className="inline-block">น้องหิ๊วไปต่อคิวที่โรงอาหาร สจล. แทน</span>{' '}
            <span className="inline-block">แล้วหิ้วไปส่งถึงที่คุณอยู่</span>
          </p>

          <div
            className="mt-3.5 flex max-w-md items-center gap-2 text-xs font-semibold sm:mt-4 sm:text-sm"
            aria-label="น้องหิ๊วหิวไปต่อคิวที่โรงอาหาร แล้วหิ้วมาส่งถึงคุณ"
          >
            <span className="shrink-0 whitespace-nowrap rounded-full border-2 border-ink bg-surface px-2.5 py-0.5">
              โรงอาหาร
            </span>
            <span aria-hidden="true" className="relative h-10 flex-1 sm:h-11">
              <span className="route-line-x absolute inset-x-0 top-1/2 -translate-y-1/2" />
              <span className="run-route absolute inset-x-2 top-0 bottom-0 flex items-center">
                <span className="inline-block -translate-y-1">
                  <RiderScooterIcon className="bob size-9 sm:size-11" />
                </span>
              </span>
            </span>
            <button
              type="button"
              onClick={onJumpToMenu}
              className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border-2 border-ink bg-orange px-2.5 py-0.5 text-ink transition-transform hover:-translate-y-0.5"
            >
              ถึงตึกคุณ
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm sm:mt-4">
            <span className="price-tag -rotate-3 bg-orange text-ink">฿15</span>
            <span className="font-medium text-ink">
              ค่าหิ้วร้านแรก <span className="text-ink-soft">ร้านถัดไป +฿10</span>
            </span>
          </div>

          <p className="mt-1.5 text-sm text-ink-soft">
            ค่าอาหารจ่ายราคาหน้าร้าน ไม่บวกเพิ่ม{' '}
            <button
              type="button"
              onClick={onJumpToCompare}
              className="cursor-pointer font-semibold whitespace-nowrap text-ink underline decoration-2 underline-offset-4 hover:text-orange-ink"
            >
              เทียบกับแอป
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
