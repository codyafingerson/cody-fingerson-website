import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://codyfingerson.com";

    const routes = ["/", "/interpreter"];

    return routes.map((route) => ({
        url: `${baseUrl}${route}`,
    }));
}
