import type { APIRoute } from "astro";
import bookmarks from "../../../content/bookmarks.json" with { type: "json" };

export function getStaticPaths() {
  return bookmarks.map(({ id }) => ({
    params: {
      slug: id,
    },
  }));
}

export const GET: APIRoute = ({ params }) => {
  const { slug } = params;

  const bookmark = bookmarks.find(({ id }) => id === slug);

  if (!bookmark) return new Response("Not Found", { status: 404 });

  return new Response(bookmark.title, {
    status: 302,
    headers: { Location: bookmark.url },
  });
};
