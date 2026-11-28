import React, { useState } from 'react';
import { ArtworkKind, GENERATED_IMAGES, ShopItem } from '../data/catalog';

export function BrandFaceIcon({ className = 'size-11' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="34" r="24" fill="#F46909" stroke="#1D1D1F" strokeWidth="3.5" />
      <path
        d="M32 10C32 6 37 4 41 6C39 10 35 11 32 10Z"
        fill="#1B7B51"
        stroke="#1D1D1F"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M27 11C28 7 32 5 32 10"
        stroke="#1D1D1F"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="23.5" cy="31" r="3" fill="#1D1D1F" />
      <circle cx="40.5" cy="31" r="3" fill="#1D1D1F" />
      <circle cx="24.5" cy="30" r="1" fill="#FFFFFF" />
      <circle cx="41.5" cy="30" r="1" fill="#FFFFFF" />
      <ellipse cx="18.5" cy="37" rx="3.5" ry="2" fill="#BB3E0B" opacity="0.45" />
      <ellipse cx="45.5" cy="37" rx="3.5" ry="2" fill="#BB3E0B" opacity="0.45" />
      <path
        d="M23 39C25 45 39 45 41 39"
        stroke="#1D1D1F"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="#FFE6D1"
      />
    </svg>
  );
}

export function RiderScooterIcon({ className = 'size-11' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="28" cy="24" r="13" fill="#F46909" stroke="#1D1D1F" strokeWidth="2.8" />
      <path
        d="M17 18C20 11 36 11 39 18L44 19L39 21H17V18Z"
        fill="#FFFFFF"
        stroke="#1D1D1F"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="24" r="2" fill="#1D1D1F" />
      <circle cx="33" cy="24" r="2" fill="#1D1D1F" />
      <path d="M25 29C27 31 30 31 32 29" stroke="#1D1D1F" strokeWidth="2.4" strokeLinecap="round" />
      <rect
        x="11"
        y="30"
        width="14"
        height="14"
        rx="3"
        fill="#FFF4EA"
        stroke="#1D1D1F"
        strokeWidth="2.5"
      />
      <path d="M15 30C15 27 21 27 21 30" stroke="#1D1D1F" strokeWidth="2.2" />
      <path
        d="M36 37L43 45M26 37L23 47"
        stroke="#1D1D1F"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ShopAvatar({ shop, size = 'sm' }: { shop: ShopItem; size?: 'sm' | 'md' }) {
  const dim = size === 'sm' ? 'size-7 text-[11px]' : 'size-10 text-sm';
  return (
    <span
      className={`inline-grid shrink-0 place-items-center rounded-full border-[1.5px] border-ink font-bold text-ink ${dim}`}
      style={{ backgroundColor: shop.tint }}
      aria-hidden="true"
    >
      {shop.initials}
    </span>
  );
}

function VectorFoodArt({ kind }: { kind: ArtworkKind }) {
  if (kind === 'svg-noodle') {
    return (
      <div className="flex size-full items-center justify-center bg-[#fff3cf] p-3">
        <svg viewBox="0 0 120 120" className="size-full max-w-[92px]" fill="none" aria-hidden="true">
          <path d="M38 22L88 12" stroke="#1D1D1F" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M40 31L90 22" stroke="#1D1D1F" strokeWidth="4.5" strokeLinecap="round" />
          <path
            d="M32 54C36 40 48 36 58 40C68 35 82 39 86 54"
            stroke="#F46909"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M22 54H98C98 80 82 98 60 98C38 98 22 80 22 54Z"
            fill="#FFFFFF"
            stroke="#1D1D1F"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path d="M36 70H84" stroke="#F46909" strokeWidth="4" strokeLinecap="round" />
          <circle cx="46" cy="50" r="6" fill="#FFE6D1" stroke="#1D1D1F" strokeWidth="3" />
          <circle cx="72" cy="49" r="5" fill="#1B7B51" stroke="#1D1D1F" strokeWidth="3" />
        </svg>
      </div>
    );
  }

  if (kind === 'svg-steak') {
    return (
      <div className="flex size-full items-center justify-center bg-[#ffe6d1] p-3">
        <svg viewBox="0 0 120 120" className="size-full max-w-[92px]" fill="none" aria-hidden="true">
          <circle cx="60" cy="62" r="42" fill="#FFFFFF" stroke="#1D1D1F" strokeWidth="4.5" />
          <path
            d="M34 62C34 48 48 42 66 44C82 46 88 58 84 72C80 84 62 84 48 80C38 77 34 70 34 62Z"
            fill="#F46909"
            stroke="#1D1D1F"
            strokeWidth="4"
          />
          <path d="M46 56L56 70M58 53L68 67M70 55L76 64" stroke="#1D1D1F" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="28" y="34" width="12" height="22" rx="4" transform="rotate(-18 28 34)" fill="#FFF3CF" stroke="#1D1D1F" strokeWidth="3" />
          <circle cx="80" cy="40" r="8" fill="#1B7B51" stroke="#1D1D1F" strokeWidth="3" />
        </svg>
      </div>
    );
  }

  if (kind === 'svg-tea') {
    return (
      <div className="flex size-full items-center justify-center bg-[#f6e8dc] p-3">
        <svg viewBox="0 0 120 120" className="size-full max-w-[90px]" fill="none" aria-hidden="true">
          <path d="M62 18L70 42" stroke="#1D1D1F" strokeWidth="4.5" strokeLinecap="round" />
          <path
            d="M38 42H82L76 100H44L38 42Z"
            fill="#8A5A00"
            stroke="#1D1D1F"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path
            d="M39 54H81L79 70H41L39 54Z"
            fill="#FFF4EA"
            stroke="#1D1D1F"
            strokeWidth="3.5"
          />
          <path
            d="M34 42C34 31 46 24 60 24C74 24 86 31 86 42H34Z"
            fill="#FFFFFF"
            stroke="#1D1D1F"
            strokeWidth="4"
          />
          <circle cx="52" cy="86" r="4" fill="#1D1D1F" />
          <circle cx="66" cy="88" r="4" fill="#1D1D1F" />
          <circle cx="59" cy="79" r="4" fill="#1D1D1F" />
        </svg>
      </div>
    );
  }

  if (kind === 'svg-soda') {
    return (
      <div className="flex size-full items-center justify-center bg-[#e3f4ea] p-3">
        <svg viewBox="0 0 120 120" className="size-full max-w-[90px]" fill="none" aria-hidden="true">
          <path d="M68 16L60 44" stroke="#F46909" strokeWidth="5" strokeLinecap="round" />
          <path
            d="M38 40H82L75 100H45L38 40Z"
            fill="#FFFFFF"
            stroke="#1D1D1F"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path
            d="M41 56H79L75 98H45L41 56Z"
            fill="#F46909"
            opacity="0.85"
          />
          <circle cx="54" cy="72" r="4" fill="#FFFFFF" />
          <circle cx="66" cy="82" r="3" fill="#FFFFFF" />
          <circle cx="62" cy="64" r="3" fill="#FFFFFF" />
          <circle cx="78" cy="40" r="11" fill="#FFF3CF" stroke="#1D1D1F" strokeWidth="3.5" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex size-full items-center justify-center bg-[#fff4ea] p-3">
      <svg viewBox="0 0 120 120" className="size-full max-w-[90px]" fill="none" aria-hidden="true">
        <rect
          x="26"
          y="34"
          width="68"
          height="58"
          rx="14"
          fill="#FFF3CF"
          stroke="#1D1D1F"
          strokeWidth="4.5"
        />
        <path d="M40 48H80M40 63H80M40 78H80" stroke="#F46909" strokeWidth="4" strokeLinecap="round" />
        <path d="M48 40V84M64 40V84" stroke="#1D1D1F" strokeWidth="3" strokeLinecap="round" />
        <circle cx="60" cy="34" r="10" fill="#F46909" stroke="#1D1D1F" strokeWidth="3.5" />
      </svg>
    </div>
  );
}

export function FoodVisual({
  artwork,
  alt,
  className = 'size-full object-cover',
}: {
  artwork: ArtworkKind | 'mascot';
  alt: string;
  className?: string;
}) {
  const [imgError, setImgError] = useState(false);

  const photoMap: Record<string, string> = {
    mascot: GENERATED_IMAGES.mascot,
    'photo-krapao': GENERATED_IMAGES.krapao,
    'photo-bacon': GENERATED_IMAGES.bacon,
    'photo-somtam': GENERATED_IMAGES.somtam,
    'photo-chicken': GENERATED_IMAGES.chicken,
    'photo-drink': GENERATED_IMAGES.drink,
  };

  const photoSrc = photoMap[artwork];

  if (photoSrc && !imgError) {
    return (
      <img
        src={photoSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`bg-sunken ${className}`}
      />
    );
  }

  return <VectorFoodArt kind={artwork === 'mascot' ? 'svg-snack' : artwork} />;
}
