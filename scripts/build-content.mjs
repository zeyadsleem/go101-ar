import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';
import hljs from 'highlight.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const contentDir = path.join(root, 'content');
const generatedDir = path.join(root, 'src', 'lib', 'generated');

const structure = JSON.parse(
  fs.readFileSync(path.join(contentDir, 'structure.json'), 'utf8')
);
const articles = JSON.parse(
  fs.readFileSync(path.join(contentDir, 'articles.json'), 'utf8')
);

const markdown = new MarkdownIt({
  html: true,
  linkify: false,
  typographer: false,
  highlight(str, lang) {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return hljs.highlight(str, { language: lang, ignoreIllegals: true })
          .value;
      } catch (e) {
        return '';
      }
    }
    return '';
  },
});

const slugifyHeading = (text) =>
  text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

const addHeadingIds = (html) =>
  html.replace(
    /<h([2-3])([^>]*)>(.*?)<\/h\1>/gs,
    (match, level, attrs, inner) => {
      if (/id=/.test(attrs)) return match;
      const text = inner.replace(/<[^>]+>/g, '').trim();
      const id = slugifyHeading(text);
      if (!id) return match;
      return `<h${level}${attrs} id="${id}">${inner}</h${level}>`;
    }
  );

const extractHeadings = (html) => {
  const headings = [];
  const regex = /<h([23])[^>]*id="([^"]*)"[^>]*>(.*?)<\/h[23]>/gs;
  let match;
  while ((match = regex.exec(html)) !== null) {
    headings.push({
      depth: Number(match[1]),
      id: match[2],
      text: match[3].replace(/<[^>]+>/g, '').trim(),
    });
  }
  return headings;
};

const stripHtml = (html) =>
  html
    .replace(/<pre[\s\S]*?<\/pre>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const normalizeText = (text) =>
  text.replace(/[\u064B-\u065F\u0670]/g, '').toLowerCase();

const run = () => {
  fs.rmSync(generatedDir, { recursive: true, force: true });
  fs.mkdirSync(path.join(generatedDir, 'articles'), { recursive: true });

  const manifestGroups = [];
  const searchIndex = [];
  let missing = 0;
  let total = 0;

  for (const group of structure.groups) {
    const slugs = articles[group.key] || [];
    const groupArticles = [];

    for (const slug of slugs) {
      const file = path.join(contentDir, group.key, `${slug}.md`);
      if (!fs.existsSync(file)) {
        console.log(`missing: ${group.key}/${slug}`);
        missing += 1;
        continue;
      }
      const raw = fs.readFileSync(file, 'utf8');
      const { data, content } = matter(raw);
      let html = markdown.render(content);
      html = addHeadingIds(html);

      const entry = {
        slug,
        group: group.key,
        title: data.title || slug,
        headings: extractHeadings(html),
        html,
      };

      fs.writeFileSync(
        path.join(generatedDir, 'articles', `${group.key}--${slug}.json`),
        JSON.stringify(entry)
      );

      groupArticles.push({ slug, title: entry.title });
      searchIndex.push({
        group: group.key,
        slug,
        title: entry.title,
        groupTitle: group.title,
        text: normalizeText(stripHtml(html)).slice(0, 3000),
      });
      total += 1;
    }

    manifestGroups.push({
      key: group.key,
      title: group.title,
      description: group.description,
      articles: groupArticles,
    });
  }

  const manifest = {
    title: structure.title,
    titleAr: structure.titleAr,
    subtitle: structure.subtitle,
    author: structure.author,
    sourceUrl: structure.sourceUrl,
    repoUrl: structure.repoUrl,
    groups: manifestGroups,
  };

  fs.writeFileSync(
    path.join(generatedDir, 'manifest.json'),
    JSON.stringify(manifest)
  );
  fs.writeFileSync(
    path.join(generatedDir, 'search-index.json'),
    JSON.stringify({ articles: searchIndex })
  );

  console.log(`Generated ${total} articles (missing ${missing})`);
};

run();
