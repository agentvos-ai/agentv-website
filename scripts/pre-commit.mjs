import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

function run(command, args, { cwd = process.cwd(), capture = false } = {}) {
  const result = spawnSync(command, args, {
    cwd,
    encoding: 'utf8',
    stdio: capture ? ['ignore', 'pipe', 'inherit'] : 'inherit',
    windowsHide: true,
  });
  const name = path.basename(command, '.exe');
  if (result.error?.code === 'ENOENT') {
    throw new Error(name + ' is required. See CONTRIBUTING.md for setup.');
  }
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(name + ' failed (' + (result.signal ?? result.status) + ').');
  return result.stdout;
}

function executable(root, name, relativePath) {
  const windows = process.platform === 'win32';
  const local = path.join(root, '.security-tools', relativePath + (windows ? '.exe' : ''));
  return fs.existsSync(local) ? local : name + (windows ? '.exe' : '');
}

function installHook(root) {
  const directory = run('git', ['rev-parse', '--path-format=absolute', '--git-path', 'hooks'], {
    cwd: root,
    capture: true,
  }).trim();
  const hook = path.join(directory, 'pre-commit');
  const contents = '#!/bin/sh\nexec node scripts/pre-commit.mjs\n';
  fs.mkdirSync(directory, { recursive: true });
  try {
    fs.writeFileSync(hook, contents, { flag: 'wx', mode: 0o755 });
  } catch (error) {
    if (error.code !== 'EEXIST' || fs.readFileSync(hook, 'utf8') !== contents) {
      if (error.code === 'EEXIST') throw new Error('An existing pre-commit hook is already installed at ' + hook);
      throw error;
    }
  }
  console.log('Security and CodeQL pre-commit hook installed.');
}

function isCodeqlSource(file) {
  return /\.(?:[cm]?[jt]s|[jt]sx|html?)$/i.test(file)
    || /^\.github\/workflows\/[^/]+\.ya?ml$/i.test(file);
}

function checkCommit(root) {
  const staged = run('git', ['diff', '--cached', '--name-status', '--no-renames', '-z'], {
    cwd: root,
    capture: true,
  }).split('\0');
  if (staged.length === 1) return;
  let hasCodeChange = false;
  for (let index = 0; index < staged.length - 1; index += 2) {
    const [status, file] = staged.slice(index, index + 2);
    if (status !== 'D' && path.posix.basename(file).toLowerCase() === '.env') {
      throw new Error('A .env file is staged. Remove it from the Git index and keep it local.');
    }
    hasCodeChange ||= isCodeqlSource(file);
  }

  const gitleaks = executable(root, 'gitleaks', 'gitleaks');
  run(gitleaks, ['git', '--staged', '--redact=100', '--no-banner', '--config', '.gitleaks.toml'], {
    cwd: root,
  });

  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'agentv-pre-commit-'));
  try {
    const snapshot = path.join(directory, 'source');
    fs.mkdirSync(snapshot);
    const prefix = snapshot.split(path.sep).join('/') + '/';
    run('git', ['checkout-index', '--all', '--ignore-skip-worktree-bits', '--prefix=' + prefix], { cwd: root });

    const dependencies = path.join(root, 'node_modules');
    if (!fs.existsSync(dependencies)) throw new Error('Run npm ci before committing.');
    const dependencyLink = path.join(snapshot, 'node_modules');
    fs.symlinkSync(dependencies, dependencyLink, process.platform === 'win32' ? 'junction' : 'dir');
    run(process.execPath, ['--test', 'scripts/security-test.mjs'], { cwd: snapshot });
    fs.rmSync(dependencyLink);

    if (!hasCodeChange) {
      console.log('Pre-commit: skipping CodeQL because no code files changed.');
      return;
    }

    const codeql = executable(root, 'codeql', path.join('codeql', 'codeql'));
    const database = path.join(directory, 'database');
    const report = path.join(directory, 'results.sarif');
    run(codeql, ['database', 'create', database, '--language=javascript-typescript',
      '--build-mode=none', '--source-root=' + snapshot], { cwd: directory });
    run(codeql, ['database', 'analyze', database, 'codeql/javascript-queries',
      '--format=sarif-latest', '--output=' + report], { cwd: directory });

    const sarif = JSON.parse(fs.readFileSync(report, 'utf8'));
    if (!Array.isArray(sarif.runs) || sarif.runs.length === 0) {
      throw new Error('CodeQL did not produce an analysis run.');
    }
    const findings = sarif.runs.flatMap((analysis) => analysis.results ?? []);
    for (const finding of findings) {
      const location = finding.locations?.[0]?.physicalLocation;
      console.error((location?.artifactLocation?.uri ?? 'Unknown file') +
        ':' + (location?.region?.startLine ?? '?') + ' ' + finding.ruleId);
    }
    if (findings.length > 0) throw new Error('Resolve the CodeQL findings before committing.');
  } finally {
    fs.rmSync(directory, { recursive: true, force: true, maxRetries: 3 });
  }
}

try {
  const root = run('git', ['rev-parse', '--show-toplevel'], { capture: true }).trim();
  if (process.argv[2] === '--install') installHook(root);
  else checkCommit(root);
} catch (error) {
  console.error('Pre-commit: ' + error.message);
  process.exitCode = 1;
}
