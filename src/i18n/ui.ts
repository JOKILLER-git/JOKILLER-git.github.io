export const languages = { zh: '中文', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'zh';

/** 界面上的固定文字。新增页面时在这里加词条，两种语言都要写。 */
export const ui = {
  zh: {
    'nav.home': '首页',
    'nav.projects': '作品',
    'nav.about': '关于',
    'nav.resume': '简历',
    'nav.menu': '菜单',
    'home.featured': '精选作品',
    'home.allProjects': '查看全部作品',
    'home.experience': '经历',
    'home.skills': '技能',
    'project.role': '我的职责',
    'project.engine': '引擎',
    'project.year': '年份',
    'project.highlights': '设计亮点',
    'project.video': '演示视频',
    'project.gallery': '图集',
    'project.links': '相关链接',
    'project.docs': '设计文档下载',
    'project.course': '课程',
    'project.team': '形式',
    'type.game': '电子游戏',
    'type.tabletop': '桌游',
    'type.visual': '视觉开发',
    'type.research': '研究与分析',
    'projects.games': '游戏作品',
    'projects.visual': '视觉开发',
    'projects.research': '研究与分析',
    'project.back': '返回作品列表',
    'project.videoBlocked': '视频无法加载？',
    'project.openVideo': '在新窗口打开',
    'resume.download': '下载 PDF 简历',
    'resume.mobileHint': '手机上可能无法直接预览 PDF，请点击下方按钮查看。',
    'footer.built': '用 Astro 构建',
    'lang.switch': 'English',
  },
  en: {
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.about': 'About',
    'nav.resume': 'Resume',
    'nav.menu': 'Menu',
    'home.featured': 'Featured work',
    'home.allProjects': 'See all projects',
    'home.experience': 'Experience',
    'home.skills': 'Skills',
    'project.role': 'My role',
    'project.engine': 'Engine',
    'project.year': 'Year',
    'project.highlights': 'Design highlights',
    'project.video': 'Gameplay video',
    'project.gallery': 'Gallery',
    'project.links': 'Links',
    'project.docs': 'Design documents',
    'project.course': 'Course',
    'project.team': 'Team',
    'type.game': 'Video game',
    'type.tabletop': 'Tabletop',
    'type.visual': 'Visual development',
    'type.research': 'Research',
    'projects.games': 'Games',
    'projects.visual': 'Visual development',
    'projects.research': 'Research & analysis',
    'project.back': 'Back to projects',
    'project.videoBlocked': 'Video not loading?',
    'project.openVideo': 'Open in a new tab',
    'resume.download': 'Download PDF resume',
    'resume.mobileHint': 'PDF preview may not work on phones. Use the button below instead.',
    'footer.built': 'Built with Astro',
    'lang.switch': '中文',
  },
} as const;

export type UIKey = keyof (typeof ui)['zh'];

export function useT(lang: Lang) {
  return (key: UIKey) => ui[lang][key] ?? ui[defaultLang][key];
}

/** 中文在根路径，英文在 /en/ 下。 */
export function localePath(lang: Lang, path = '/') {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean === '/' ? '/' : clean}`;
}

/** 当前页面在另一种语言下的地址，用于语言切换按钮。 */
export function alternatePath(pathname: string, target: Lang) {
  const stripped = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  return localePath(target, stripped);
}

/** 取双语字段：优先当前语言，没有就回退中文。 */
export function pick<T>(value: { zh: T; en?: T } | undefined, lang: Lang): T | undefined {
  if (!value) return undefined;
  const v = value[lang];
  const empty = v === undefined || v === '' || (Array.isArray(v) && v.length === 0);
  return empty ? value.zh : v;
}

/** 供 getStaticPaths 使用：中文 locale 为 undefined（根路径），英文为 'en'。每次返回新对象。 */
export function localeParamsList() {
  return [
    { params: { locale: undefined as string | undefined }, props: { lang: 'zh' as Lang } },
    { params: { locale: 'en' as string | undefined }, props: { lang: 'en' as Lang } },
  ];
}
