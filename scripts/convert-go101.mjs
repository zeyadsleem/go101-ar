import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'node-html-parser';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const sourcesDir = path.join(root, 'sources', 'pages');
const outDir = path.join(root, 'content-src');
const imagesDir = path.join(root, 'static', 'images', 'go101');

const GROUPS = [
  'fundamentals',
  'details-and-tips',
  'optimizations',
  'q-and-a',
  'generics',
  'quizzes',
  'bugs',
  'blog',
  'apps-and-libs',
];

const SKIP_FILES = new Set([
  '101',
  'bounds-check-elimination',
  'go-sdk',
  'tools',
  'tool-gold',
  'tool-golds',
  'bounds-check-elimination-old',
  'panic-and-recover-more-old',
  'quizzes',
]);

const decodeEntities = (text) =>
  text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) =>
      String.fromCodePoint(parseInt(code, 16))
    )
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');

const slugOf = (file) => file.replace(/\.(html|tmd|md)$/i, '');

const articleMap = new Map();
for (const group of GROUPS) {
  const dir = path.join(sourcesDir, group);
  if (!fs.existsSync(dir)) continue;
  for (const file of fs.readdirSync(dir)) {
    if (!/\.(html|tmd|md)$/i.test(file)) continue;
    const slug = slugOf(file);
    if (SKIP_FILES.has(slug)) continue;
    articleMap.set(slug.toLowerCase(), group);
  }
}

