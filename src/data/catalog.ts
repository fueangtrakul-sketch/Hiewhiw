export type CategoryId =
  | 'all'
  | 'rice'
  | 'noodle'
  | 'somtam'
  | 'fried'
  | 'coffee'
  | 'tea'
  | 'soda'
  | 'snack';

export type ShopId =
  | 'all'
  | 'krua-mattaya'
  | 'techno-inter'
  | 'larb-krabang'
  | 'pee-bang'
  | 'ngow-heng'
  | 'inthanin'
  | 'the-boon'
  | 'salute-koff'
  | 'true-coffee';

export type ArtworkKind =
  | 'photo-krapao'
  | 'photo-bacon'
  | 'photo-somtam'
  | 'photo-chicken'
  | 'photo-drink'
  | 'svg-noodle'
  | 'svg-steak'
  | 'svg-soda'
  | 'svg-snack'
  | 'svg-tea';

export interface CategoryItem {
  id: CategoryId;
  label: string;
  artwork: ArtworkKind | 'mascot';
}

export interface ShopItem {
  id: Exclude<ShopId, 'all'>;
  name: string;
  canteen: string;
  isHalal: boolean;
  initials: string;
  tint: string;
  prepMinutes: number;
}

export interface MenuItem {
  id: string;
  name: string;
  shopId: Exclude<ShopId, 'all'>;
  category: Exclude<CategoryId, 'all'>;
  price: number;
  artwork: ArtworkKind;
  isPopular?: boolean;
  options?: {
    hasEggOption?: boolean;
    hasSizeOption?: boolean;
    hasSweetness?: boolean;
    hasSpice?: boolean;
  };
}

export interface BuildingOption {
  id: string;
  name: string;
  zone: string;
  etaMinutes: number;
}

export interface CartItem {
  cartKey: string;
  menuId: string;
  name: string;
  shopId: Exclude<ShopId, 'all'>;
  shopName: string;
  unitPrice: number;
  quantity: number;
  note?: string;
  artwork: ArtworkKind;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  building: string;
  roomNote: string;
  round: string;
  items: CartItem[];
  foodSubtotal: number;
  carryFee: number;
  total: number;
  status: 'queuing' | 'carrying' | 'arrived';
  runnerName: string;
  runnerFaculty: string;
}

export const GENERATED_IMAGES = {
  mascot: '/src/assets/images/hiewhiw_mascot_logo_1795827686948.jpg',
  krapao: '/src/assets/images/dish_krapao_1795827688000.jpg',
  bacon: '/src/assets/images/dish_bacon_egg_1795827688196.jpg',
  somtam: '/src/assets/images/dish_somtam_1795827689568.jpg',
  chicken: '/src/assets/images/dish_hainanese_chicken_1795827688611.jpg',
  drink: '/src/assets/images/drink_thai_coffee_1795827689598.jpg',
} as const;

export const CATEGORIES: CategoryItem[] = [
  { id: 'all', label: 'ทั้งหมด', artwork: 'mascot' },
  { id: 'rice', label: 'ข้าว', artwork: 'photo-krapao' },
  { id: 'noodle', label: 'เส้น', artwork: 'svg-noodle' },
  { id: 'somtam', label: 'ส้มตำ อีสาน', artwork: 'photo-somtam' },
  { id: 'fried', label: 'ของทอด สเต๊ก', artwork: 'svg-steak' },
  { id: 'coffee', label: 'กาแฟ', artwork: 'photo-drink' },
  { id: 'tea', label: 'ชา นม โกโก้', artwork: 'svg-tea' },
  { id: 'soda', label: 'โซดา น้ำผลไม้', artwork: 'svg-soda' },
  { id: 'snack', label: 'ขนม ของว่าง', artwork: 'svg-snack' },
];

