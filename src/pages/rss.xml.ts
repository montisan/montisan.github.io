import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '../config';
import { excerpt, notePath, postPath, visibleNotes, visiblePosts } from '../lib/utils';

export async function GET(context: APIContext) {
  const posts = visiblePosts(await getCollection('posts'));
  const notes = visibleNotes(await getCollection('notes'));

  const postItems = posts.map((post) => ({
    title: post.data.title,
    description: post.data.description || excerpt(post.body, 120),
    pubDate: post.data.pubDate,
    link: new URL(postPath(post), SITE.url).href,
    categories: post.data.tags,
  }));

  const noteItems = notes.map((note) => ({
    title: excerpt(note.body, 30) || '短记',
    description: excerpt(note.body, 160),
    pubDate: note.data.date,
    link: new URL(notePath(note), SITE.url).href,
    categories: note.data.tags,
  }));

  const items = [...postItems, ...noteItems].sort(
    (a, b) => b.pubDate.getTime() - a.pubDate.getTime(),
  );

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items,
    customData: '<language>zh-cn</language>',
  });
}
