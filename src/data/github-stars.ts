import { mkdir, readFile, writeFile, rename } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { resolve } from 'node:path';

// Fallback counts from 2026-11-30 unless noted otherwise.
const snapshot: Record<string, number> = {
  'octos-org/octos': 770,
  'OctoSense-org/OctoSense': 4, // Verified 2026-12-02 UTC.
  'hagency-org/hagency': 5,
  'dora-rs/dora': 4116,
  'palpo-im/palpo': 147,
  'makepad/makepad': 7628,
  'OminiX-ai/OminiX-MLX': 65,
  'project-robius/robrix': 531,
  'mofa-org/mofa': 304,
  'project-robius/robius': 44,
  'dimforge/rapier': 6155,
  'moly-ai/moly-ai': 427,
  'moxin-org/Moxin-LLM': 527,
};
const requests = new Map<string, Promise<number | undefined>>();
const cache = resolve('node_modules/.cache/upstream-stars');

async function fetchStars(repo: string) {
  const file = resolve(cache, repo.replace('/', '--') + '.json');
  try {
    const token = process.env.GITHUB_TOKEN || import.meta.env.GITHUB_TOKEN;
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) throw new Error(String(response.status));
    const { stargazers_count: stars } = await response.json();
    if (!Number.isSafeInteger(stars) || stars < 0) throw new Error('Invalid star count');
    try {
      await mkdir(cache, { recursive: true });
      const temp = file + '.' + randomUUID();
      await writeFile(temp, String(stars));
      await rename(temp, file);
    } catch {
      /* Read-only builds can still use the fresh count. */
    }
    return stars as number;
  } catch {
    try {
      const saved = JSON.parse(await readFile(file, 'utf8'));
      if (Number.isSafeInteger(saved) && saved >= 0) return saved as number;
    } catch {
      /* No previous online build in this checkout. */
    }
    return snapshot[repo];
  }
}

export function getStars(repo: string) {
  const request = requests.get(repo) ?? fetchStars(repo);
  requests.set(repo, request);
  return request;
}
