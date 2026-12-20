import type { MetadataRoute } from "next";
import { posts } from "./blog/posts";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://codyfingerson.com";

    const routes = ["/", "/interpreter"];
    if (posts.length)
        routes.push("/blog", ...posts.map(({ slug }) => `/blog/${slug}`));

    return routes.map((route) => ({
        url: `${baseUrl}${route}`,
    }));
}
