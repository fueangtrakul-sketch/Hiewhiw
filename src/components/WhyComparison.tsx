import React, { useState } from 'react';
import { DoorOpen, HandCoins, Receipt } from 'lucide-react';

interface WhyComparisonProps {
  onOpenRunner: () => void;
}

export function WhyComparison({ onOpenRunner }: WhyComparisonProps) {
  const [scenario, setScenario] = useState<'single' | 'double'>('single');

  const receipt =
    scenario === 'single'
      ? {
          title: 'ตัวอย่าง: ข้าวราดกะเพรา 1 กล่อง (ครัวมัทยา)',
          hiewhiw: [
            { label: 'ราคาอาหารหน้าร้าน', price: 55 },
            { label: 'ค่าหิ้วร้านแรก (ถึงหน้าห้อง)', price: 15 },
          ],
          hiewhiwTotal: 70,
          app: [
            { label: 'ราคาในแอป (ร้านบวกเผื่อ GP 30%)', price: 75 },
            { label: 'ค่าส่ง + ค่าบริการแพลตฟอร์ม', price: 22 },
          ],
          appTotal: 97,
        }
      : {
          title: 'ตัวอย่าง: ข้าว 1 กล่อง + ชาไทย 1 แก้ว (คนละร้าน)',
          hiewhiw: [
            { label: 'กะเพรา ฿55 + ชาไทย ฿50 (ราคาหน้าร้าน)', price: 105 },
            { label: 'ค่าหิ้ว 2 ร้าน (฿15 + ฿10)', price: 25 },
          ],
          hiewhiwTotal: 130,
          app: [
            { label: 'ราคาในแอป (บวก GP ทั้ง 2 ร้าน)', price: 142 },
            { label: 'ค่าส่งแยก 2 ออเดอร์ + ค่าบริการ', price: 44 },
          ],
          appTotal: 186,
        };

  const savings = receipt.appTotal - receipt.hiewhiwTotal;

  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="scroll-mt-16 border-t-2 border-ink bg-peel"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="why-title" className="font-display text-3xl text-ink sm:text-4xl">
              ร้านเดียวกับในแอป แต่ไม่ต้องจ่ายแบบแอป
            </h2>
            <p className="mt-1 text-sm text-ink-soft sm:text-base">
              ราคาหน้าร้านจริงทุกจาน ไม่บวกค่า GP เพิ่มแอบแฝง
            </p>
          </div>
          <button type="button" onClick={onOpenRunner} className="btn btn-outline text-sm">
            สมัครเป็นน้องหิ้ว (รับค่าหิ้ว 85%)
          </button>
        </div>

        <ul className="mt-7 grid gap-5 md:grid-cols-3">
          <li className="flex gap-3.5 rounded-2xl border-2 border-ink bg-surface p-4 shadow-[3px_3px_0_var(--ink)]">
            <span className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-ink bg-orange">
              <Receipt className="size-5 text-ink" strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-ink">ราคาหน้าร้าน</h3>
              <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">
                ข้าว ฿50 จ่าย ฿65 รวมค่าหิ้ว ในแอปร้านต้องตั้ง ฿72 ถึงจะได้เงินเท่าเดิม
                ยังไม่รวมค่าส่ง
              </p>
            </div>
          </li>

          <li className="flex gap-3.5 rounded-2xl border-2 border-ink bg-surface p-4 shadow-[3px_3px_0_var(--ink)]">
            <span className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-ink bg-orange">
              <DoorOpen className="size-5 text-ink" strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-ink">ส่งถึงหน้าห้อง</h3>
              <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">
                น้องหิ้วเป็นนักศึกษา รู้จักตึก ส่งถึงชั้นที่คุณนั่ง จองรอบให้ถึงตอนเลิกคาบได้
              </p>
            </div>
          </li>

          <li className="flex gap-3.5 rounded-2xl border-2 border-ink bg-surface p-4 shadow-[3px_3px_0_var(--ink)]">
            <span className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-ink bg-orange">
              <HandCoins className="size-5 text-ink" strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-ink">เงินอยู่ในมหาลัย</h3>
              <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">
                ร้านโรงอาหารจ่ายค่าคอมแค่ 5% แทน GP 30% ค่าหิ้ว 85% เป็นรายได้ของน้องหิ้วนักศึกษา
              </p>
            </div>
          </li>
        </ul>

        <div className="mt-8 rounded-[1.25rem] border-2 border-ink bg-surface p-5 sm:p-6 shadow-[4px_4px_0_var(--ink)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-line pb-4">
            <div>
              <h3 className="font-display text-2xl text-ink">เทียบใบเสร็จกับแอปส่งอาหาร</h3>
              <p className="text-sm text-ink-soft">{receipt.title}</p>
            </div>

            <div className="flex items-center gap-2" role="group" aria-label="เลือกตัวอย่างใบเสร็จ">
              <button
                type="button"
                aria-pressed={scenario === 'single'}
                onClick={() => setScenario('single')}
                className="chip min-h-9 px-3.5 text-sm"
              >
                1 กล่อง (1 ร้าน)
              </button>
              <button
                type="button"
                aria-pressed={scenario === 'double'}
                onClick={() => setScenario('double')}
                className="chip min-h-9 px-3.5 text-sm"
              >
                2 รายการ (คนละร้าน)
              </button>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border-2 border-ink bg-orange-wash/50 p-4">
              <div className="flex items-center justify-between">
                <span className="font-display text-xl text-ink">สั่งกับ หิ๊วหิว</span>
                <span className="rounded-lg border-2 border-ink bg-orange px-2.5 py-0.5 text-xs font-bold text-ink">
                  ประหยัดกว่า ฿{savings}
                </span>
              </div>
              <dl className="mt-3 space-y-2 text-sm">
                {receipt.hiewhiw.map((line) => (
                  <div key={line.label} className="flex justify-between gap-4 text-ink-soft">
                    <dt>{line.label}</dt>
                    <dd className="tnum font-semibold text-ink">฿{line.price}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4 border-t-2 border-dashed border-ink pt-2.5 text-base font-bold text-ink">
                  <dt>จ่ายรวมทั้งหมด</dt>
                  <dd className="tnum font-display text-2xl text-orange-ink">
                    ฿{receipt.hiewhiwTotal}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border-2 border-line bg-sunken p-4">
              <div className="flex items-center justify-between">
                <span className="font-display text-xl text-ink-soft">แอปส่งอาหารทั่วไป</span>
                <span className="text-xs font-medium text-ink-soft">GP ~30% + ค่าส่ง</span>
              </div>
              <dl className="mt-3 space-y-2 text-sm">
                {receipt.app.map((line) => (
                  <div key={line.label} className="flex justify-between gap-4 text-ink-soft">
                    <dt>{line.label}</dt>
                    <dd className="tnum font-semibold text-ink-soft">฿{line.price}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4 border-t-2 border-dashed border-line pt-2.5 text-base font-bold text-ink-soft">
                  <dt>จ่ายรวมทั้งหมด</dt>
                  <dd className="tnum font-display text-2xl line-through">
                    ฿{receipt.appTotal}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
