import { error } from '@sveltejs/kit';
import {
  allArticles,
  getArticle,
  getGroup,
  getPrevNext,
  loadArticle,
} from '$lib/content.js';

export const entries = () =>
  allArticles.map((article) => ({
    group: article.group,
    slug: article.slug,
  }));

export async function load({ params }) {
  const group = getGroup(params.group);
  const article = getArticle(params.group, params.slug);
  if (!group || !article) {
    throw error(404, 'المقال غير موجود');
  }
  const content = await loadArticle(params.group, params.slug);
  const { prev, next } = getPrevNext(params.group, params.slug);
  return { group, article, content, prev, next };
}