export const SHOPS: ShopItem[] = [
  {
    id: 'krua-mattaya',
    name: 'ครัวมัทยา',
    canteen: 'โรงอาหารพระเทพฯ',
    isHalal: false,
    initials: 'มท',
    tint: '#ffe6d1',
    prepMinutes: 10,
  },
  {
    id: 'techno-inter',
    name: 'เทคโนฯอินเตอร์',
    canteen: 'โรงอาหารพระเทพฯ',
    isHalal: false,
    initials: 'TI',
    tint: '#fff3cf',
    prepMinutes: 12,
  },
  {
    id: 'larb-krabang',
    name: 'ลาบกระบัง',
    canteen: 'โรงอาหารวิศวะฯ',
    isHalal: false,
    initials: 'ลก',
    tint: '#fde2e4',
    prepMinutes: 10,
  },
  {
    id: 'pee-bang',
    name: 'พี่บัง ฮาลาล',
    canteen: 'โรงอาหารพระเทพฯ',
    isHalal: true,
    initials: 'ฮล',
    tint: '#e3f4ea',
    prepMinutes: 8,
  },
  {
    id: 'ngow-heng',
    name: 'โหงวเฮ้ง',
    canteen: 'โรงอาหารวิศวะฯ',
    isHalal: false,
    initials: 'หฮ',
    tint: '#fff3cf',
    prepMinutes: 8,
  },
  {
    id: 'inthanin',
    name: 'Inthanin',
    canteen: 'หน้าหอสมุดกลาง',
    isHalal: true,
    initials: 'IN',
    tint: '#e3f4ea',
    prepMinutes: 6,
  },
  {
    id: 'the-boon',
    name: 'The Boon',
    canteen: 'โรงอาหารไอที',
    isHalal: true,
    initials: 'TB',
    tint: '#ffe6d1',
    prepMinutes: 7,
  },
  {
    id: 'salute-koff',
    name: 'Salute Koff',
    canteen: 'อาคารเรียนรวม ECC',
    isHalal: true,
    initials: 'SK',
    tint: '#f3eadf',
    prepMinutes: 6,
  },
  {
    id: 'true-coffee',
    name: 'True Coffee',
    canteen: 'KLLC หอสมุด',
    isHalal: true,
    initials: 'TC',
    tint: '#fde2e4',
    prepMinutes: 7,
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: 'ข้าวราดกะเพรา (เลือกเนื้อสัตว์)',
    shopId: 'krua-mattaya',
    category: 'rice',
    price: 55,
    artwork: 'photo-krapao',
    isPopular: true,
    options: { hasEggOption: true, hasSizeOption: true, hasSpice: true },
  },
  {
    id: 'm2',
    name: 'ข้าวเบคอนไข่กะทะ',
    shopId: 'techno-inter',
    category: 'rice',
    price: 80,
    artwork: 'photo-bacon',
    isPopular: true,
    options: { hasSizeOption: true },
  },
  {
    id: 'm3',
    name: 'ตำปูปลาร้า',
    shopId: 'larb-krabang',
    category: 'somtam',
    price: 69,
    artwork: 'photo-somtam',
    isPopular: true,
    options: { hasSpice: true },
  },
  {
    id: 'm4',
    name: 'ข้าวมันไก่ Size S',
    shopId: 'pee-bang',
    category: 'rice',
    price: 60,
    artwork: 'photo-chicken',
    isPopular: true,
    options: { hasSizeOption: true },
  },
  {
    id: 'm5',
    name: 'ข้าวมันไก่ต้ม',
    shopId: 'ngow-heng',
    category: 'rice',
    price: 67,
    artwork: 'photo-chicken',
    options: { hasSizeOption: true },
  },
  {
    id: 'm6',
    name: 'อเมริกาโน่ร้อน',
    shopId: 'inthanin',
    category: 'coffee',
    price: 40,
    artwork: 'photo-drink',
    options: { hasSweetness: true },
  },
  {
    id: 'm7',
    name: 'โกโก้เย็นสูตรเข้มข้น',
    shopId: 'the-boon',
    category: 'tea',
    price: 45,
    artwork: 'svg-tea',
    isPopular: true,
    options: { hasSweetness: true },
  },
  {
    id: 'm8',
    name: 'อเมริกาโน่เย็น',
    shopId: 'salute-koff',
    category: 'coffee',
    price: 40,
    artwork: 'photo-drink',
    options: { hasSweetness: true },
  },
  {
    id: 'm9',
    name: 'Hot Americano',
    shopId: 'true-coffee',
    category: 'coffee',
    price: 95,
    artwork: 'photo-drink',
    options: { hasSweetness: true },
  },
  {
    id: 'm10',
    name: 'ข้าวราดกะเพราไข่ขยี้',
    shopId: 'krua-mattaya',
    category: 'rice',
    price: 55,
    artwork: 'photo-krapao',
    options: { hasSizeOption: true, hasSpice: true },
  },
  {
    id: 'm11',
    name: 'ข้าวหมูกะทะผัดไข่',
    shopId: 'techno-inter',
    category: 'rice',
    price: 80,
    artwork: 'photo-bacon',
    options: { hasSizeOption: true },
  },
  {
    id: 'm12',
    name: 'ตำไทยปู',
    shopId: 'larb-krabang',
    category: 'somtam',
    price: 79,
    artwork: 'photo-somtam',
    options: { hasSpice: true },
  },
  {
    id: 'm13',
    name: 'ข้าวมันไก่ทอด Size M',
    shopId: 'pee-bang',
    category: 'rice',
    price: 70,
    artwork: 'photo-chicken',
    options: { hasSizeOption: true },
  },
  {
    id: 'm14',
    name: 'ก๋วยเตี๋ยวต้มยำหมูสับ',
    shopId: 'krua-mattaya',
    category: 'noodle',
    price: 50,
    artwork: 'svg-noodle',
    isPopular: true,
    options: { hasSizeOption: true, hasSpice: true },
  },
  {
    id: 'm15',
    name: 'มาม่าผัดขี้เมาทะเล',
    shopId: 'techno-inter',
    category: 'noodle',
    price: 75,
    artwork: 'svg-noodle',
    options: { hasSpice: true },
  },
  {
    id: 'm16',
    name: 'สเต๊กไก่สไปซี่ + เฟรนช์ฟรายส์',
    shopId: 'techno-inter',
    category: 'fried',
    price: 89,
    artwork: 'svg-steak',
    isPopular: true,
  },
  {
    id: 'm17',
    name: 'ไก่ป๊อปซอสชีส',
    shopId: 'pee-bang',
    category: 'fried',
    price: 39,
    artwork: 'svg-steak',
  },
  {
    id: 'm18',
    name: 'ชาไทยเย็น (แก้วใหญ่)',
    shopId: 'inthanin',
    category: 'tea',
    price: 50,
    artwork: 'photo-drink',
    isPopular: true,
    options: { hasSweetness: true },
  },
  {
    id: 'm19',
    name: 'ชาเขียวมัทฉะลาเต้',
    shopId: 'the-boon',
    category: 'tea',
    price: 55,
    artwork: 'svg-tea',
    options: { hasSweetness: true },
  },
  {
    id: 'm20',
    name: 'แดงมะนาวโซดา',
    shopId: 'the-boon',
    category: 'soda',
    price: 35,
    artwork: 'svg-soda',
    options: { hasSweetness: true },
  },
  {
    id: 'm21',
    name: 'ส้มยูซุอเมริกาโน่',
    shopId: 'salute-koff',
    category: 'soda',
    price: 60,
    artwork: 'svg-soda',
  },
  {
    id: 'm22',
    name: 'วาฟเฟิลเนยสดน้ำผึ้ง',
    shopId: 'the-boon',
    category: 'snack',
    price: 35,
    artwork: 'svg-snack',
  },
  {
    id: 'm23',
    name: 'ขนมปังปิ้งสังขยาใบเตย',
    shopId: 'salute-koff',
    category: 'snack',
    price: 30,
    artwork: 'svg-snack',
  },
  {
    id: 'm24',
    name: 'ลาบหมู + ข้าวเหนียว',
    shopId: 'larb-krabang',
    category: 'somtam',
    price: 65,
    artwork: 'photo-somtam',
    options: { hasSpice: true },
  },
  {
    id: 'm25',
    name: 'บะหมี่หมูแดงหมูกรอบ',
    shopId: 'ngow-heng',
    category: 'noodle',
    price: 60,
    artwork: 'svg-noodle',
    options: { hasSizeOption: true },
  },
  {
    id: 'm26',
    name: 'ข้าวหมูกรอบคั่วพริกเกลือ',
    shopId: 'krua-mattaya',
    category: 'rice',
    price: 60,
    artwork: 'photo-krapao',
    options: { hasEggOption: true, hasSizeOption: true },
  },
  {
    id: 'm27',
    name: 'เสือร้องไห้จิ้มแจ่ว',
    shopId: 'larb-krabang',
    category: 'fried',
    price: 85,
    artwork: 'svg-steak',
    options: { hasSpice: true },
  },
  {
    id: 'm28',
    name: 'ลิ้นจี่กุหลาบโซดา',
    shopId: 'inthanin',
    category: 'soda',
    price: 55,
    artwork: 'svg-soda',
  },
  {
    id: 'm29',
    name: 'Iced Caramel Macchiato',
    shopId: 'true-coffee',
    category: 'coffee',
    price: 105,
    artwork: 'photo-drink',
    options: { hasSweetness: true },
  },
  {
    id: 'm30',
    name: 'ซุปไก่ใส่มันฝรั่ง (ฮาลาล)',
    shopId: 'pee-bang',
    category: 'rice',
    price: 55,
    artwork: 'photo-chicken',
  },
  {
    id: 'm31',
    name: 'ลูกชิ้นปิ้งน้ำจิ้มมะขาม (4 ไม้)',
    shopId: 'larb-krabang',
    category: 'snack',
    price: 35,
    artwork: 'svg-snack',
  },
  {
    id: 'm32',
    name: 'ก๋วยเตี๋ยวเนื้อตุ๋นฮาลาล',
    shopId: 'pee-bang',
    category: 'noodle',
    price: 65,
    artwork: 'svg-noodle',
    options: { hasSizeOption: true },
  },
];

