import type { ImageMetadata } from 'astro';

const all = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/projects/*/*.{png,jpg,jpeg,webp,gif}',
  { eager: true },
);

const byNumber = (a: string, b: string) => a.localeCompare(b, undefined, { numeric: true });

/** 某个作品文件夹里的全部图片，按文件名自然排序。 */
export function projectImages(id: string) {
  return Object.keys(all)
    .filter((p) => p.startsWith(`/src/assets/projects/${id}/`))
    .sort(byNumber)
    .map((p) => ({ file: p.split('/').pop()!, src: all[p].default }));
}

export function projectCover(id: string, cover?: string) {
  const imgs = projectImages(id);
  return (cover && imgs.find((i) => i.file === cover)) || imgs[0];
}
