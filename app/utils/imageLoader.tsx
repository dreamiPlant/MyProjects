
import fs from "node:fs";
import path from "node:path";

export type ImageData = {
  src: string;
  alt: string;
};

export function getImages(
  folder: string,
  altTexts: Record<string, string> = {}
): ImageData[] {
  const directory = path.join(process.cwd(), "public", folder);

  return fs
    .readdirSync(directory)
    .filter(file => /\.(jpg|jpeg|png|webp|avif)$/i.test(file))
    .sort()
    .map(file => ({
      src: `/${folder}/${file}`,
      alt: altTexts[file] ?? "",
    }));
}