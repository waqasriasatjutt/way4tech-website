/*
 * First and last commit dates of a repo file, read at build time.
 *
 * For pages whose content lives in a data file and which carry no date of
 * their own. The deploy clones with full history (see astro.config.mjs); on a
 * shallow clone or with no git both come back undefined and the caller simply
 * leaves the date out rather than stating a wrong one.
 */
import { execFileSync } from 'node:child_process';

const cache = new Map<string, { created?: string; modified?: string }>();

export function gitDates(path: string): { created?: string; modified?: string } {
  const hit = cache.get(path);
  if (hit) return hit;
  let out: { created?: string; modified?: string } = {};
  try {
    const log = execFileSync('git', ['log', '--format=%cI', '--', path], { encoding: 'utf8' })
      .split('\n').map(s => s.trim()).filter(Boolean);
    if (log.length) out = { created: log[log.length - 1], modified: log[0] };
  } catch { /* no git: no dates */ }
  cache.set(path, out);
  return out;
}
