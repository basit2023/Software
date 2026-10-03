import { Heading, ImageWrapper } from "@/components/ui";
import type { ArticleContentBlock } from "@/types/article";

type ArticleContentProps = Readonly<{
  blocks: readonly ArticleContentBlock[];
}>;

export function ArticleContent({ blocks }: ArticleContentProps) {
  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading":
            return (
              <Heading
                className={block.level === 2 ? "scroll-mt-28 pt-8" : "scroll-mt-28 pt-4"}
                id={block.id}
                key={`${block.id}-${index}`}
                level={block.level}
                size={block.level === 2 ? "md" : "sm"}
              >
                {block.text}
              </Heading>
            );
          case "paragraph":
            return <p className="text-base leading-8 text-ink-700 sm:text-lg" key={`paragraph-${index}`}>{block.text}</p>;
          case "list": {
            const List = block.ordered ? "ol" : "ul";
            return (
              <List className={`space-y-3 pl-6 leading-7 text-ink-700 ${block.ordered ? "list-decimal" : "list-disc"}`} key={`list-${index}`}>
                {block.items.map((item) => <li key={item}>{item}</li>)}
              </List>
            );
          }
          case "image":
            return (
              <figure className="py-4" key={`${block.image.src}-${index}`}>
                <ImageWrapper
                  alt={block.image.alt}
                  aspectRatio="video"
                  src={block.image.src}
                />
                {block.image.caption ? (
                  <figcaption className="mt-3 text-center text-sm text-ink-500">
                    {block.image.caption}
                  </figcaption>
                ) : null}
              </figure>
            );
          case "callout":
            return (
              <aside className="rounded-card border border-brand-200 bg-brand-50 p-6" key={`callout-${index}`}>
                <Heading level={3} size="sm">{block.title}</Heading>
                <p className="mt-3 leading-7 text-ink-700">{block.text}</p>
              </aside>
            );
        }
      })}
    </div>
  );
}
