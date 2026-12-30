#!/usr/bin/env node
/**
 * 快速新建文章或短记：
 *   npm run new:post "文章标题"
 *   npm run new:note "今天的一点感想"
 * 可选参数：--slug=my-slug 指定文件名
 */
import { existsSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const args = process.argv.slice(2);
const type = args[0];
const slugArg = args.find((arg) => arg.startsWith('--slug='))?.slice('--slug='.length);
const text = args
  .slice(1)
  .filter((arg) => !arg.startsWith('--'))
  .join(' ')
  .trim();

if (type !== 'post' && type !== 'note') {
  console.error('用法：');
  console.error('  npm run new:post "文章标题"');
  console.error('  npm run new:note "短记内容"');
  process.exit(1);
}

const now = new Date();
const pad = (value) => String(value).padStart(2, '0');
const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
const time = `${pad(now.getHours())}${pad(now.getMinutes())}`;

function slugify(input) {
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function uniquePath(dir, base) {
  let candidate = join(dir, `${base}.md`);
  let counter = 2;
  while (existsSync(candidate)) {
    candidate = join(dir, `${base}-${counter}.md`);
    counter += 1;
  }
  return candidate;
}

if (type === 'post') {
  const title = text || '未命名文章';
  const slug = slugArg || slugify(title) || `post-${date.replace(/-/g, '')}-${time}`;
  const file = uniquePath(join(root, 'src/content/posts'), slug);
  const tpl = `---
title: ${JSON.stringify(title)}
description: ""
pubDate: ${date}
tags: []
draft: true
---

在这里开始写。
`;
  writeFileSync(file, tpl, 'utf8');
  console.log(`已创建文章：${file}`);
  console.log('写完后记得把 draft 改为 false，或直接删除 draft 一行。');
} else {
  const content = text || '写下此刻的想法……';
  const firstLine = content.split('\n')[0].replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const slug = slugArg || slugify(firstLine) || 'note';
  const file = uniquePath(join(root, 'src/content/notes'), `${date}-${slug}`);
  const tpl = `---
date: ${date}
tags: []
draft: true
---

${content}
`;
  writeFileSync(file, tpl, 'utf8');
  console.log(`已创建短记：${file}`);
  console.log('写完后记得把 draft 改为 false，或直接删除 draft 一行。');
}
