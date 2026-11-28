import React, { useState } from 'react';
import { CheckCircle2, HandCoins, X } from 'lucide-react';

interface RunnerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RunnerModal({ isOpen, onClose }: RunnerModalProps) {
  const [name, setName] = useState('');
  const [faculty, setFaculty] = useState('คณะวิศวกรรมศาสตร์');
  const [contact, setContact] = useState('');
  const [slot, setSlot] = useState('พักเที่ยง 11:30 - 13:30');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setError('กรุณากรอกชื่อเล่นและ LINE ID หรือเบอร์โทรสำหรับติดต่อ');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setContact('');
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="runner-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-t-[1.5rem] border-2 border-ink bg-surface shadow-[6px_6px_0_var(--ink)] sm:rounded-[1.5rem]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-2 border-ink bg-peel px-5 py-4">
          <div className="flex items-center gap-2.5">
            <HandCoins className="size-5 text-orange-ink" aria-hidden="true" />
            <h2 id="runner-modal-title" className="font-display text-2xl text-ink">
              สมัครเป็นน้องหิ้ว สจล.
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="ปิดหน้าต่างสมัครน้องหิ้ว"
            className="grid size-10 cursor-pointer place-items-center rounded-full border-2 border-ink bg-surface text-ink hover:bg-orange-wash"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="space-y-4 p-6 text-center">
            <div className="mx-auto grid size-14 place-items-center rounded-full border-2 border-ink bg-basil-wash text-basil">
              <CheckCircle2 className="size-8" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-2xl text-ink">ส่งใบสมัครเรียบร้อยแล้ว</h3>
              <p className="mt-1 text-sm text-ink-soft">
                ขอบคุณ <span className="font-semibold text-ink">{name}</span> ({faculty})
                ทีมงานหิ๊วหิวจะติดต่อไปทาง <span className="font-semibold text-ink">{contact}</span>{' '}
                เพื่อเปิดบัญชีน้องหิ้วภายใน 24 ชม.
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="btn btn-primary w-full text-sm"
            >
              กลับไปดูเมนูอาหาร
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-5">
            <p className="rounded-xl border-2 border-ink bg-orange-wash/60 px-3.5 py-2.5 text-sm text-ink">
              เดินผ่านโรงอาหารอยู่แล้ว รับหิ้วระหว่างคาบว่าง ได้ค่าหิ้ว{' '}
              <span className="font-bold text-orange-ink">85% เต็มๆ</span> (฿13–฿22/ออเดอร์)
            </p>

            <div>
              <label htmlFor="runner-name" className="mb-1 block text-xs font-bold text-ink">
                ชื่อเล่น / ชื่อจริง
              </label>
              <input
                id="runner-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="เช่น ต้นกล้า ปี 2"
                className="field min-h-10 py-2 text-sm"
              />
            </div>

            <div>
              <label htmlFor="runner-faculty" className="mb-1 block text-xs font-bold text-ink">
                คณะที่เรียน
              </label>
              <select
                id="runner-faculty"
                value={faculty}
                onChange={(e) => setFaculty(e.target.value)}
                className="field min-h-10 py-2 text-sm"
              >
                <option value="คณะวิศวกรรมศาสตร์">คณะวิศวกรรมศาสตร์</option>
                <option value="คณะเทคโนโลยีสารสนเทศ">คณะเทคโนโลยีสารสนเทศ</option>
                <option value="คณะสถาปัตยกรรมศาสตร์">คณะสถาปัตยกรรมศาสตร์</option>
                <option value="คณะวิทยาศาสตร์">คณะวิทยาศาสตร์</option>
                <option value="คณะครุศาสตร์อุตสาหกรรมฯ">คณะครุศาสตร์อุตสาหกรรมฯ</option>
                <option value="วิทยาลัยบริหารธุรกิจ (KBS)">วิทยาลัยบริหารธุรกิจ (KBS)</option>
              </select>
            </div>

            <div>
              <label htmlFor="runner-slot" className="mb-1 block text-xs font-bold text-ink">
                ช่วงเวลาที่สะดวกเดินหิ้ว
              </label>
              <select
                id="runner-slot"
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="field min-h-10 py-2 text-sm"
              >
                <option value="เช้า 08:30 - 11:00">เช้า 08:30 - 11:00</option>
                <option value="พักเที่ยง 11:30 - 13:30">พักเที่ยง 11:30 - 13:30</option>
                <option value="บ่าย 13:30 - 16:30">บ่าย 13:30 - 16:30</option>
              </select>
            </div>

            <div>
              <label htmlFor="runner-contact" className="mb-1 block text-xs font-bold text-ink">
                LINE ID หรือเบอร์โทร
              </label>
              <input
                id="runner-contact"
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="เช่น @tonkla.kmitl หรือ 08x-xxx-xxxx"
                className="field min-h-10 py-2 text-sm"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-semibold text-orange-ink">
                {error}
              </p>
            )}

            <button type="submit" className="btn btn-primary w-full text-sm">
              ส่งข้อมูลสมัครเป็นน้องหิ้ว
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
