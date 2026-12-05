export type Toy = {
  id: string
  title: string
  slug: string
  description: string
  href?: string
  badges?: string[]
  swatch: 'blue' | 'green'
  soon?: boolean
}

export const toys: Toy[] = [
  {
    id: 'monthledger',
    title: 'Monthly Ledger',
    slug: 'Cash flow · Offline · No login',
    description:
      'See your monthly cash flow at a glance and keep your money sense in order.',
    href: 'http://monthledger.linyn.xin/',
    badges: ['React', 'TypeScript', 'Vite'],
    swatch: 'green',
  },
  {
    id: 'asset-sim',
    title: 'Coast FIRE Calculator',
    slug: 'Find your coast number',
    description:
      'Project compound growth and see when investment returns outpace your contributions and income. Coast FIRE, start here.',
    href: 'https://coastfire-calculator.com/',
    badges: ['HTML', 'CSS', 'JavaScript'],
    swatch: 'green',
  },
  {
    id: 'colorreverse',
    title: 'Warm Eye Filter',
    slug: 'Software blue-light cut · Beyond hardware brightness',
    description: 'A soft warm filter for long screen hours.',
    href: 'https://github.com/linyn-zero/ColorReverse',
    badges: ['C#', '.NET 8', 'WinForms'],
    swatch: 'blue',
  },
  {
    id: 'snipfloat',
    title: 'Floating Screenshot',
    slug: 'Snip · Pin · Autostart',
    description:
      'After Win+Shift+S, a thumbnail pops up; click to expand and keep it floating so you can compare without flipping windows.',
    href: 'https://github.com/linyn-zero/SnipFloat',
    badges: ['CMake', 'Win32'],
    swatch: 'blue',
  },
  {
    id: 'phos',
    title: 'Text to QR Video',
    slug: 'Optical transfer · Multi-device',
    description:
      'Need to move a text file without a network? Encode it as a QR video—one HTML file, works across devices.',
    href: 'https://txt2qr.linyn.xin',
    badges: ['HTML', 'JavaScript', 'Built on Phos'],
    swatch: 'blue',
  },
]
