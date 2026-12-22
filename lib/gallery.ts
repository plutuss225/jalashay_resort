import fs from "node:fs";
import path from "node:path";
import { galleryItems as fallbackGalleryItems, type GalleryItem } from "@/data/experiences";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const VIDEO_EXTENSIONS = new Set([".mp4", ".webm", ".mov"]);

function formatCaption(fileName: string, isVideo: boolean): string {
  const base = path.parse(fileName).name
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!base || /^gallery\s*\d+$/i.test(base) || /^img\s*\d+$/i.test(base) || /^\d+$/.test(base)) {
    return isVideo ? "Resort Video Moment" : "Jalashay Resort Moment";
  }

  return base.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function getSpanForIndex(index: number): GalleryItem["span"] {
  if (index === 0) return "large";
  if (index % 5 === 3) return "wide";
  return "normal";
}

export function getGalleryMedia(): GalleryItem[] {
  const galleryDir = path.join(process.cwd(), "public", "images", "gallery");

  if (!fs.existsSync(galleryDir)) {
    return fallbackGalleryItems;
  }

  const entries = fs
    .readdirSync(galleryDir, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => {
      const ext = path.extname(name).toLowerCase();
      return IMAGE_EXTENSIONS.has(ext) || VIDEO_EXTENSIONS.has(ext);
    });

  // Prefer web-compatible .mp4/.webm over .mov when both exist for the same stem
  const mp4Stems = new Set(
    entries
      .filter((name) => path.extname(name).toLowerCase() === ".mp4")
      .map((name) => path.parse(name).name.toLowerCase())
  );

  const dedupedEntries = entries
    .filter((name) => {
      const parsed = path.parse(name);
      if (parsed.ext.toLowerCase() === ".mov" && mp4Stems.has(parsed.name.toLowerCase())) {
        return false;
      }
      return true;
    })
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));

  if (dedupedEntries.length === 0) {
    return fallbackGalleryItems;
  }

  return dedupedEntries.map((fileName, idx) => {
    const ext = path.extname(fileName).toLowerCase();
    const isVideo = VIDEO_EXTENSIONS.has(ext);
    const caption = formatCaption(fileName, isVideo);

    return {
      id: `gallery-${idx}-${fileName}`,
      src: `/images/gallery/${encodeURIComponent(fileName)}`,
      alt: `${caption} at Jalashay Resort, Panshet`,
      caption,
      category: isVideo ? "Video" : "Gallery",
      span: getSpanForIndex(idx),
      type: isVideo ? "video" : "image",
    };
  });
}
