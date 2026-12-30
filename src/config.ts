export const SITE = {
  url: 'https://montisan.com',
  title: 'Montisan',
  description: '记录长文思考，也收藏零碎日常。',
  author: 'Montisan',
  tagline: '写长文，也记短句。',
  bio: '一个安静的个人博客，存放阅读、思考与生活的片段。',
  email: 'imontisan@gmail.com',
  nav: [
    { label: '首页', href: '/' },
    { label: '文章', href: '/posts/' },
    { label: '短记', href: '/notes/' },
    { label: '标签', href: '/tags/' },
    { label: '关于', href: '/about/' },
  ],
};

/**
 * 评论系统 giscus：基于 GitHub Discussions，免费、无后端。
 * 配置步骤见 README。四项都填好后评论区才会显示。
 * https://giscus.app
 */
export const GISCUS = {
  repo: 'montisan/montisan.github.io', // 例如 'montisan/montisan.github.io'
  repoId: 'MDEwOlJlcG9zaXRvcnk3MTI0NTM0Mg==',
  category: 'Announcements',
  categoryId: 'DIC_kwDOBD8eHs4DOu31',
};
