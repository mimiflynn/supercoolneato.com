import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { render } from "astro:content";
import { SITE, articleUrl, excerpt, getArticles } from "../lib/site";

export async function GET(context: APIContext) {
  const articles = await getArticles();
  // Render each article through Astro so its images come out as real,
  // optimized <img> tags with absolute URLs.
  const container = await AstroContainer.create();
  const site = context.site!;
  const absolute = (html: string) =>
    html.replace(/(src|srcset|href)="(\/[^"]*)"/g, (_, attr: string, value: string) =>
      `${attr}="${value.split(", ").map((part) => new URL(part, site).href.replace("%20", " ")).join(", ")}"`
    );
  const items = await Promise.all(
    articles.map(async (article) => {
      const { Content } = await render(article);
      const content = absolute(await container.renderToString(Content));
      return {
        title: article.data.title,
        description: excerpt(article, 140),
        pubDate: article.data.date,
        link: articleUrl(article),
        content,
      };
    })
  );
  return rss({
    title: "SuperCoolNeato RSS Feed",
    description: SITE.description,
    site,
    trailingSlash: true,
    items,
  });
}
