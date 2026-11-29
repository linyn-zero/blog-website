export const profile = {
  nameZh: '黄 鑫',
  nameEn: 'Huang Xin',
  avatarSrc: `${import.meta.env.BASE_URL}avatar.jpg`,
  avatarAlt: '黄鑫 头像',
  affiliation: [
    'M.Eng student · 2nd Year',
    'School of CSE',
    'Sun Yat-Sen University',
    '',
    'B.Eng. at CSE, SYSU',
  ],
  links: [
    {
      label: 'Studied under',
      text: 'XianWei Zhang',
      href: 'https://cse.sysu.edu.cn/teacher/ZhangXianwei',
    },
    {
      label: 'Lab',
      text: 'arcSYSu lab',
      href: 'https://arcsysu.tech/',
    },
    {
      label: 'GitHub',
      text: 'linyn-zero',
      href: 'https://github.com/linyn-zero',
    },
    {
      label: 'Email',
      text: 'linyn_zero@foxmail.com',
      href: 'mailto:linyn_zero@foxmail.com',
    },
  ],
} as const
