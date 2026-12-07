import Link from "next/link";
import type { MDXRemoteProps } from "next-mdx-remote/rsc";

// Component overrides for rendering post bodies via MDXRemote. The site has
// no Tailwind typography plugin, so every element is styled explicitly here
// rather than through a `prose` class — this is the "minimal scoped prose
// style" for blog content.

const LINK = "text-[#3d4cf5] font-semibold hover:underline";

function ProseLink({ href, children, ...rest }: React.ComponentProps<"a">) {
  if (href?.startsWith("/")) {
    return (
      <Link href={href} className={LINK} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK} {...rest}>
      {children}
    </a>
  );
}

export const blogMdxComponents: MDXRemoteProps["components"] = {
  h2: (props) => (
    <h2 className="text-2xl md:text-3xl font-bold text-[#171a26] mt-12 mb-4 first:mt-0" {...props} />
  ),
  h3: (props) => <h3 className="text-xl md:text-2xl font-bold text-[#171a26] mt-9 mb-3" {...props} />,
  h4: (props) => <h4 className="text-lg font-bold text-[#171a26] mt-7 mb-2" {...props} />,
  p: (props) => <p className="text-[#565c6b] text-lg leading-relaxed mb-5" {...props} />,
  ul: (props) => (
    <ul className="list-disc pl-6 space-y-2 mb-6 text-[#565c6b] text-lg leading-relaxed" {...props} />
  ),
  ol: (props) => (
    <ol className="list-decimal pl-6 space-y-2 mb-6 text-[#565c6b] text-lg leading-relaxed" {...props} />
  ),
  li: (props) => <li className="pl-1" {...props} />,
  strong: (props) => <strong className="text-[#171a26] font-semibold" {...props} />,
  a: ProseLink,
  blockquote: (props) => (
    <blockquote
      className="border-l-2 border-[#3d4cf5] pl-5 my-6 text-[#565c6b] text-lg italic leading-relaxed"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-[#e6e8f2]" />,
  table: (props) => (
    <div className="overflow-x-auto my-6 rounded-xl border border-[#e6e8f2]">
      <table className="w-full text-sm" {...props} />
    </div>
  ),
  thead: (props) => <thead className="bg-[#f6f7fc]" {...props} />,
  th: (props) => (
    <th
      className="text-left font-semibold text-[#171a26] px-4 py-3 border-b border-[#e6e8f2] whitespace-nowrap"
      {...props}
    />
  ),
  td: (props) => (
    <td className="text-[#565c6b] px-4 py-3 border-b border-[#e6e8f2] align-top" {...props} />
  ),
};
