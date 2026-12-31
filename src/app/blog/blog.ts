import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import type { BlogPost, PostImage } from "@/types";
import { BLOG_POSTS_PER_PAGE } from "@/constants";
import { getJpegSize } from "@/lib/getJpegSize";

const POSTS_DIR = path.join(process.cwd(), "public", "blog");
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "";

// The size in front matter is always 1600x900 and often wrong, so the real one
// is read from the file. A wrong ratio makes the page jump when the image loads.
async function getCoverSize(src: string) {
  if (!src.startsWith("/blog/")) return null;
  try {
    return getJpegSize(
      await fs.readFile(path.join(process.cwd(), "public", src)),
    );
  } catch {
    return null;
  }
}

export async function getAllSlugs(): Promise<string[]> {
  const files = await fs.readdir(POSTS_DIR);
  return files
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export async function getPostBySlug(slug: string) {
  const fullPath = path.join(POSTS_DIR, `${slug}.md`);
  const raw = await fs.readFile(fullPath, "utf8");

  const { data, content } = matter(raw);

  return {
    slug,
    date: (data.date as string) ?? null,
    author: (data.author as string) ?? null,
    author_avatar: (data.author_avatar as string) ?? null,
    categories: (data.categories as string[]) ?? [],
    images: {
      cover: data.images?.cover
        ? {
            src: data.images.cover.src,
            alt: data.images.cover.alt ?? null,
            ...(await getCoverSize(data.images.cover.src)),
          }
        : null,
      gallery: Array.isArray(data.images?.gallery)
        ? data.images.gallery.map((img: PostImage) => ({
            src: img.src,
            alt: img.alt ?? null,
          }))
        : [],
    },
    ogImage: (data.ogImage as string) ?? null,
    canonical: `${BASE_URL}/${data.canonical ?? ""}`,
    draft: Boolean(data.draft ?? false),
    content,
  } as BlogPost;
}

export async function getAllPostsMeta() {
  const slugs = await getAllSlugs();
  const posts = await Promise.all(slugs.map(getPostBySlug));
  return posts.sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

export function getPaginatedPosts(allPosts: BlogPost[], page: number) {
  const totalPages = Math.ceil(allPosts.length / BLOG_POSTS_PER_PAGE);
  const posts = allPosts.slice(
    (page - 1) * BLOG_POSTS_PER_PAGE,
    page * BLOG_POSTS_PER_PAGE,
  );
  return { posts, totalPages };
}
