import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** 中英文成对的文本字段。英文缺失时页面会回退显示中文。 */
const i18nText = z.object({ zh: z.string(), en: z.string().optional() });
const i18nList = z.object({ zh: z.array(z.string()), en: z.array(z.string()).optional() });

/** 链接文字可以只写一个字符串，也可以写 { zh, en }。 */
const label = z.union([z.string(), i18nText]).transform((v) => (typeof v === 'string' ? { zh: v, en: v } : v));
/** 外部链接（https://…）或站内文件（/docs/…）。 */
const link = z.object({ label, url: z.string().regex(/^(https?:\/\/|\/)/, '链接要以 https:// 或 / 开头') });

/** 作品元数据：data/projects.yaml，一个条目一个作品。 */
const projects = defineCollection({
  loader: file('data/projects.yaml'),
  schema: z.object({
    id: z.string(), // 网址里的名字，也是 src/assets/projects/<id>/ 图片文件夹名
    order: z.number().default(99),
    featured: z.boolean().default(false),
    hidden: z.boolean().default(false),
    // 分类：game 电子游戏 · tabletop 桌游 · visual 视觉开发 · research 研究分析
    type: z.enum(['game', 'tabletop', 'visual', 'research']).default('game'),
    year: z.string().optional(),
    engine: z.string().optional(),
    genre: z.array(z.string()).default([]),
    course: i18nText.optional(), // 来源课程，如 AP6401 Principles of Game Design
    team: i18nText.optional(), // 个人 / 小组（2 人）等
    title: i18nText,
    tagline: i18nText.optional(),
    role: i18nText.optional(),
    highlights: i18nList.optional(),
    cover: z.string().optional(), // 图片文件名，默认取文件夹里第一张
    youtube: z.string().optional(),
    bilibili: z.string().optional(),
    links: z.array(link).default([]),
    docs: z.array(link).default([]), // 可下载的设计文档
  }),
});

/** 作品详情长文（设计文档 / 复盘）：src/content/projects/<id>/zh.md 和 en.md，可选。 */
const writeups = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({}).passthrough(),
});

/** 个人信息、经历、技能：同样可由表格同步。 */
const profile = defineCollection({
  loader: file('data/profile.yaml'),
  schema: z.object({
    id: z.string(),
    name: i18nText,
    headline: i18nText,
    intro: i18nText,
    email: z.string().optional(),
    location: i18nText.optional(),
    socials: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    skills: z.array(z.object({ group: i18nText, items: z.array(z.string()) })).default([]),
    experience: z
      .array(
        z.object({
          period: z.string(),
          org: i18nText,
          role: i18nText,
          detail: i18nText.optional(),
        }),
      )
      .default([]),
  }),
});

/** 关于等单页长文：src/content/pages/<页面>/zh.md 和 en.md。 */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({ title: z.string().optional() }).passthrough(),
});

export const collections = { projects, writeups, profile, pages };
