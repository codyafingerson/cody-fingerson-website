import Image, { type StaticImageData } from "next/image";

type BlogImageProps = {
    src: StaticImageData;
    alt: string;
    caption: string;
};

export default function BlogImage({ src, alt, caption }: BlogImageProps) {
    return (
        <figure className="my-8">
            <a
                href={src.src}
                target="_blank"
                rel="noopener noreferrer"
                className="block cursor-zoom-in rounded-xl"
            >
                <Image
                    src={src}
                    unoptimized={src.src.endsWith(".gif")}
                    alt={alt}
                    sizes="(max-width: 720px) calc(100vw - 48px), 672px"
                    className="w-full rounded-xl border border-foreground/10"
                />
                <span className="sr-only">Open full size in a new tab</span>
            </a>
            <figcaption className="mt-3 text-center text-sm text-foreground/70">
                {caption}
            </figcaption>
        </figure>
    );
}
