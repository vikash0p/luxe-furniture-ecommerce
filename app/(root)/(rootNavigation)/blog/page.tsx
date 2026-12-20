import BlogContainer from '@/components/BlogComponents/BlogContainer';
import { BlogMeta } from '../../../../src/meta/BlogMeta';

export const metadata = BlogMeta;

const Blog = () => (
  <main>
    <BlogContainer />
  </main>
);

export default Blog;
