import { motion } from "framer-motion";
import { useEffect } from "react";
import { FaArrowLeft, FaExternalLinkAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const stack = ["TypeScript", "React", "Next.js", "PostgreSQL", "Docker", "Playwright"];

export default function RiskpanePage() {
    useEffect(() => {
        const previousTitle = document.title;
        document.title = "Riskpane Architecture — Cody Fingerson";
        return () => {
            document.title = previousTitle;
        };
    }, []);

    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-5xl space-y-10 pb-16"
        >
            <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-sm text-blue-600 hover:underline dark:text-blue-400"
            >
                <FaArrowLeft size={12} aria-hidden="true" /> Back to projects
            </Link>

            <header className="space-y-5">
                <h1 className="text-4xl font-bold">Riskpane</h1>
                <p className="max-w-3xl text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                    Riskpane is a software governance platform I built for vendor reviews, approvals, and compliance
                    records. This page shows how the application is put together.
                </p>
                <div className="flex flex-wrap gap-2">
                    {stack.map((technology) => (
                        <span key={technology} className="rounded bg-gray-200 px-2 py-1 text-sm dark:bg-gray-700">
                            {technology}
                        </span>
                    ))}
                </div>
            </header>

            <section className="space-y-5" aria-labelledby="architecture-heading">
                <div className="space-y-2">
                    <h2 id="architecture-heading" className="text-2xl font-semibold">
                        System architecture
                    </h2>
                    <p className="max-w-3xl text-gray-700 dark:text-gray-300">
                        The diagram covers the client, application services, data stores, background jobs, and external
                        integrations. Open it in a new tab to read the details.
                    </p>
                </div>
                <a
                    href="/riskpane-ad.svg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-lg border border-gray-200 bg-white p-2 transition hover:border-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-gray-700 dark:hover:border-blue-400"
                    aria-label="Open the full-size Riskpane system architecture diagram in a new tab"
                >
                    <img
                        src="/riskpane-ad.svg"
                        alt="Riskpane architecture diagram showing the client, edge, application, persistence, job, observability, and external integration layers"
                        className="h-auto w-full"
                    />
                </a>
                <a
                    href="/riskpane-ad.svg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-blue-600 hover:underline dark:text-blue-400"
                >
                    View full-size diagram <FaExternalLinkAlt size={11} aria-hidden="true" />
                </a>
            </section>

            <section
                className="space-y-2 border-t border-gray-200 pt-8 dark:border-gray-700"
                aria-labelledby="source-heading"
            >
                <h2 id="source-heading" className="text-2xl font-semibold">
                    Source code
                </h2>
                <p className="text-gray-700 dark:text-gray-300">
                    The repository is private. If you&apos;re reviewing my work, I can share access on request.{" "}
                    <Link to="/contact" className="text-blue-600 hover:underline dark:text-blue-400">
                        Get in touch
                    </Link>
                    .
                </p>
            </section>
        </motion.article>
    );
}
