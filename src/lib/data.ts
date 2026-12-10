import { getCollection, getEntry } from 'astro:content';

export async function getProjects() {
  const items = await getCollection('projects', (p) => !p.data.hidden);
  return items.sort((a, b) => a.data.order - b.data.order);
}

export async function getProfile() {
  const me = await getEntry('profile', 'me');
  if (!me) throw new Error('data/profile.yaml 里缺少 id: me');
  return me.data;
}
