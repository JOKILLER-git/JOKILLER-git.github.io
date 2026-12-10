import type { Lang } from '../i18n/ui';

function youtubeId(url: string) {
  const m = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return m?.[1];
}

function bilibiliId(input: string) {
  return input.match(/(BV[\w]{10})/)?.[1];
}

export type Video = { provider: 'bilibili' | 'youtube'; embed: string; page: string };

/** 中文页面优先 B 站，英文页面优先 YouTube，只有一个就用那一个。 */
export function pickVideos(lang: Lang, youtube?: string, bilibili?: string): Video[] {
  const list: Video[] = [];
  const bv = bilibili ? bilibiliId(bilibili) : undefined;
  if (bv)
    list.push({
      provider: 'bilibili',
      embed: `https://player.bilibili.com/player.html?bvid=${bv}&autoplay=0&high_quality=1`,
      page: `https://www.bilibili.com/video/${bv}`,
    });
  const yt = youtube ? youtubeId(youtube) : undefined;
  if (yt)
    list.push({
      provider: 'youtube',
      embed: `https://www.youtube-nocookie.com/embed/${yt}`,
      page: `https://www.youtube.com/watch?v=${yt}`,
    });
  return lang === 'en' ? list.reverse() : list;
}
