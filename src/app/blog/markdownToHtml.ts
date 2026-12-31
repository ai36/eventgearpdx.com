import { getImageProps } from "next/image";
import { remark } from "remark";
import html from "remark-html";
import type { PostImage } from "@/types";

const escapeAttr = (value: unknown) =>
  String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/** Serves the cover inside the article through next/image, like in the list. */
const optimizeCover = (content: string, cover: PostImage) =>
  content.replace(/<img src="([^"]*)"/g, (tag, src) => {
    if (src !== cover.src) return tag;

    const { props } = getImageProps({
      src: cover.src,
      alt: "",
      width: cover.width ?? 1600,
      height: cover.height ?? 900,
      sizes: "(max-width: 639px) 100vw, 576px",
    });
    return `<img fetchpriority="high" width="${props.width}" height="${props.height}" sizes="${escapeAttr(props.sizes)}" srcset="${escapeAttr(props.srcSet)}" src="${escapeAttr(props.src)}"`;
  });

export const markdownToHtml = async (
  markdown: string,
  cover?: PostImage | null,
) => {
  const result = await remark().use(html).process(markdown);
  const content = result.toString();
  return cover ? optimizeCover(content, cover) : content;
};
