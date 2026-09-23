import manifest from './generated/manifest.json';
import { withBasePath } from './html.js';

export const site = manifest;
export const groups = manifest.groups;

const articleModules = import.meta.glob('/src/lib/generated/articles/*.json');

export const groupPath = (group) => withBasePath(`/category/${group}`);

export const articlePath = (group, slug) =>
  withBasePath(`/article/${group}/${slug}`);

export const getGroup = (key) =>
  groups.find((group) => group.key === key) || null;

export const getArticle = (groupKey, slug) => {
  const group = getGroup(groupKey);
  if (!group) return null;
  return group.articles.find((article) => article.slug === slug) || null;
};

export const loadArticle = async (group, slug) => {
  const key = `/src/lib/generated/articles/${group}--${slug}.json`;
  const loader = articleModules[key];
  if (!loader) return null;
  const mod = await loader();
  return mod.default;
};

export const getPrevNext = (groupKey, slug) => {
  const group = getGroup(groupKey);
  if (!group) return { prev: null, next: null };
  const index = group.articles.findIndex((article) => article.slug === slug);
  return {
    prev: index > 0 ? group.articles[index - 1] : null,
    next:
      index >= 0 && index < group.articles.length - 1
        ? group.articles[index + 1]
        : null,
  };
};

export const allArticles = groups.flatMap((group) =>
  group.articles.map((article) => ({
    ...article,
    group: group.key,
    groupTitle: group.title,
  }))
);
