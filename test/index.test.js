import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

function read(file) {
  return fs.readFileSync(path.resolve(root, file), 'utf8');
}

function exists(file) {
  return fs.existsSync(path.resolve(root, file));
}

function wordCount(text) {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

test('README.md exists', () => {
  assert.ok(exists('README.md'));
});

test('README.md has a Usage section', () => {
  const readme = read('README.md');
  assert.ok(/^## Usage/m.test(readme), 'README.md must contain a "## Usage" section');
});

test('README.md credits Asdale Dynamics, LLC', () => {
  const readme = read('README.md');
  assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README.md must credit Asdale Dynamics, LLC');
});

test('LICENSE exists with exact copyright line', () => {
  assert.ok(exists('LICENSE'));
  const license = read('LICENSE');
  assert.ok(
    license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'),
    'LICENSE must contain exact line: Copyright (c) 2026 Asdale Dynamics, LLC'
  );
});

test('docs directory has 4 guides with 3000+ words each', () => {
  const docs = [
    'docs/data-training-opt-outs.md',
    'docs/free-vs-enterprise-accounts.md',
    'docs/never-paste.md',
    'docs/employer-policy-checklist.md'
  ];
  assert.strictEqual(docs.filter(exists).length, 4, 'all 4 guide docs must exist');
  for (const doc of docs) {
    const count = wordCount(read(doc));
    assert.ok(count >= 3000, `${doc} must have 3000+ words, has ${count}`);
  }
});

test('site HTML files exist', () => {
  const pages = [
    'site/index.html',
    'site/data-training-opt-outs.html',
    'site/free-vs-enterprise-accounts.html',
    'site/never-paste.html',
    'site/employer-policy-checklist.html'
  ];
  assert.strictEqual(pages.filter(exists).length, 5, 'all 5 site pages must exist');
  assert.ok(exists('site/style.css'), 'site/style.css must exist');
});

test('all local links in HTML pages resolve to existing files', () => {
  const pages = fs.readdirSync(path.resolve(root, 'site')).filter((f) => f.endsWith('.html'));
  const missing = [];
  for (const page of pages) {
    const html = read(`site/${page}`);
    const dir = path.dirname(`site/${page}`);
    const hrefs = html.matchAll(/href="([^"]+)"/g);
    for (const m of hrefs) {
      let target = m[1];
      // skip absolute/external links
      if (target.startsWith('http://') || target.startsWith('https://') || target.startsWith('mailto:')) {
        continue;
      }
      const resolved = path.resolve(dir, target);
      if (!fs.existsSync(resolved)) {
        missing.push(`${page}: ${target}`);
      }
    }
    const srcs = html.matchAll(/src="([^"]+)"/g);
    for (const m of srcs) {
      let target = m[1];
      if (target.startsWith('http://') || target.startsWith('https://')) {
        continue;
      }
      const resolved = path.resolve(dir, target);
      if (!fs.existsSync(resolved)) {
        missing.push(`${page}: ${target}`);
      }
    }
  }
  assert.strictEqual(missing.length, 0, 'broken local links:\n' + missing.join('\n'));
});

test('each HTML guide page links to its source markdown doc', () => {
const mapping = {
  'site/data-training-opt-outs.html': 'docs/data-training-opt-outs.md',
  'site/free-vs-enterprise-accounts.html': 'docs/free-vs-enterprise-accounts.md',
  'site/never-paste.html': 'docs/never-paste.md',
  'site/employer-policy-checklist.html': 'docs/employer-policy-checklist.md'
};
  for (const [page, doc] of Object.entries(mapping)) {
    const html = read(page);
    assert.ok(html.includes(doc), `${page} must link to ${doc}`);
    assert.ok(exists(doc), `${doc} must exist`);
  }
});

test('index.html links to all guides', () => {
  const index = read('site/index.html');
  for (const guide of [
    'data-training-opt-outs.html',
    'free-vs-enterprise-accounts.html',
    'never-paste.html',
    'employer-policy-checklist.html'
  ]) {
    assert.ok(index.includes(guide), `index.html must link to ${guide}`);
  }
});

test('no stubs, TODOs, or placeholder content', () => {
  const files = [
    'README.md',
    'docs/data-training-opt-outs.md',
    'docs/free-vs-enterprise-accounts.md',
    'docs/never-paste.md',
    'docs/employer-policy-checklist.md',
    'site/index.html',
    'site/data-training-opt-outs.html',
    'site/free-vs-enterprise-accounts.html',
    'site/never-paste.html',
    'site/employer-policy-checklist.html',
    'site/style.css'
  ];
  const issues = [];
  for (const file of files) {
    const text = read(file);
    for (const [pattern, label] of [['TODO', 'TODO'], ['FIXME', 'FIXME'], ['STUB', 'stub'], ['Lorem ipsum', 'placeholder'], ['placeholder content', 'placeholder']]) {
      if (new RegExp(pattern, 'i').test(text)) {
        issues.push(`${file}: contains ${label}`);
      }
    }
  }
  assert.strictEqual(issues.length, 0, 'issues found:\n' + issues.join('\n'));
});
