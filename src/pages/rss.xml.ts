import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { sitedata } from "../consts";

export async function GET() {
  const posts = await getCollection("blog");

  return rss({
    title: `${sitedata.author.first}'s Blog`,
    description: sitedata.description,
    customData: [
      "<language>en</language>",
      `<copyright>${sitedata.author.full}</copyright>`,
    ].join(""),
    site: sitedata.url,
    xmlns: { dc: "http://purl.org/dc/elements/1.1/" },
    items: posts.map((post) => ({
      link: `/blog/${post.id}/`,
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedAt,
      author: sitedata.author.full,
      content:
        `<img src="${new URL(post.data.banner.src, sitedata.url)}" alt="${
          post.data.title
        }" />` + post.rendered?.html,
    })),

    stylesheet: "/rss.xsl",
  });
}
