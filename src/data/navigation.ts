export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: NavItem[] = [
  { label: 'Ana Sayfa', href: '/' },
  { label: 'Hakkımızda', href: '/hakkimizda' },
  { label: 'Mutfak Dolabı', href: '/mutfak-dolabi' },
  { label: 'Banyo Dolabı', href: '/banyo-dolabi' },
  { label: 'Oda Kapıları', href: '/oda-kapilari' },
  { label: 'Anahtar Teslim Tadilat', href: '/anahtar-teslim-tadilat' },
  { label: 'İletişim', href: '/iletisim' },
];

export const serviceNav: NavItem[] = [
  { label: 'Mutfak Dolabı İmalatı', href: '/mutfak-dolabi' },
  { label: 'Banyo Dolabı İmalatı', href: '/banyo-dolabi' },
  { label: 'Oda Kapısı İmalatı', href: '/oda-kapilari' },
  { label: 'Anahtar Teslim Tadilat', href: '/anahtar-teslim-tadilat' },
];
