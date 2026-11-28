export type Toy = {
  id: string
  title: string
  slug: string
  description: string
  href?: string
  badge?: string
  swatch: 'blue' | 'green'
  soon?: boolean
}

export const toys: Toy[] = [
  {
    id: 'monthledger',
    title: '收支台账',
    slug: 'monthledger',
    description: '本机账本，无账号无云端。按月记一笔，数据留在你的硬盘里。',
    href: 'https://linyn-zero.github.io/monthledger/',
    swatch: 'blue',
  },
  {
    id: 'phos',
    title: '文本转二维码',
    slug: '光学传文本',
    description: '局域网屏幕光学传文本到手机，免扫码登录、免动剪贴板同步。',
    href: 'https://github.com/Kaklaber/Phos',
    badge: '基于 Phos',
    swatch: 'green',
  },
  {
    id: 'colorreverse',
    title: 'ColorReverse',
    slug: '托盘护眼',
    description: '托盘暖色护眼，不挡鼠标。长时间看屏时轻轻暖一层。',
    href: 'https://github.com/linyn-zero/ColorReverse',
    swatch: 'blue',
  },
  {
    id: 'snipfloat',
    title: 'SnipFloat',
    slug: '截图悬浮',
    description: 'Win+Shift+S 后悬浮缩略图，对照文档、对答案时不来回切窗口。',
    href: 'https://github.com/linyn-zero/SnipFloat',
    swatch: 'green',
  },
  {
    id: 'asset-sim',
    title: '资产推演',
    slug: '滚动对比',
    description: '收益与收支逐年滚动对比，看清长期趋势（尚在打磨中）。',
    swatch: 'blue',
    soon: true,
  },
]
