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
    title: '月度收支账',
    slug: '月度现金流 · 无需联网 · 无需登录',
    description: '让每月现金流一目了然，掌握你的经济秩序感',
    href: 'http://monthledger.linyn.xin/',
    badges: ['React', 'TypeScript', 'Vite'],
    swatch: 'green',
  },
  {
    id: 'asset-sim',
    title: '资产增长模型',
    slug: '复利是世界上第八大奇迹',
    description: '了解你的资产复利趋势，看看你距离利息超过收入还要多久。FIRE人生，启动！',
    href: 'http://compoundinterest.linyn.xin',
    badges: ['HTML', 'CSS', 'JavaScript'],
    swatch: 'green',
  },
  {
    id: 'colorreverse',
    title: '暖色护眼插件',
    slug: '软件去蓝光 · 超越物理亮度限制',
    description: '轻轻暖暖滤镜，长时用眼好伙伴',
    href: 'https://github.com/linyn-zero/ColorReverse',
    badges: ['C#', '.NET 8', 'WinForms'],
    swatch: 'blue',
  },
  {
    id: 'snipfloat',
    title: '悬浮截图',
    slug: '截图插件 · 快捷阅图 · 开机自启',
    description: 'Win+Shift+S 截图后弹出缩略图，点击图片则展开大图，保持悬浮，方便各种对照需求，不再频繁切窗口',
    href: 'https://github.com/linyn-zero/SnipFloat',
    badges: ['CMake', 'Win32'],
    swatch: 'blue',
  },
  {
    id: 'phos',
    title: '文本转二维码',
    slug: '光传输 · 多端适配',
    description: '文本文件传输费劲？试试转二维码视频，光学传文件，仅需一个 html 文件，多端适配',
    href: 'https://github.com/Kaklaber/Phos',
    badges: ['HTML', 'JavaScript', '基于 Phos'],
    swatch: 'blue',
  },
]
