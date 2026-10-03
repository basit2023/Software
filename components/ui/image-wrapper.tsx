import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

export type ImageWrapperProps = ImageProps & {
  wrapperClassName?: string;
  imageClassName?: string;
  aspectRatio?: "square" | "video" | "portrait" | "wide";
};

const ratios = {
  square: "aspect-square",
  video: "aspect-video",
  portrait: "aspect-[4/5]",
  wide: "aspect-[21/9]",
};

export function ImageWrapper({
  alt,
  wrapperClassName,
  imageClassName,
  aspectRatio = "video",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  ...props
}: ImageWrapperProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-card bg-ink-100",
        ratios[aspectRatio],
        wrapperClassName,
      )}
    >
      <Image
        alt={alt}
        className={cn("object-cover", imageClassName)}
        fill
        sizes={sizes}
        {...props}
      />
    </div>
  );
}
