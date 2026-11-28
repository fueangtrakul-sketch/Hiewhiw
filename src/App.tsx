import React, { useEffect, useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';
import {
  CAMPUS_BUILDINGS,
  CartItem,
  CategoryId,
  DELIVERY_ROUNDS,
  INITIAL_ORDERS,
  MENU_ITEMS,
  MenuItem,
  OrderRecord,
  SHOPS,
  ShopId,
  calculateCarryFee,
} from './data/catalog';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BudgetFilter, MenuExplorer } from './components/MenuExplorer';
import { CarryBagPanel } from './components/CarryBagPanel';
import { WhyComparison } from './components/WhyComparison';
import { QuickCustomizeModal } from './components/QuickCustomizeModal';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { RunnerModal } from './components/RunnerModal';
import { MobileDock } from './components/MobileDock';
import { Footer } from './components/Footer';

const PAGE_SIZE = 12;

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [selectedBudget, setSelectedBudget] = useState<BudgetFilter>('any');
  const [halalOnly, setHalalOnly] = useState(false);
  const [selectedShop, setSelectedShop] = useState<ShopId>('all');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedBuilding, setSelectedBuilding] = useState(CAMPUS_BUILDINGS[0].name);
  const [roomNote, setRoomNote] = useState('');
  const [selectedRound, setSelectedRound] = useState<string>(DELIVERY_ROUNDS[0].label);

  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [activeSection, setActiveSection] = useState<'menu' | 'why'>('menu');

  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [mobileBagOpen, setMobileBagOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [runnerOpen, setRunnerOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const desktopBagRef = useRef<HTMLElement | null>(null);

  const shopMap = useMemo(() => new Map(SHOPS.map((s) => [s.id, s])), []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const shop = shopMap.get(item.shopId);
      if (halalOnly && !shop?.isHalal) return false;
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (selectedShop !== 'all' && item.shopId !== selectedShop) return false;
      if (selectedBudget !== 'any' && item.price > selectedBudget) return false;
      if (q) {
        const hay = `${item.name} ${shop?.name ?? ''} ${shop?.canteen ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, halalOnly, selectedCategory, selectedShop, selectedBudget, shopMap]);

  const visibleItems = useMemo(
    () => filteredItems.slice(0, visibleLimit),
    [filteredItems, visibleLimit],
  );

  const hasMore = visibleItems.length < filteredItems.length;
  const remainingCount = filteredItems.length - visibleItems.length;

  const totalBagItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const activeOrdersCount = useMemo(
    () => orders.filter((o) => o.status !== 'arrived').length,
    [orders],
  );

  const handleHalalToggle = () => {
    setHalalOnly((prev) => {
      const next = !prev;
      if (next && selectedShop !== 'all') {
        const shop = shopMap.get(selectedShop);
        if (!shop?.isHalal) setSelectedShop('all');
      }
      return next;
    });
    setVisibleLimit(PAGE_SIZE);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedBudget('any');
    setHalalOnly(false);
    setSelectedShop('all');
    setVisibleLimit(PAGE_SIZE);
  };

  const handleAddToCart = (
    item: MenuItem,
    quantity = 1,
    extraPrice = 0,
    note = '',
  ) => {
    const shop = shopMap.get(item.shopId);
    const unitPrice = item.price + extraPrice;
    const cartKey = `${item.id}::${note}::${unitPrice}`;

    setCartItems((prev) => {
      const existing = prev.find((c) => c.cartKey === cartKey);
      if (existing) {
        return prev.map((c) =>
          c.cartKey === cartKey ? { ...c, quantity: c.quantity + quantity } : c,
        );
      }
      return [
        ...prev,
        {
          cartKey,
          menuId: item.id,
          name: item.name,
          shopId: item.shopId,
          shopName: shop?.name ?? '',
          unitPrice,
          quantity,
          note: note || undefined,
          artwork: item.artwork,
        },
      ];
    });

    showToast(`เพิ่ม "${item.name}" ลงถุงหิ้วแล้ว`);
  };

  const handleUpdateMenuQty = (menuId: string, delta: number) => {
    setCartItems((prev) => {
      const target = prev.find((c) => c.menuId === menuId);
      if (!target) return prev;
      const nextQty = target.quantity + delta;
      if (nextQty <= 0) {
        return prev.filter((c) => c.cartKey !== target.cartKey);
      }
      return prev.map((c) =>
        c.cartKey === target.cartKey ? { ...c, quantity: nextQty } : c,
      );
    });
  };

  const handleUpdateCartKeyQty = (cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((c) => (c.cartKey === cartKey ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0),
    );
  };

  const handleSubmitOrder = () => {
    const foodSubtotal = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const carryFee = calculateCarryFee(cartItems);
    const total = foodSubtotal + carryFee;
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} น.`;

    const newOrder: OrderRecord = {
      id: `HH-${Math.floor(2620 + Math.random() * 700)}`,
      createdAt: timeStr,
      building: selectedBuilding,
      roomNote: roomNote.trim() || 'จุดรับส่งหน้าตึก',
      round: selectedRound,
      items: cartItems,
      foodSubtotal,
      carryFee,
      total,
      status: 'queuing',
      runnerName: 'น้องข้าวปั้น (ปี 2 ไอที)',
      runnerFaculty: 'KMITL Student Runner',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    setRoomNote('');
    setMobileBagOpen(false);
    setOrdersOpen(true);
    showToast(`ส่งออเดอร์ #${newOrder.id} เรียบร้อยแล้ว`);
  };

  const handleAdvanceOrderStatus = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        if (o.status === 'queuing') return { ...o, status: 'carrying' };
        if (o.status === 'carrying') return { ...o, status: 'arrived' };
        return o;
      }),
    );
  };

  const handleJumpToSection = (section: 'menu' | 'why') => {
    setActiveSection(section);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenBag = () => {
    if (window.innerWidth < 1024) {
      setMobileBagOpen(true);
    } else {
      handleJumpToSection('menu');
      desktopBagRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <div className="flex min-h-dvh flex-col bg-paper text-ink">
      <a
        href="#main"
        className="sr-only z-[60] rounded-full border-2 border-ink bg-orange px-4 py-2 font-bold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        ข้ามไปเนื้อหาหลัก
      </a>

      <Navbar
        totalItems={totalBagItems}
        activeSection={activeSection}
        activeOrdersCount={activeOrdersCount}
        onJumpToSection={handleJumpToSection}
        onOpenOrders={() => setOrdersOpen(true)}
        onOpenRunner={() => setRunnerOpen(true)}
        onOpenBag={handleOpenBag}
      />

      <main id="main" tabIndex={-1} className="flex-1 pb-20 md:pb-0">
        <Hero
          onJumpToCompare={() => handleJumpToSection('why')}
          onJumpToMenu={() => handleJumpToSection('menu')}
        />

        <div className="mx-auto max-w-7xl px-4 pt-6 pb-12 sm:px-6 sm:pt-8 lg:grid lg:grid-cols-[1fr_22rem] lg:gap-8">
          <MenuExplorer
            searchQuery={searchQuery}
            onSearchChange={(val) => {
              setSearchQuery(val);
              setVisibleLimit(PAGE_SIZE);
            }}
            selectedCategory={selectedCategory}
            onCategoryChange={(id) => {
              setSelectedCategory(id);
              setVisibleLimit(PAGE_SIZE);
            }}
            selectedBudget={selectedBudget}
            onBudgetChange={(b) => {
              setSelectedBudget(b);
              setVisibleLimit(PAGE_SIZE);
            }}
            halalOnly={halalOnly}
            onHalalToggle={handleHalalToggle}
            selectedShop={selectedShop}
            onShopChange={(id) => {
              setSelectedShop(id);
              setVisibleLimit(PAGE_SIZE);
            }}
            filteredItems={filteredItems}
            visibleItems={visibleItems}
            hasMore={hasMore}
            remainingCount={remainingCount}
            onLoadMore={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
            onResetFilters={handleResetFilters}
            cartItems={cartItems}
            onQuickAdd={(item) => handleAddToCart(item, 1, 0, '')}
            onUpdateQty={handleUpdateMenuQty}
            onSelectDish={(item) => setSelectedDish(item)}
          />

          <aside
            ref={desktopBagRef}
            className="hidden lg:block"
            aria-label="ถุงหิ้ว"
          >
            <div className="sticky top-22">
              <CarryBagPanel
                items={cartItems}
                selectedBuilding={selectedBuilding}
                onBuildingChange={setSelectedBuilding}
                roomNote={roomNote}
                onRoomNoteChange={setRoomNote}
                selectedRound={selectedRound}
                onRoundChange={setSelectedRound}
                onUpdateCartKeyQty={handleUpdateCartKeyQty}
                onClearBag={() => setCartItems([])}
                onSubmitOrder={handleSubmitOrder}
              />
            </div>
          </aside>
        </div>

        <WhyComparison onOpenRunner={() => setRunnerOpen(true)} />
      </main>

      <Footer
        onJumpToCompare={() => handleJumpToSection('why')}
        onOpenRunner={() => setRunnerOpen(true)}
        onOpenOrders={() => setOrdersOpen(true)}
      />

      <MobileDock
        activeSection={activeSection}
        totalItems={totalBagItems}
        activeOrdersCount={activeOrdersCount}
        onJumpToSection={handleJumpToSection}
        onOpenOrders={() => setOrdersOpen(true)}
        onOpenBag={() => setMobileBagOpen(true)}
      />

      {mobileBagOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="ถุงหิ้วของคุณ"
          onClick={() => setMobileBagOpen(false)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-[1.5rem] border-t-2 border-x-2 border-ink bg-paper p-4 pb-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold text-ink-soft">ตรวจสอบรายการก่อนกดยืนยัน</span>
              <button
                type="button"
                onClick={() => setMobileBagOpen(false)}
                aria-label="ปิดถุงหิ้ว"
                className="grid size-9 cursor-pointer place-items-center rounded-full border-2 border-ink bg-surface text-ink"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <CarryBagPanel
              items={cartItems}
              selectedBuilding={selectedBuilding}
              onBuildingChange={setSelectedBuilding}
              roomNote={roomNote}
              onRoomNoteChange={setRoomNote}
              selectedRound={selectedRound}
              onRoundChange={setSelectedRound}
              onUpdateCartKeyQty={handleUpdateCartKeyQty}
              onClearBag={() => setCartItems([])}
              onSubmitOrder={handleSubmitOrder}
            />
          </div>
        </div>
      )}

      <QuickCustomizeModal
        key={selectedDish?.id ?? 'none'}
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onConfirmAdd={handleAddToCart}
      />

      <OrderTrackerModal
        isOpen={ordersOpen}
        orders={orders}
        onClose={() => setOrdersOpen(false)}
        onAdvanceStatus={handleAdvanceOrderStatus}
      />

      <RunnerModal isOpen={runnerOpen} onClose={() => setRunnerOpen(false)} />

      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center px-4"
      >
        <p
          data-show={Boolean(toastMessage)}
          className="max-w-sm rounded-2xl border-2 border-ink bg-surface px-5 py-2.5 text-center text-sm font-semibold text-ink shadow-[3px_3px_0_var(--ink)] transition-[opacity,translate,scale] duration-300 ease-[var(--ease-spring)] data-[show=false]:-translate-y-4 data-[show=false]:scale-95 data-[show=false]:opacity-0 motion-reduce:transition-none"
        >
          {toastMessage ?? ''}
        </p>
      </div>
    </div>
  );
}
