// Reskin legal pages: prepares the HTML rendered from .policy-sync/*.md (never edit those files).
// - drops the document's own leading <h1> (the page already has one; terms files start with "# Terms of Service")
// - gives every <h2> an id and returns the list for the "On this page" table of contents
// - wraps tables so they scroll sideways on phones instead of widening the page
export type LegalTocItem = { id: string; text: string };

const slug = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export function prepareLegalHtml(html: string): { html: string; toc: LegalTocItem[] } {
  const toc: LegalTocItem[] = [];
  const used = new Set<string>();
  let out = html.replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/, '');
  out = out.replace(/<h2>([\s\S]*?)<\/h2>/g, (_match, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, '').trim();
    let id = `s-${slug(text) || toc.length + 1}`;
    while (used.has(id)) id += '-x';
    used.add(id);
    toc.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  out = out.replace(/<table>/g, '<div class="table-wrap" tabindex="0"><table>').replace(/<\/table>/g, '</table></div>');
  return { html: out, toc };
}
