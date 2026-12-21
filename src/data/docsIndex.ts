import type { DocPage, DocTocItem, NavGroup } from '../types/docs';
import { DOCS_PART_1 } from './docsPart1';
import { DOCS_PART_2 } from './docsPart2';

export const NAV_GROUPS: NavGroup[] = [...DOCS_PART_1, ...DOCS_PART_2];

export const ALL_PAGES: DocPage[] = NAV_GROUPS.flatMap((group) => group.pages);

export function getPageById(id: string): DocPage {
  return ALL_PAGES.find((page) => page.id === id) ?? ALL_PAGES[0];
}

export function getAdjacentPages(id: string): { prev: DocPage | null; next: DocPage | null } {
  const index = ALL_PAGES.findIndex((page) => page.id === id);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? ALL_PAGES[index - 1] : null,
    next: index < ALL_PAGES.length - 1 ? ALL_PAGES[index + 1] : null,
  };
}

export function getPageToc(page: DocPage): DocTocItem[] {
  return page.blocks
    .filter((block): block is Extract<typeof block, { type: 'heading' }> => block.type === 'heading')
    .map((heading) => ({
      id: heading.id,
      title: heading.text,
      level: heading.level,
    }));
}

export function extractPageSearchText(page: DocPage): string {
  const parts: string[] = [page.title, page.shortTitle, page.description, page.groupTitle];
  for (const block of page.blocks) {
    if (block.type === 'paragraph' || block.type === 'heading') {
      parts.push(block.text);
    } else if (block.type === 'analogy' || block.type === 'callout') {
      parts.push(block.title, block.text);
    } else if (block.type === 'list') {
      for (const item of block.items) {
        parts.push(item.lead ?? '', item.text);
      }
    } else if (block.type === 'table') {
      parts.push(...block.data.headers, ...block.data.rows.flat());
    } else if (block.type === 'comparison') {
      for (const p of block.pairs) {
        parts.push(p.literary, p.spoken, p.note);
      }
    } else if (block.type === 'steps') {
      for (const s of block.items) {
        parts.push(s.title, s.description, s.example ?? '');
      }
    } else if (block.type === 'formula-grid') {
      for (const f of block.items) {
        parts.push(f.result, f.meaning, ...f.parts);
      }
    }
  }
  return parts.join(' ').toLowerCase();
}