const copyImage = (group, src) => {
  const resolved = src.startsWith('../')
    ? path.join(sourcesDir, src.replace(/^\.\.\//, ''))
    : path.join(sourcesDir, group, src);
  if (!fs.existsSync(resolved)) return null;
  const filename = path.basename(resolved);
  const targetDir = path.join(imagesDir, group);
  fs.mkdirSync(targetDir, { recursive: true });
  const target = path.join(targetDir, filename);
  if (!fs.existsSync(target)) fs.copyFileSync(resolved, target);
  return `/images/go101/${group}/${filename}`;
};

const REDIRECTS = {
  'go-sdk': '/article/fundamentals/go-toolchain',
  tools: '/category/apps-and-libs',
  'tool-gold': '/article/apps-and-libs/golds',
  'tool-golds': '/article/apps-and-libs/golds',
  'bounds-check-elimination': '/article/optimizations/5-bce',
  'panic-and-recover-more-old': '/article/fundamentals/panic-and-recover-more',
  quizzes: '/category/quizzes',
};

const resolveLink = (href, group) => {
  if (!href) return null;
  if (/^[a-z]+:/i.test(href) || href.startsWith('//')) {
    const match = href.match(/^https?:\/\/go101\.org\/(?:article\/)?([^/]+)\/([^/]+?)(\.html)?(#.*)?$/);
    if (match) {
      const [, maybeGroup, name, , hash = ''] = match;
      if (GROUPS.includes(maybeGroup)) {
        if (name === '101') return `/category/${maybeGroup}${hash}`;
        return `/article/${maybeGroup}/${name}${hash}`;
      }
    }
    const articleMatch = href.match(/^https?:\/\/go101\.org\/article\/([^/]+?)(\.html)?(#.*)?$/);
    if (articleMatch) {
      const [, name, , hash = ''] = articleMatch;
      const found = articleMap.get(name.toLowerCase());
      if (found) return `/article/${found}/${name}${hash}`;
      return `/${hash}`;
    }
    return href;
  }
  if (href.startsWith('#')) return href;
  const hashIndex = href.indexOf('#');
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : '';
  let target = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  target = target.replace(/\.(html|md)$/i, '');
  const lastSegment = target.split('/').filter(Boolean).pop();
  if (REDIRECTS[lastSegment]) return `${REDIRECTS[lastSegment]}${hash}`;
  if (target === '101' || target.endsWith('/101')) {
    return `/category/${group}${hash}`;
  }
  const parts = target.split('/').filter(Boolean);
  if (parts.length === 1) {
    const found = articleMap.get(parts[0].toLowerCase());
    return found
      ? `/article/${found}/${parts[0]}${hash}`
      : `/category/${group}${hash}`;
  }
  const maybeGroup = parts[parts.length - 2];
  const name = parts[parts.length - 1];
  if (GROUPS.includes(maybeGroup)) {
    if (name === '101') return `/category/${maybeGroup}${hash}`;
    return `/article/${maybeGroup}/${name}${hash}`;
  }
  return `/${target}${hash}`;
};

const inline = (node, group) => {
  if (node.nodeType === 3) {
    return node.text.replace(/\s+/g, ' ');
  }
  if (node.nodeType !== 1) return '';

  const tag = node.rawTagName;
  const className = node.getAttribute('class') || '';
  const children = () => node.childNodes.map((c) => inline(c, group)).join('');

  if (className.includes('anchor')) return '';
  if (className.includes('tmd-tab-radio')) return '';

  switch (tag) {
    case 'code':
      return `\`${decodeEntities(node.text).trim()}\``;
    case 'em':
    case 'i':
      return `*${children().trim()}*`;
    case 'strong':
    case 'b':
      return `**${children().trim()}**`;
    case 'mark':
      return `<mark>${children().trim()}</mark>`;
    case 'a': {
      const href = node.getAttribute('href') || '';
      const text = children().trim() || href;
      const resolved = resolveLink(href, group);
      if (!resolved) return text;
      return `[${text}](${resolved})`;
    }
    case 'img': {
      const src = node.getAttribute('src') || '';
      const alt = node.getAttribute('alt') || '';
      const local = copyImage(group, src);
      return local ? `![${alt}](${local})` : `![${alt}](${src})`;
    }
    case 'sup':
      return `<sup>${children().trim()}</sup>`;
    case 'sub':
      return `<sub>${children().trim()}</sub>`;
    case 'br':
      return '\n';
    case 'span': {
      if (className.includes('tmd-dimmed') || className.includes('tmd-deleted')) {
        return children();
      }
      if (className.includes('tmd-mono-font')) {
        return `\`${children().trim()}\``;
      }
      return children();
    }
    default:
      return children();
  }
};

const block = (node, group) => {
  if (node.nodeType === 3) {
    const text = node.text.trim();
    return text ? `${text}\n` : '';
  }
  if (node.nodeType !== 1) return '';

  const tag = node.rawTagName;
  const className = node.getAttribute('class') || '';
  const id = node.getAttribute('id') || '';

  if (className.includes('anchor')) return '';
  if (tag === 'input' || tag === 'script' || tag === 'style') return '';

  if (tag === 'h1') return '';
  if (tag === 'h2') return `\n## ${inline(node, group).trim()}\n`;
  if (tag === 'h3') return `\n### ${inline(node, group).trim()}\n`;
  if (tag === 'h4') return `\n#### ${inline(node, group).trim()}\n`;
  if (tag === 'p') return `\n${inline(node, group).trim()}\n`;
  if (className.includes('tmd-usual')) {
    return `\n${inline(node, group).trim()}\n`;
  }

  if (tag === 'pre') {
    const raw = node.innerHTML;
    const languageMatch = raw.match(/class="[^"]*language-([a-z0-9]+)/i);
    let lang = languageMatch ? languageMatch[1].toLowerCase() : '';
    if (lang === 'go') lang = 'go';
    const code = decodeEntities(
      raw
        .replace(/<a[^>]*class="[^"]*anchor[^"]*"[^>]*><\/a>/g, '')
        .replace(/<[^>]+>/g, '')
    ).replace(/\n$/, '');
    return `\n\`\`\`${lang}\n${code}\n\`\`\`\n`;
  }

  if (tag === 'blockquote' || className.includes('tmd-quotation')) {
    const text = node.childNodes
      .map((child) => block(child, group))
      .join('')
      .trim()
      .split('\n')
      .filter((line) => line.trim())
      .map((line) => `> ${line}`)
      .join('\n');
    return `\n${text}\n`;
  }

  if (tag === 'ul' || tag === 'ol') {
    const ordered = tag === 'ol' || className.includes('ordered');
    let index = 1;
    const itemContent = (li) => {
      const parts = [];
      for (const child of li.childNodes) {
        if (child.nodeType === 3) {
          const text = (child.rawText ?? child.text).trim();
          if (text) parts.push(text);
          continue;
        }
        if (child.nodeType !== 1) continue;
        const childClass = child.getAttribute('class') || '';
        const childTag = child.rawTagName;
        if (childClass.includes('tmd-usual') || childTag === 'p') {
          parts.push(inline(child, group).trim());
        } else {
          parts.push(block(child, group).trim());
        }
      }
      return parts
        .filter(Boolean)
        .join(' ')
        .replace(/\s+\n\s+/g, '\n')
        .trim();
    };
    return `\n${node.childNodes
      .filter((child) => child.rawTagName === 'li')
      .map((li) => {
        const marker = ordered ? `${index++}. ` : '- ';
        return `${marker}${itemContent(li)}`;
      })
      .join('\n')}\n`;
  }

  if (tag === 'table') {
    const rows = node.querySelectorAll('tr');
    const lines = rows.map((row) => {
      const cells = row
        .querySelectorAll('th,td')
        .map((cell) => inline(cell, group).trim());
      return `| ${cells.join(' | ')} |`;
    });
    if (lines.length === 0) return '';
    const separator = `| ${lines[0]
      .split('|')
      .filter((cell) => cell.trim())
      .map(() => '---')
      .join(' | ')} |`;
    return `\n${[lines[0], separator, ...lines.slice(1)].join('\n')}\n`;
  }

  if (className.includes('tmd-callout')) {
    const content = node.childNodes
      .map((child) => block(child, group))
      .join('')
      .trim();
    return `\n<div class="note">\n\n${content}\n\n</div>\n`;
  }

  if (id === 'answer') {
    const content = node.childNodes
      .map((child) => block(child, group))
      .join('')
      .trim();
    return `\n<div class="note answer">\n\n${content}\n\n</div>\n`;
  }

  if (tag === 'img') {
    return `\n${inline(node, group)}\n`;
  }

  return node.childNodes.map((child) => block(child, group)).join('');
};

const clean = (markdown) =>
  markdown
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]+\n/g, '\n')
    .trim();

const getIndexOrder = (group) => {
  const indexPath = path.join(sourcesDir, group, '101.html');
  if (!fs.existsSync(indexPath)) return [];
  const dom = parse(fs.readFileSync(indexPath, 'utf8'));
  return dom
    .querySelectorAll('a')
    .filter((a) => (a.getAttribute('class') || '').includes('index'))
    .map((a) => (a.getAttribute('href') || '').replace(/\.html$/i, ''))
    .filter((href) => href && !href.includes('/'));
};

const run = () => {
  fs.mkdirSync(imagesDir, { recursive: true });

  const articles = {};

  for (const group of GROUPS) {
    const dir = path.join(sourcesDir, group);
    if (!fs.existsSync(dir)) continue;
    const order = getIndexOrder(group);
    const bySlug = new Map();
    for (const f of fs.readdirSync(dir)) {
      if (!/\.(html|tmd|md)$/i.test(f)) continue;
      const slug = slugOf(f);
      if (SKIP_FILES.has(slug)) continue;
      const key = slug.toLowerCase();
      const current = bySlug.get(key);
      if (!current || (/\.html$/i.test(f) && !/\.html$/i.test(current))) {
        bySlug.set(key, f);
      }
    }
    const files = [...bySlug.values()].sort((a, b) => {
        const ia = order.indexOf(slugOf(a));
        const ib = order.indexOf(slugOf(b));
        if (ia >= 0 && ib >= 0) return ia - ib;
        if (ia >= 0) return -1;
        if (ib >= 0) return 1;
        return a.localeCompare(b);
      });

    const outGroupDir = path.join(outDir, group);
    fs.mkdirSync(outGroupDir, { recursive: true });

    const list = [];
    for (const file of files) {
      const slug = slugOf(file);
      const htmlPath = path.join(dir, `${slug}.html`);
      const sourcePath = fs.existsSync(htmlPath)
        ? htmlPath
        : path.join(dir, file);
      const source = fs.readFileSync(sourcePath, 'utf8');
      const dom = parse(source);
      const h1 = dom.querySelector('h1');
      const title = h1 ? h1.text.replace(/\s+/g, ' ').trim() : slug;
      const rootNode =
        dom.querySelector('.tmd-doc') ||
        dom.querySelector('.tmd-base') ||
        dom.querySelector('body') ||
        dom;
      const body = clean(
        rootNode.childNodes.map((node) => block(node, group)).join('')
      );
      const frontmatter = [
        '---',
        `title: ${JSON.stringify(title)}`,
        `slug: ${slug}`,
        `group: ${group}`,
        'lang: en',
        '---',
        '',
      ].join('\n');
      fs.writeFileSync(
        path.join(outGroupDir, `${slug}.md`),
        `${frontmatter}${body}\n`
      );
      list.push(slug);
    }
    articles[group] = list;
    console.log(`${group}: ${list.length} articles`);
  }

  fs.writeFileSync(
    path.join(root, 'content', 'articles.json'),
    JSON.stringify(articles, null, 2)
  );
  console.log('done');
};

run();
