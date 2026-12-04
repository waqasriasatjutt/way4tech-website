import { getLiveGuides, type Guide } from '~/lib/guides';

/*
 * Which user guide covers each store module, worked out from the `modules`
 * list in every live guide's frontmatter. The product pages and the
 * /odoo-guides/user-guides/ directory both read this, so a new guide shows up
 * on its module's page and in the directory with no hand-kept list.
 *
 * A module can be named by several guides (a hub lists every module of its
 * suite, a chapter lists the one it is about). The best page for a module is
 * the guide that names it first, then the one listing the fewest modules: that
 * is the page actually written about it. The PDF and demo come from that
 * page, or from its series hub when the page itself has none.
 */
export interface ModuleGuide {
  guide: { slug: string; title: string };
  hub: { slug: string; title: string };
  pdf?: { url: string; pages: number };
  demo?: { url: string; label: string };
}

let cache: Promise<Map<string, ModuleGuide>> | undefined;

export function moduleGuides(): Promise<Map<string, ModuleGuide>> {
  cache ??= build();
  return cache;
}

async function build(): Promise<Map<string, ModuleGuide>> {
  const live = await getLiveGuides();
  const bySlug = new Map<string, Guide>(live.map(g => [g.slug, g]));
  const best = new Map<string, { score: number; info: ModuleGuide }>();

  for (const g of live) {
    const mods = g.data.modules;
    const hub = (g.data.series && bySlug.get(g.data.series)) || g;
    const pdf = g.data.pdf ?? hub.data.pdf;
    const demo = g.data.demo ?? hub.data.demo;
    mods.forEach((m, i) => {
      const score = (i === 0 ? 1000 : 0) + (pdf ? 100 : 0) - mods.length;
      const prev = best.get(m.technical);
      if (prev && prev.score >= score) return;
      best.set(m.technical, {
        score,
        info: {
          guide: { slug: g.slug, title: g.data.title },
          hub: { slug: hub.slug, title: hub.data.title },
          pdf,
          demo,
        },
      });
    });
  }
  return new Map([...best].map(([k, v]) => [k, v.info]));
}
