import Link from "next/link";
import { posts } from "./posts";

export const metadata = { title: "Blog" };

export default function BlogPage() {
    return (
        <div className="mx-auto max-w-2xl font-sans">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                Blog<span className="text-blue-600 dark:text-blue-400">.</span>
            </h1>
            {posts.length === 0 && (
                <p className="mt-6 text-foreground/70">No posts yet.</p>
            )}
            <ul className="mt-6 divide-y divide-foreground/10">
                {posts.map((post) => (
                    <li key={post.slug} className="py-6">
                        <time
                            className="font-mono text-sm text-foreground/65"
                            dateTime={post.date}
                        >
                            {post.date}
                        </time>
                        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                            <Link
                                className="hover:underline"
                                href={`/blog/${post.slug}`}
                            >
                                {post.title}
                            </Link>
                        </h2>
                        <p className="mt-2 leading-relaxed text-foreground/75">
                            {post.description}
                        </p>
                    </li>
                ))}
            </ul>
        </div>
    );
}
