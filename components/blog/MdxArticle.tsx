import { MDXRemote } from "next-mdx-remote/rsc";
import type { ComponentProps } from "react";

// 글 본문(MDX) — 사이트 결에 맞춘 프로즈 스타일.
const components = {
  h2: (p: ComponentProps<"h2">) => <h2 className="mt-12 mb-4 text-xl font-light tracking-wide text-[var(--silver)]" {...p} />,
  h3: (p: ComponentProps<"h3">) => <h3 className="mt-8 mb-3 text-lg font-light text-[var(--silver)]" {...p} />,
  p: (p: ComponentProps<"p">) => <p className="my-5 text-[15px] font-light leading-loose text-[var(--silver-dim)]" {...p} />,
  a: (p: ComponentProps<"a">) => <a className="text-[var(--amber-soft)] underline underline-offset-2 transition-colors hover:text-[var(--amber)]" {...p} />,
  ul: (p: ComponentProps<"ul">) => <ul className="my-5 list-disc space-y-2 pl-6 text-[15px] font-light leading-loose text-[var(--silver-dim)] marker:text-[var(--silver-faint)]" {...p} />,
  ol: (p: ComponentProps<"ol">) => <ol className="my-5 list-decimal space-y-2 pl-6 text-[15px] font-light leading-loose text-[var(--silver-dim)] marker:text-[var(--silver-faint)]" {...p} />,
  li: (p: ComponentProps<"li">) => <li className="pl-1" {...p} />,
  blockquote: (p: ComponentProps<"blockquote">) => (
    <blockquote className="my-7 border-l-2 border-[rgba(240,189,131,0.45)] pl-5 text-[15px] font-light italic leading-loose text-[var(--silver)]" {...p} />
  ),
  strong: (p: ComponentProps<"strong">) => <strong className="font-medium text-[var(--silver)]" {...p} />,
  em: (p: ComponentProps<"em">) => <em className="italic" {...p} />,
  hr: () => <hr className="my-10 border-[rgba(217,214,236,0.12)]" />,
};

export default function MdxArticle({ source }: { source: string }) {
  return <MDXRemote source={source} components={components} />;
}
