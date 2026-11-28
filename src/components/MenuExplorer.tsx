import React from 'react';
import { Minus, Plus, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  CATEGORIES,
  CartItem,
  CategoryId,
  MenuItem,
  SHOPS,
  ShopId,
} from '../data/catalog';
import { FoodVisual, ShopAvatar } from './MascotArtwork';

export type BudgetFilter = 'any' | 40 | 60 | 80;

interface MenuExplorerProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: CategoryId;
  onCategoryChange: (id: CategoryId) => void;
  selectedBudget: BudgetFilter;
  onBudgetChange: (budget: BudgetFilter) => void;
  halalOnly: boolean;
  onHalalToggle: () => void;
  selectedShop: ShopId;
  onShopChange: (id: ShopId) => void;
  filteredItems: MenuItem[];
  visibleItems: MenuItem[];
  hasMore: boolean;
  remainingCount: number;
  onLoadMore: () => void;
  onResetFilters: () => void;
  cartItems: CartItem[];
  onQuickAdd: (item: MenuItem) => void;
  onUpdateQty: (menuId: string, delta: number) => void;
  onSelectDish: (item: MenuItem) => void;
}

export function MenuExplorer({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedBudget,
  onBudgetChange,
  halalOnly,
  onHalalToggle,
  selectedShop,
  onShopChange,
  filteredItems,
  visibleItems,
  hasMore,
  remainingCount,
  onLoadMore,
  onResetFilters,
  cartItems,
  onQuickAdd,
  onUpdateQty,
  onSelectDish,
}: MenuExplorerProps) {
  const shopMap = new Map(SHOPS.map((s) => [s.id, s]));

  const hasActiveFilter =
    searchQuery.trim().length > 0 ||
    selectedCategory !== 'all' ||
    selectedBudget !== 'any' ||
    halalOnly ||
    selectedShop !== 'all';

  const getItemQuantity = (menuId: string) =>
    cartItems.filter((c) => c.menuId === menuId).reduce((sum, c) => sum + c.quantity, 0);

  return (
    <div id="menu" className="min-w-0 scroll-mt-20">
      <div>
        <label className="relative block">
          <span className="sr-only">ค้นหาเมนูหรือร้าน</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-soft"
            strokeWidth={2}
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="พิมพ์ชื่อเมนู เช่น กะเพรา ชาไทย"
            className="field min-h-13 rounded-full pr-11 pl-12 text-base"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="ล้างคำค้นหา"
              className="absolute top-1/2 right-3 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-ink-soft hover:bg-peel hover:text-ink"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </label>

        <h2 className="mt-5 font-display text-xl text-ink">อยากกินอะไร</h2>
        <div
          className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pt-2 pb-3 sm:mx-0 sm:flex-wrap sm:px-0"
          role="group"
          aria-label="อยากกินอะไร"
        >
          {CATEGORIES.map((cat) => {
            const isPressed = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isPressed}
                onClick={() => onCategoryChange(cat.id)}
                className="group flex w-[4.75rem] shrink-0 cursor-pointer flex-col items-center gap-1.5 text-center"
              >
                <span className="sticker block size-16 overflow-hidden rounded-full bg-surface group-aria-pressed:ring-4 group-aria-pressed:ring-orange">
                  <FoodVisual artwork={cat.artwork} alt="" className="size-full object-cover" />
                </span>
                <span className="rounded-full px-1.5 py-0.5 text-[0.8125rem] leading-snug font-semibold text-ink group-aria-pressed:bg-orange">
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>

        <div
          className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0"
          role="group"
          aria-label="งบต่อเมนู"
        >
          {(
            [
              { value: 'any', label: 'งบเท่าไหร่ก็ได้' },
              { value: 40, label: 'ไม่เกิน ฿40' },
              { value: 60, label: 'ไม่เกิน ฿60' },
              { value: 80, label: 'ไม่เกิน ฿80' },
            ] as const
          ).map((budget) => (
            <button
              key={String(budget.value)}
              type="button"
              aria-pressed={selectedBudget === budget.value}
              onClick={() => onBudgetChange(budget.value)}
              className="chip"
            >
              {budget.label}
            </button>
          ))}

          <button
            type="button"
            role="switch"
            aria-checked={halalOnly}
            onClick={onHalalToggle}
            className="chip group gap-2 aria-checked:border-basil aria-checked:bg-basil-wash aria-checked:font-semibold aria-checked:text-basil"
          >
            <span className="relative h-5 w-9 rounded-full bg-line transition-colors group-aria-checked:bg-basil">
              <span className="absolute top-0.5 left-0.5 size-4 rounded-full bg-white shadow transition-transform duration-200 group-aria-checked:translate-x-4" />
            </span>
            <span>เฉพาะร้านฮาลาล</span>
          </button>
        </div>

        <h2 className="mt-5 font-display text-xl text-ink">จากร้านไหน</h2>
        <div
          className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pt-2 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
          role="group"
          aria-label="เลือกร้าน"
        >
          <button
            type="button"
            aria-pressed={selectedShop === 'all'}
            onClick={() => onShopChange('all')}
            className="chip"
          >
            ทุกร้าน
          </button>
          {SHOPS.filter((s) => !halalOnly || s.isHalal).map((shop) => (
            <button
              key={shop.id}
              type="button"
              aria-pressed={selectedShop === shop.id}
              onClick={() => onShopChange(shop.id)}
              className="chip pl-1.5"
            >
              <ShopAvatar shop={shop} size="sm" />
              <span>{shop.name}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 mb-3 flex min-h-11 flex-wrap items-center justify-between gap-3 border-t-2 border-ink pt-4">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <p aria-live="polite" className="tnum font-display text-xl text-ink">
              เจอ {filteredItems.length} เมนู
            </p>
            <p className="text-sm text-ink-soft">ราคาอ้างอิงจากหน้าร้าน ไม่มีบวกเพิ่ม</p>
          </div>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-orange-ink underline underline-offset-4 hover:text-ink"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              ล้างตัวกรอง
            </button>
          )}
        </div>

        {visibleItems.length === 0 ? (
          <div className="card mt-2 flex flex-col items-center justify-center bg-peel/50 px-6 py-12 text-center">
            <SlidersHorizontal className="size-9 text-ink-soft" aria-hidden="true" />
            <p className="mt-3 font-display text-2xl text-ink">ยังไม่เจอเมนูที่ตรงกับตัวกรอง</p>
            <p className="mt-1 text-sm text-ink-soft">
              ลองล้างตัวกรองหรือเปลี่ยนคำค้นหา เช่น กะเพรา ข้าวมันไก่ ชาไทย
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="btn btn-primary mt-5 text-sm"
            >
              ดูเมนูทั้งหมด
            </button>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
            {visibleItems.map((item, idx) => {
              const shop = shopMap.get(item.shopId);
              const qtyInCart = getItemQuantity(item.id);
              return (
                <li
                  key={item.id}
                  style={{ '--i': idx } as React.CSSProperties}
                  className="rise"
                >
                  <div className="sticker flex h-full w-full flex-col overflow-hidden rounded-[1.1rem] bg-surface">
                    <button
                      type="button"
                      onClick={() => onSelectDish(item)}
                      className="group relative block w-full cursor-pointer border-b-2 border-ink text-left focus-visible:outline-2 focus-visible:outline-orange"
                      aria-label={`ดูรายละเอียด ${item.name}`}
                    >
                      <div className="aspect-square w-full overflow-hidden bg-sunken">
                        <FoodVisual
                          artwork={item.artwork}
                          alt={item.name}
                          className="size-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                      </div>
                      <span className="price-tag absolute top-2 left-2">฿{item.price}</span>
                    </button>

                    <div className="flex flex-1 flex-col gap-0.5 p-2.5 pb-3">
                      <button
                        type="button"
                        onClick={() => onSelectDish(item)}
                        className="line-clamp-2 cursor-pointer text-left text-[0.9375rem] leading-snug font-semibold text-ink hover:text-orange-ink"
                      >
                        {item.name}
                      </button>
                      <span className="truncate text-xs text-ink-soft">
                        {shop?.name}
                        {shop?.isHalal ? ' · ฮาลาล' : ''}
                      </span>

                      <div className="mt-auto pt-2">
                        {qtyInCart === 0 ? (
                          <button
                            type="button"
                            onClick={() => onQuickAdd(item)}
                            className="inline-flex min-h-9 w-full cursor-pointer items-center justify-center gap-1 rounded-xl border-2 border-ink bg-peel px-2.5 py-1.5 text-sm font-bold text-orange-ink transition-colors hover:bg-orange hover:text-ink"
                          >
                            <Plus className="size-4" strokeWidth={3} aria-hidden="true" />
                            <span>ใส่ถุง</span>
                          </button>
                        ) : (
                          <div className="flex min-h-9 items-center justify-between gap-1 rounded-xl border-2 border-ink bg-orange px-1.5 py-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, -1)}
                              aria-label={`ลดจำนวน ${item.name}`}
                              className="grid size-7 cursor-pointer place-items-center rounded-lg bg-surface text-ink hover:bg-peel"
                            >
                              <Minus className="size-3.5" strokeWidth={3} aria-hidden="true" />
                            </button>
                            <span className="tnum text-sm font-bold text-ink">{qtyInCart}</span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, 1)}
                              aria-label={`เพิ่มจำนวน ${item.name}`}
                              className="grid size-7 cursor-pointer place-items-center rounded-lg bg-surface text-ink hover:bg-peel"
                            >
                              <Plus className="size-3.5" strokeWidth={3} aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {hasMore && (
          <button type="button" onClick={onLoadMore} className="btn btn-outline mt-6 w-full">
            ดูเพิ่มอีก {Math.min(12, remainingCount)} เมนู (เหลือ {remainingCount})
          </button>
        )}
      </div>
    </div>
  );
}