export const CAMPUS_BUILDINGS: BuildingOption[] = [
  { id: 'hm', name: 'ตึกพระจอมเกล้า (HM)', zone: 'วิศวะฯ กลาง', etaMinutes: 18 },
  { id: 'eng12', name: 'ตึก 12 ชั้น คณะวิศวกรรมศาสตร์', zone: 'วิศวะฯ', etaMinutes: 20 },
  { id: 'it', name: 'คณะเทคโนโลยีสารสนเทศ (IT)', zone: 'โซนไอที', etaMinutes: 22 },
  { id: 'kllc', name: 'สำนักหอสมุดกลาง (KLLC)', zone: 'กลางแคมปัส', etaMinutes: 15 },
  { id: 'ecc', name: 'อาคารเรียนรวมพระเทพฯ (ECC)', zone: 'พระเทพฯ', etaMinutes: 16 },
  { id: 'arch', name: 'คณะสถาปัตยกรรมศาสตร์', zone: 'โซนสถาปัตย์', etaMinutes: 22 },
  { id: 'siet', name: 'คณะครุศาสตร์อุตสาหกรรมฯ', zone: 'โซนหน้ามอ', etaMinutes: 24 },
];

export const DELIVERY_ROUNDS = [
  { id: 'express', label: 'ส่งทันที (~20 นาที)', sub: 'น้องหิ๊วกำลังสแตนด์บาย' },
  { id: 'noon', label: 'รอบพักเที่ยง 12:15', sub: 'ถึงหน้าตึกก่อนเข้าคาบบ่าย' },
  { id: 'afternoon', label: 'รอบบ่าย 13:30', sub: 'สำหรับคนเรียนยาวช่วงบ่าย' },
] as const;

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'HH-2610',
    createdAt: '11:42 น.',
    building: 'ตึก 12 ชั้น คณะวิศวกรรมศาสตร์',
    roomNote: 'ชั้น 5 หน้าห้อง 504',
    round: 'ส่งทันที (~20 นาที)',
    items: [
      {
        cartKey: 'm1-default',
        menuId: 'm1',
        name: 'ข้าวราดกะเพรา (เลือกเนื้อสัตว์)',
        shopId: 'krua-mattaya',
        shopName: 'ครัวมัทยา',
        unitPrice: 55,
        quantity: 1,
        note: 'หมูสับ + ไข่ดาว',
        artwork: 'photo-krapao',
      },
      {
        cartKey: 'm18-default',
        menuId: 'm18',
        name: 'ชาไทยเย็น (แก้วใหญ่)',
        shopId: 'inthanin',
        shopName: 'Inthanin',
        unitPrice: 50,
        quantity: 1,
        note: 'หวาน 50%',
        artwork: 'photo-drink',
      },
    ],
    foodSubtotal: 105,
    carryFee: 25,
    total: 130,
    status: 'carrying',
    runnerName: 'น้องต้นกล้า (ปี 3 วิศวะฯ)',
    runnerFaculty: 'KMITL Student Runner',
  },
];

export function calculateCarryFee(items: CartItem[]): number {
  if (items.length === 0) return 0;
  const uniqueShops = new Set(items.map((item) => item.shopId));
  return 15 + Math.max(0, uniqueShops.size - 1) * 10;
}
