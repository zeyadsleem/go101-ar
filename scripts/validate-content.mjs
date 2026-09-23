import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const articles = JSON.parse(
  fs.readFileSync(path.join(root, 'content', 'articles.json'), 'utf8')
);

const count = (text, regex) => (text.match(regex) || []).length;

let failures = 0;
let checked = 0;

for (const [group, slugs] of Object.entries(articles)) {
  for (const slug of slugs) {
    const file = path.join(root, 'content', group, `${slug}.md`);
    if (!fs.existsSync(file)) {
      console.log(`MISSING ${group}/${slug}`);
      failures += 1;
      continue;
    }
    const raw = fs.readFileSync(file, 'utf8');
    const source = fs.readFileSync(
      path.join(root, 'content-src', group, `${slug}.md`),
      'utf8'
    );
    checked += 1;

    if (!/lang:\s*ar/.test(raw)) {
      console.log(`NOT ARABIC ${group}/${slug}`);
      failures += 1;
    }

    const fences = count(raw, /```/g);
    const sourceFences = count(source, /```/g);
    if (fences !== sourceFences) {
      console.log(
        `FENCES ${group}/${slug}: ${fences} vs source ${sourceFences}`
      );
      failures += 1;
    }

    const text = raw.replace(/```[\s\S]*?```/g, '');
    const noteOpen = count(text, /<div class="note/g);
    const noteClose = count(text, /<\/div>/g);
    const sourceText = source.replace(/```[\s\S]*?```/g, '');
    const sourceNoteOpen = count(sourceText, /<div class="note/g);
    if (noteOpen !== sourceNoteOpen || noteClose < noteOpen) {
      console.log(
        `NOTES ${group}/${slug}: ${noteOpen} vs source ${sourceNoteOpen}, closes ${noteClose}`
      );
      failures += 1;
    }

    const images = count(raw, /!\[[^\]]*\]\(/g);
    const sourceImages = count(source, /!\[[^\]]*\]\(/g);
    if (images !== sourceImages) {
      console.log(
        `IMAGES ${group}/${slug}: ${images} vs source ${sourceImages}`
      );
      failures += 1;
    }
  }
}

console.log(
  failures === 0
    ? `ALL OK (${checked} articles)`
    : `${failures} problems out of ${checked}`
);
process.exit(failures === 0 ? 0 : 1);
