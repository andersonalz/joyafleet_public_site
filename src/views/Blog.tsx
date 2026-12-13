/*
 * Copyright 2026 Joya Fleet
 * SPDX-License-Identifier: Apache-2.0
 */

import { BookOpen } from 'lucide-react';
import { IndexPage } from '../components/IndexPage';
import { BLOG_INDEX_CONTENT } from '../content/index-pages';
import type { ContentDocument } from '../content/site-contract';
import { BlogOverviewClient, type BlogCard } from '../components/BlogOverviewClient';

export default function Blog({ posts, document = BLOG_INDEX_CONTENT }: { posts: BlogCard[]; document?: ContentDocument }) {
  return (
    <IndexPage document={document} fallback={BLOG_INDEX_CONTENT} listId="articles" icon={<BookOpen size={14} className="text-[#8CBD00]" />}>
      <BlogOverviewClient posts={posts} section={document.sections.find(({ id }) => id === 'articles')} />
    </IndexPage>
  );
}
