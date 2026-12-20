import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export default function PostLayout({ children }: { children: ReactNode }) {
    return (
        <div className="mx-auto max-w-2xl font-sans">
            <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-foreground"
            >
                <ArrowLeft size={16} aria-hidden="true" />
                All posts
            </Link>
            <article className="mt-6 space-y-5 leading-7 wrap-break-word [&_h1]:text-4xl [&_h1]:tracking-tight [&_h2]:text-2xl [&_h3]:text-xl [&_:is(h1,h2,h3,h4,h5,h6)]:font-semibold [&_:is(h2,h3)]:mt-10 [&_a]:text-blue-600 dark:[&_a]:text-blue-400 [&_a]:underline [&_a]:underline-offset-4 [&_ul]:list-disc [&_ol]:list-decimal [&_:is(ul,ol)]:pl-6 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-foreground/5 [&_pre]:p-4 [&_code]:text-sm [&_blockquote]:border-l-2 [&_blockquote]:pl-4">
                {children}
            </article>
        </div>
    );
}
