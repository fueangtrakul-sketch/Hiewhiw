import React from 'react';
import { CheckCircle2, ClipboardList, MapPin, PackageCheck, Utensils, X } from 'lucide-react';
import { OrderRecord } from '../data/catalog';
import { RiderScooterIcon } from './MascotArtwork';

interface OrderTrackerModalProps {
  isOpen: boolean;
  orders: OrderRecord[];
  onClose: () => void;
  onAdvanceStatus: (orderId: string) => void;
}

const STATUS_META = {
  queuing: {
    label: 'กำลังต่อคิวหน้าร้าน',
    step: 1,
    badgeClass: 'bg-amber-wash text-amber border-ink',
  },
  carrying: {
    label: 'น้องหิ๊วกำลังเดินไปส่ง',
    step: 2,
    badgeClass: 'bg-orange-wash text-orange-ink border-ink',
  },
  arrived: {
    label: 'ถึงจุดนัดรับแล้ว',
    step: 3,
    badgeClass: 'bg-basil-wash text-basil border-ink',
  },
} as const;

export function OrderTrackerModal({
  isOpen,
  orders,
  onClose,
  onAdvanceStatus,
}: OrderTrackerModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="orders-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-[1.5rem] border-2 border-ink bg-surface shadow-[6px_6px_0_var(--ink)] sm:rounded-[1.5rem]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-2 border-ink bg-peel px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="size-5 text-ink" aria-hidden="true" />
            <h2 id="orders-modal-title" className="font-display text-2xl text-ink">
              ติดตามออเดอร์ฝากหิ้ว
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างออเดอร์"
            className="grid size-10 cursor-pointer place-items-center rounded-full border-2 border-ink bg-surface text-ink hover:bg-orange-wash"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {orders.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-line bg-peel/50 p-8 text-center">
              <p className="font-display text-xl text-ink">ยังไม่มีออเดอร์ฝากหิ้ว</p>
              <p className="mt-1 text-sm text-ink-soft">
                เลือกเมนูที่อยากกินใส่ถุงหิ้ว แล้วกดยืนยันได้เลย
              </p>
            </div>
          ) : (
            orders.map((order) => {
              const meta = STATUS_META[order.status];
              return (
                <article
                  key={order.id}
                  className="rounded-2xl border-2 border-ink bg-surface p-4 shadow-[3px_3px_0_var(--ink)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="tnum font-display text-xl text-ink">#{order.id}</span>
                      <span className="ml-2 text-xs text-ink-soft">สั่งเมื่อ {order.createdAt}</span>
                    </div>
                    <span
                      className={`rounded-lg border-2 px-2.5 py-0.5 text-xs font-bold ${meta.badgeClass}`}
                    >
                      {meta.label}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-semibold">
                    <div
                      className={`rounded-xl border-2 p-2 ${
                        meta.step >= 1
                          ? 'border-ink bg-orange-wash text-ink'
                          : 'border-line bg-sunken text-ink-soft'
                      }`}
                    >
                      <Utensils className="mx-auto mb-1 size-4" aria-hidden="true" />
                      ต่อคิวร้าน
                    </div>
                    <div
                      className={`rounded-xl border-2 p-2 ${
                        meta.step >= 2
                          ? 'border-ink bg-orange-wash text-ink'
                          : 'border-line bg-sunken text-ink-soft'
                      }`}
                    >
                      <RiderScooterIcon className="mx-auto mb-1 size-5" />
                      กำลังหิ้วส่ง
                    </div>
                    <div
                      className={`rounded-xl border-2 p-2 ${
                        meta.step >= 3
                          ? 'border-ink bg-basil-wash text-basil'
                          : 'border-line bg-sunken text-ink-soft'
                      }`}
                    >
                      <PackageCheck className="mx-auto mb-1 size-4" aria-hidden="true" />
                      ถึงหน้าตึก
                    </div>
                  </div>

                  <div className="mt-3 rounded-xl bg-sunken p-3 text-xs text-ink-soft">
                    <p className="flex items-center gap-1.5 font-semibold text-ink">
                      <MapPin className="size-3.5 text-orange-ink" aria-hidden="true" />
                      {order.building}
                      {order.roomNote ? ` · ${order.roomNote}` : ''}
                    </p>
                    <p className="mt-1">
                      น้องหิ้ว: <span className="font-semibold text-ink">{order.runnerName}</span> ·{' '}
                      {order.round}
                    </p>
                  </div>

                  <ul className="mt-3 space-y-1 border-t border-line pt-2.5 text-sm">
                    {order.items.map((item) => (
                      <li key={item.cartKey} className="flex justify-between gap-3">
                        <span className="text-ink">
                          {item.quantity}× {item.name}
                          {item.note ? (
                            <span className="text-xs text-ink-soft"> ({item.note})</span>
                          ) : null}
                        </span>
                        <span className="tnum font-semibold text-ink">
                          ฿{item.unitPrice * item.quantity}
                        </span>
                      </li>
                    ))}
                    <li className="flex justify-between text-xs text-ink-soft">
                      <span>ค่าหิ้ว</span>
                      <span className="tnum">฿{order.carryFee}</span>
                    </li>
                    <li className="flex justify-between border-t border-dashed border-line pt-1.5 font-bold text-ink">
                      <span>ยอดรวม</span>
                      <span className="tnum font-display text-lg text-orange-ink">
                        ฿{order.total}
                      </span>
                    </li>
                  </ul>

                  {order.status !== 'arrived' ? (
                    <button
                      type="button"
                      onClick={() => onAdvanceStatus(order.id)}
                      className="btn btn-outline mt-3 min-h-9 w-full text-xs"
                    >
                      จำลองอัปเดตสถานะถัดไป
                    </button>
                  ) : (
                    <p className="mt-3 flex items-center justify-center gap-1.5 text-xs font-bold text-basil">
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                      ส่งถึงมือเรียบร้อย อร่อยได้เลย
                    </p>
                  )}
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
