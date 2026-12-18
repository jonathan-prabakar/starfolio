import type { ImgHTMLAttributes } from "react";
import imageManifest from "@/data/optimized-images.json";

type ImageAsset = { src: string; srcSet: string; width: number; height: number };
const images: Record<string, ImageAsset> = imageManifest;

type Props = ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string };

export default function ResponsiveImage({
  src,
  alt,
  srcSet,
  width,
  height,
  loading = "lazy",
  decoding = "async",
  ...props
}: Props) {
  const optimized = images[src];
  return (
    <img
      {...props}
      src={optimized?.src ?? src}
      srcSet={srcSet ?? optimized?.srcSet}
      width={width ?? optimized?.width}
      height={height ?? optimized?.height}
      loading={loading}
      decoding={decoding}
      alt={alt}
    />
  );
}
