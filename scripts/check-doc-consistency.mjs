import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.resolve(__dirname, '..')
const docsRoot = path.join(projectRoot, 'docs')

const configFiles = [
  'docs/.vitepress/config/zh.ts',
  'docs/.vitepress/config/en.ts',
  'docs/.vitepress/config/ja.ts',
  'docs/.vitepress/config/ko.ts',
]

const bannedPatterns = [
  {
    regex: /src\/layouts\//,
    hint: 'Use src/components/Layout/ instead of src/layouts/',
  },
  {
    regex: /@\/layouts\//,
    hint: 'Use @/components/Layout/ instead of @/layouts/',
  },
  {
    regex: /src\/views\/organization\//,
    hint: 'Use actual paths under src/views/system/ and src/views/examples/',
  },
]

function readText(filePath) {
  return fs.readFileSync(filePath, 'utf8')
}

function existsDocLink(link) {
  if (!link || link.startsWith('http://') || link.startsWith('https://')) {
    return true
  }

  const clean = link.split('#')[0]
  if (!clean) {
    return true
  }

  if (clean === '/') {
    return fs.existsSync(path.join(docsRoot, 'index.md'))
  }

  const rel = clean.replace(/^\//, '')
  const mdPath = path.join(docsRoot, `${rel}.md`)
  const indexPath = path.join(docsRoot, rel, 'index.md')
  return fs.existsSync(mdPath) || fs.existsSync(indexPath)
}

function collectNavLinkIssues() {
  const issues = []
  const linkPattern = /link:\s*'([^']+)'/g

  for (const relPath of configFiles) {
    const absPath = path.join(projectRoot, relPath)
    const content = readText(absPath)
    let match

    while ((match = linkPattern.exec(content)) !== null) {
      const link = match[1]
      if (existsDocLink(link)) {
        continue
      }

      issues.push({
        type: 'missing-link-target',
        file: relPath,
        link,
      })
    }
  }

  return issues
}

function walkMarkdownFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  const files = []

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...walkMarkdownFiles(fullPath))
      continue
    }

    if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(fullPath)
    }
  }

  return files
}

function collectPatternIssues() {
  const issues = []
  const files = walkMarkdownFiles(docsRoot)

  for (const absPath of files) {
    const relPath = path.relative(projectRoot, absPath)
    const lines = readText(absPath).split('\n')

    lines.forEach((line, index) => {
      for (const rule of bannedPatterns) {
        if (!rule.regex.test(line)) {
          continue
        }

        issues.push({
          type: 'banned-pattern',
          file: relPath,
          line: index + 1,
          content: line.trim(),
          hint: rule.hint,
        })
      }
    })
  }

  return issues
}

function collectQuickStartIssues() {
  const required = [
    '22.18',
    'create-antdv-next-admin',
    'npm create antdv-next-admin@0.2.0\n',
    '{#npm-create}',
    'npm create antdv-next-admin@latest my-admin -- --template starter',
    'npm create antdv-next-admin@latest -- --help',
    'cd my-admin\nnpm ci\nnpm run dev',
    '{#from-source}',
    'npm run create -- ../my-admin --template starter',
    '--no-mock',
    'orders-openapi.json',
    'npm run dev:starter',
    'npm run build:starter',
    'npm run build:demo',
    'VITE_USE_MOCK=false',
    'DEV_API_PROXY_TARGET',
    'npm run generate:page',
    'npm run doctor',
    '--path /orders --name order --dry-run',
    './backend-adapter',
    './ai-workflows',
  ]
  const intro = ['22.18', 'npm create antdv-next-admin@latest']
  const workflows = {
    'index.md': [...intro, 'guide/backend-adapter', 'guide/ai-workflows'],
    'guide/introduction.md': intro,
    'guide/getting-started.md': required,
    'changelog.md': ['create-antdv-next-admin@0.2.0', './guide/getting-started#npm-create'],
    'guide/backend-adapter.md': [
      './getting-started#npm-create',
      'VITE_BACKEND_ADAPTER=custom',
      'npm run doctor -- --sample docs/examples/custom-responses.json',
      'npm run doctor -- --probe',
      'continew-notices.json',
    ],
    'guide/ai-workflows.md': [
      './getting-started#npm-create',
      '--openapi src/views/examples/generator/orders-openapi.json',
      '--print-config',
      'npm run generate:page -- order.json --write',
      'system.order.view',
    ],
    'guide/testing.md': ['npm run test:unit:run', 'npm run test:build', 'npm run test:e2e'],
  }
  const issues = []
  for (const locale of ['', 'en/', 'ja/', 'ko/']) {
    for (const [page, items] of Object.entries(workflows)) {
      const file = `docs/${locale}${page}`
      const text = readText(path.join(projectRoot, file)).replaceAll('\r\n', '\n')
      for (const item of items) {
        if (!text.includes(item)) issues.push({ type: 'missing-setup', file, item })
      }
    }
  }
  return issues
}

function printIssues(issues) {
  for (const issue of issues) {
    if (issue.type === 'missing-setup') {
      console.error(`- [setup] ${issue.file} is missing ${issue.item}`)
      continue
    }
    if (issue.type === 'missing-link-target') {
      console.error(`- [link] ${issue.file} -> ${issue.link}`)
      continue
    }

    if (issue.type === 'banned-pattern') {
      console.error(`- [path] ${issue.file}:${issue.line}`)
      console.error(`  ${issue.content}`)
      console.error(`  Hint: ${issue.hint}`)
    }
  }
}

const allIssues = [
  ...collectNavLinkIssues(),
  ...collectPatternIssues(),
  ...collectQuickStartIssues(),
]

if (allIssues.length > 0) {
  console.error(`Found ${allIssues.length} documentation consistency issue(s):`)
  printIssues(allIssues)
  process.exit(1)
}

console.log('Documentation consistency check passed.')
