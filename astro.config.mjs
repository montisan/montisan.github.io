import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://montisan.com',
  trailingSlash: 'always',
  // 旧版 Jekyll 博客的链接（/:year/:slug/）重定向到新文章地址
  redirects: {
    '/2016/apirequester-and-ptwvjsbridge/': '/posts/apirequester-and-ptwvjsbridge/',
    '/2016/appstore-app-review-experience/': '/posts/appstore-app-review-experience/',
    '/2016/a-method-of-graphic-layout/': '/posts/a-method-of-graphic-layout/',
    '/2016/mvvm-to-mvvmm/': '/posts/mvvm-to-mvvmm/',
    '/2016/ios-operation-system-history/': '/posts/ios-operation-system-history/',
    '/2016/ios-file-system-directories/': '/posts/ios-file-system-directories/',
    '/2016/ios-boot-process/': '/posts/ios-boot-process/',
    '/2016/ios-launchd-process/': '/posts/ios-launchd-process/',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/search/'),
    }),
  ],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
});
