# Personal Website
## Writing a blog post

Create `src/app/blog/(posts)/my-first-post/page.mdx`. The folder name becomes
the URL slug, so this page is available at `/blog/my-first-post`. The shared
layout provides article styling and a link back to the blog.

```mdx
export const metadata = {
    title: "My first post",
    description: "Notes on building my first interpreter.",
}

# {metadata.title}

Write Markdown here. You can also import React components and use JSX.
```

Add the following entry at the top of the `posts` array in
`src/app/blog/posts.ts` to include it on `/blog` and in the sitemap.

```ts
{
    slug: "my-first-post",
    title: "My first post",
    date: "2026-12-19",
    description: "Notes on building my first interpreter.",
},
```

Run `bun run dev` to preview both pages. Every `page.mdx` is public
when deployed, even if omitted from the list. Keep drafts outside
`src/app` until ready to publish.
