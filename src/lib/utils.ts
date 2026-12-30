import type { CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export type Note = CollectionEntry<'notes'>;

/** 开发环境显示草稿，生产构建自动过滤 `draft: true` */
export function visiblePosts(posts: Post[]): Post[] {
  return posts
    .filter((post) => import.meta.env.DEV || !post.data.draft)
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export function visibleNotes(notes: Note[]): Note[] {
  return notes
    .filter((note) => import.meta.env.DEV || !note.data.draft)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

const dateFormatter = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'Asia/Shanghai',
});

const shortDateFormatter = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  timeZone: 'Asia/Shanghai',
});

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

export function formatShortDate(date: Date): string {
  return shortDateFormatter.format(date).replace(/\//g, '-');
}

export function toISODate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** 粗略估算阅读时长：中文按 400 字/分钟，英文按 200 词/分钟 */
export function readingTime(body: string | undefined): number {
  const text = (body ?? '').replace(/```[\s\S]*?```/g, '');
  const cjk = (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const words = (text.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) ?? []).length;
  return Math.max(1, Math.round(cjk / 400 + words / 200));
}

/** 收集文章与短记里的全部标签 */
export function collectTags(posts: Post[], notes: Note[]): string[] {
  const set = new Set<string>();
  for (const post of posts) post.data.tags.forEach((tag) => set.add(tag));
  for (const note of notes) note.data.tags.forEach((tag) => set.add(tag));
  return [...set].sort((a, b) => a.localeCompare(b, 'zh-CN'));
}

export function tagPath(tag: string): string {
  return `/tags/${encodeURIComponent(tag)}/`;
}

export function postPath(post: Post): string {
  return `/posts/${post.id}/`;
}

export function notePath(note: Note): string {
  return `/notes/#${note.id}`;
}

/** 取纯文本摘要，用于 RSS 等场景 */
export function excerpt(body: string | undefined, length = 80): string {
  const text = (body ?? '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~\-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > length ? `${text.slice(0, length)}…` : text;
}
