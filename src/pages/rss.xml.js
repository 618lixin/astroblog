import rss from '@astrojs/rss';
import { getSortedPosts } from '../utils/posts';

export async function GET(context) {
  const posts = await getSortedPosts();
  return rss({
    title: 'WAHAHA.BLOG',
    description: '在月之暗面，记录每一次微小的闪光。',
    site: context.site ?? 'https://wahaha.example.com',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
      categories: post.data.tags,
    })),
    customData: '<language>zh-CN</language>',
  });
}
