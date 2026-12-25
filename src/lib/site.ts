import { getCollection, type CollectionEntry } from "astro:content";

export const SITE = {
  title: "SuperCoolNeato",
  description: "a few of my favorite things",
  owner: "Mimi Flynn",
  twitter: "@mimiflynn",
};

export const ARTICLES_PER_PAGE = 3;

export const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export type Article = CollectionEntry<"articles">;

/** All articles, newest first. */
export async function getArticles(): Promise<Article[]> {
  const articles = await getCollection("articles");
  return articles.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const articleUrl = (article: Article) => `/articles/${article.id}/`;

/** "10. October 2021" */
export function formatDate(date: Date): string {
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${day}. ${MONTH_NAMES[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

const ENTITIES: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
};

/**
 * Plain-text excerpt of an article, cut at a word boundary with "…",
 * like the excerpts Gatsby generated.
 */
export function excerpt(article: Article, length: number): string {
  const html = article.rendered?.html ?? "";
  const text = html
    .replace(/<(iframe|script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, code: string) => {
      if (code[0] === "#") {
        const n = code[1] === "x" || code[1] === "X" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
        return String.fromCodePoint(n);
      }
      return ENTITIES[code.toLowerCase()] ?? m;
    })
    .replace(/\s+/g, " ")
    .trim();
  return prune(text, length);
}

/**
 * Cut text to at most `length` characters at a word boundary and add "…".
 * Same rule as underscore.string's prune, which Gatsby used for excerpts.
 */
function prune(str: string, length: number, pruneStr = "…"): string {
  if (str.length <= length) return str;
  const tmpl = (c: string) => (c.toUpperCase() !== c.toLowerCase() ? "A" : " ");
  let template = str.slice(0, length + 1).replace(/.(?=\W*\w*$)/g, tmpl);
  if (/\w\w/.test(template.slice(-2))) template = template.replace(/\s*\S+$/, "");
  else template = template.slice(0, -1).replace(/\s+$/, "");
  return (template + pruneStr).length > str.length ? str : str.slice(0, template.length) + pruneStr;
}
