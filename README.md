# 张启晨 · 游戏策划作品集

网站：https://jokiller-git.github.io （Astro 静态站，推送到 master 后由 GitHub Actions 自动构建部署）

## 平时改内容只需要动这几处

| 想改什么 | 改哪里 |
| --- | --- |
| 作品列表、排序、标题、标签、视频链接 | `data/projects.yaml` |
| 姓名、简介、技能、经历 | `data/profile.yaml` |
| 作品截图 | `src/assets/projects/<作品id>/`，按文件名排序 |
| 作品详情长文（可选） | `src/content/projects/<作品id>/zh.md`、`en.md`，模板见 `_template.md` |
| 关于页 | `src/content/pages/about/zh.md`、`en.md` |
| 简历 PDF | `public/resume/CV.pdf` |
| 导航、按钮等界面文字 | `src/i18n/ui.ts` |
| 颜色、字体 | `src/styles/global.css` 顶部 |

每个文字字段都写成 `{ zh: 中文, en: English }`，英文不填时自动显示中文。中文页面在根路径，英文页面在 `/en/` 下。

## 本地预览

```
npm install
npm run dev
```

然后打开 http://localhost:4321 。
