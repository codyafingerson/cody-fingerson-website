"use client";

import { Mail } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";

const links = ["Work", "Experience", "About"];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const toggle = useRef<HTMLButtonElement>(null);

    return (
        <header className="sticky top-0 z-50 border-b border-foreground/10 bg-background/90 font-sans backdrop-blur-md">
            <nav
                aria-label="Main"
                className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-6"
                onKeyDown={(event) => {
                    if (open && event.key === "Escape") {
                        setOpen(false);
                        toggle.current?.focus();
                    }
                }}
            >
                <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="flex h-18 items-center whitespace-pre font-mono text-base sm:text-lg font-semibold tracking-tight"
                >
                    <span aria-hidden="true" className="text-foreground/40">
                        &lt;
                    </span>
                    Cody Fingerson
                    <span aria-hidden="true" className="text-foreground/40">
                        {" />"}
                    </span>
                </Link>
                <button
                    ref={toggle}
                    type="button"
                    aria-label={open ? "Close navigation" : "Open navigation"}
                    aria-expanded={open}
                    aria-controls="navigation-links"
                    onClick={() => setOpen(!open)}
                    className="-mr-2 grid size-11 place-items-center md:hidden"
                >
                    <svg
                        aria-hidden="true"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                    >
                        <path
                            d={
                                open
                                    ? "M5 5l14 14M19 5L5 19"
                                    : "M3 6h18M3 12h18M3 18h18"
                            }
                        />
                    </svg>
                </button>
                <ul
                    id="navigation-links"
                    className={`${open ? "flex" : "hidden"} w-full flex-col items-start gap-5 pb-6 text-sm font-medium md:flex md:w-auto md:flex-row md:items-center md:gap-8 md:pb-0`}
                >
                    <li>
                        <Link
                            href="/blog"
                            onClick={() => setOpen(false)}
                            className="text-foreground/70 hover:text-foreground"
                        >
                            Blog
                        </Link>
                    </li>
                    {links.map((label) => (
                        <li key={label}>
                            <Link
                                href={`/#${label.toLowerCase()}`}
                                onClick={() => setOpen(false)}
                                className="text-foreground/70 hover:text-foreground"
                            >
                                {label}
                            </Link>
                        </li>
                    ))}
                    <li className="w-full md:w-auto">
                        <a
                            href="mailto:cody@codyfingerson.com"
                            onClick={() => setOpen(false)}
                            className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 text-blue-800 transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 md:min-h-10 dark:border-blue-400/30 dark:bg-blue-400/10 dark:text-blue-200 dark:hover:bg-blue-400/20"
                        >
                            <Mail size={16} aria-hidden="true" />
                            Contact
                        </a>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
