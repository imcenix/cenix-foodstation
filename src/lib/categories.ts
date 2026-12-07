/* Danh mục (tab) của Food Station — 1 chỗ duy nhất cho nav, hero, ô danh mục.
   Mascot: bộ chibi anime ăn uống của Cenix (public/mascots/anime/*.webp).
   mascot = nhân vật đại diện của mục; extras = nhân vật phụ hoạ (hero, các band trong trang). */
export interface CategoryInfo {
  id: string;
  label: string;
  href: string;
  icon: string;
  mascot: string;
  extras: string[];
  title: string;
  subtitle: string;
  blurb: string;
  heroBg: string;   // màu band hero trang danh mục
  heroInk: string;  // màu chữ trên band đó
  tint: string;     // nền icon ở ô danh mục
}

export const CATEGORIES: CategoryInfo[] = [
  { id: 'all', label: 'Khám phá', href: '/', icon: '/images/icons/kham-pha.svg', mascot: '/mascots/anime/natsu-an-no.webp', extras: ['/mascots/anime/goku-bbq.webp', '/mascots/anime/saitama-bill.webp', '/mascots/anime/nami-nau.webp'],
    title: 'Khám phá', subtitle: 'Tui hay ăn nhất, quán local ở Đà Lạt nè, đồ ăn tui nấu và mấy món đáng lưu lại.',
    blurb: 'Đi một vòng xem có gì ngon.', heroBg: '#4A1F8C', heroInk: '#fff', tint: '#EFE7FF' },
  { id: 'breakfast', label: 'Ăn sáng', href: '/breakfast/', icon: '/images/icons/an-sang.svg', mascot: '/mascots/anime/wukong-wonton.webp', extras: ['/mascots/anime/chae-caphe.webp', '/mascots/anime/gojo-tra-da.webp', '/mascots/anime/natsu-an-no.webp'],
    title: 'Ăn sáng', subtitle: 'List quán ăn sáng, lọc nhanh theo khu vực và mấy quán tui hay ghé.',
    blurb: 'Phở, hủ tiếu, bánh cuốn… dậy là đi.', heroBg: '#FFC93C', heroInk: '#2A1450', tint: '#FFF1C7' },
  { id: 'dinner', label: 'Ăn trưa, tối', href: '/dinner/', icon: '/images/icons/an-toi.svg', mascot: '/mascots/anime/tanjiro-com-tam.webp', extras: ['/mascots/anime/goku-bbq.webp', '/mascots/anime/nezuko-lau.webp', '/mascots/anime/natsu-an-no.webp'],
    title: 'Ăn trưa, tối', subtitle: 'Mấy quán ăn trưa, ăn tối ngon, từ cơm nhà đến chỗ hẹn hò cuối tuần.',
    blurb: 'Cơm nhà tới chỗ hẹn hò cuối tuần.', heroBg: '#2B4FD8', heroInk: '#fff', tint: '#E1E8FF' },
  { id: 'drinks', label: 'Ăn nhậu', href: '/drinks/', icon: '/images/icons/an-nhau.svg', mascot: '/mascots/anime/gojo-beer.webp', extras: ['/mascots/anime/goku-bbq.webp', '/mascots/anime/saitama-bill.webp', '/mascots/anime/nezuko-lau.webp'],
    title: 'Ăn nhậu', subtitle: 'Mấy kèo nhậu, quán Đà Lạt và quán đại trà dễ rủ bạn bè.',
    blurb: 'Kèo dễ rủ, mồi bén.', heroBg: '#EC5B33', heroInk: '#fff', tint: '#FFE3D9' },
  { id: 'snack', label: 'Ăn vặt', href: '/snack/', icon: '/images/icons/an-vat.svg', mascot: '/mascots/anime/nami-an-vat.webp', extras: ['/mascots/anime/jinx-ice-cream.webp', '/mascots/anime/gojo-tra-da.webp', '/mascots/anime/natsu-an-no.webp'],
    title: 'Ăn vặt', subtitle: 'Đồ ăn vặt, món vui miệng và các chỗ dễ ghé khi không biết ăn gì.',
    blurb: 'Vui miệng lúc không biết ăn gì.', heroBg: '#FF5C9A', heroInk: '#fff', tint: '#FFE0EC' },
  { id: 'dalat', label: 'Đà Lạt', href: '/dalat/', icon: '/images/icons/da-lat.svg', mascot: '/mascots/anime/ahri-sua-dau-nanh.webp', extras: ['/mascots/anime/nezuko-lau.webp', '/mascots/anime/chae-caphe.webp', '/mascots/anime/goku-bbq.webp'],
    title: 'Đà Lạt', subtitle: 'Quán local Đà Lạt, chỗ ngồi chill và mấy địa điểm ăn uống đáng ghé nhất.',
    blurb: 'Quán local, ngồi chill, trời lạnh.', heroBg: '#1F9D6B', heroInk: '#fff', tint: '#D9F5E6' },
  { id: 'cook', label: 'Cà Can Cook', href: '/cook/', icon: '/images/icons/cook.svg?v=20260724-2', mascot: '/mascots/anime/sanji-cook.webp', extras: ['/mascots/anime/robin-so-che.webp', '/mascots/anime/nezuko-di-cho.webp', '/mascots/anime/nami-nau.webp'],
    title: 'Cà Can Cook', subtitle: 'Đồ tui nấu và reels bếp núc gom riêng một chỗ.',
    blurb: 'Đồ nhà tui tự nấu.', heroBg: '#BDE8FF', heroInk: '#2A1450', tint: '#DDF2FF' },
  { id: 'collect', label: 'Sưu tầm', href: '/collect/', icon: '/images/icons/suu-tap.svg', mascot: '/mascots/anime/zoro-map.webp', extras: ['/mascots/anime/natsu-an-no.webp', '/mascots/anime/chae-caphe.webp', '/mascots/anime/saitama-bill.webp'],
    title: 'Sưu tầm', subtitle: 'Bài người ta post hay, reels đáng lưu và mấy nguồn cảm hứng ăn uống.',
    blurb: 'Bài hay, reels đáng lưu.', heroBg: '#2A1450', heroInk: '#fff', tint: '#EDE6FF' },
];

export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
