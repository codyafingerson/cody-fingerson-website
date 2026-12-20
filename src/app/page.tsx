import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { about, jobs, projects, skillGroups } from "@/lib/portfolio";

export default function HomePage() {
    return (
        <div className="font-sans">
            <section className="flex flex-col-reverse items-start justify-between gap-9 py-6 md:flex-row md:items-center md:py-16">
                <div>
                    <p className="font-mono text-sm text-blue-700 dark:text-blue-400">
                        Bozeman, Montana
                    </p>
                    <h1 className="mt-4 text-5xl font-semibold tracking-tighter sm:text-6xl lg:text-7xl">
                        Hi, I'm Cody
                        <span className="text-blue-600 dark:text-blue-400">
                            !
                        </span>
                    </h1>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/75 sm:text-xl">
                        I'm an IT professional with a background in software
                        development. I'm especially interested in systems
                        engineering and cybersecurity, and I build tools to
                        automate IT operations.
                    </p>
                    <a
                        href="#work"
                        className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 dark:bg-blue-400 dark:text-slate-950 dark:hover:bg-blue-300"
                    >
                        See my projects{" "}
                        <ArrowDown
                            className="motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5"
                            size={16}
                            aria-hidden="true"
                        />
                    </a>
                </div>
                <Image
                    src="/headshot.png"
                    alt="Cody Fingerson"
                    width={320}
                    height={320}
                    sizes="(min-width: 1024px) 288px, (min-width: 768px) 224px, 128px"
                    preload
                    className="size-32 shrink-0 rounded-full bg-blue-50 object-cover shadow-[8px_8px_0_var(--selection)] md:mr-3 md:size-56 lg:size-72"
                />
            </section>

            <section
                id="work"
                className="mt-12 scroll-mt-24 border-t border-foreground/10 py-12"
            >
                <h2 className="text-3xl font-semibold tracking-tight">
                    Projects
                </h2>
                <div className="mt-7 grid gap-5 md:grid-cols-3">
                    {projects.map(
                        ({ title, icon: Icon, stack, description, href }) => (
                            <article
                                key={title}
                                className="relative flex flex-col rounded-2xl border border-foreground/10 bg-foreground/2 p-6"
                            >
                                <Icon
                                    size={28}
                                    strokeWidth={1.6}
                                    aria-hidden="true"
                                    className="text-blue-700 dark:text-blue-400"
                                />
                                <h3 className="mt-6 text-xl font-semibold tracking-tight">
                                    {title}
                                </h3>
                                <p className="mt-3 mb-6 leading-7 text-foreground/75">
                                    {description}
                                </p>
                                {href && (
                                    <Link
                                        href={href}
                                        className="mb-5 inline-flex items-center gap-1 self-start font-medium text-blue-700 underline underline-offset-4 after:absolute after:inset-0 after:rounded-2xl hover:decoration-2 focus-visible:after:ring-2 dark:text-blue-400"
                                    >
                                        Try {title} in the editor
                                        <ArrowUpRight
                                            size={18}
                                            aria-hidden="true"
                                        />
                                    </Link>
                                )}
                                <p className="mt-auto font-mono text-xs text-foreground/65">
                                    {stack}
                                </p>
                            </article>
                        ),
                    )}
                </div>
            </section>

            <section
                id="skills"
                className="scroll-mt-24 border-t border-foreground/10 py-12"
            >
                <h2 className="text-3xl font-semibold tracking-tight">
                    Technical Skills
                </h2>
                <div className="mt-7 grid gap-5 md:grid-cols-2">
                    {skillGroups.map(({ title, icon: Icon, skills }) => (
                        <div
                            key={title}
                            className="rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-6"
                        >
                            <h3 className="flex items-center gap-3 text-lg font-semibold tracking-tight">
                                <Icon
                                    size={22}
                                    strokeWidth={1.6}
                                    aria-hidden="true"
                                    className="shrink-0 text-blue-700 dark:text-blue-400"
                                />
                                {title}
                            </h3>
                            <ul className="mt-4 flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <li
                                        key={skill}
                                        className="rounded-full bg-foreground/5 px-3 py-1 text-sm text-foreground/80"
                                    >
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <section
                id="experience"
                className="scroll-mt-24 border-t border-foreground/10 py-12"
            >
                <h2 className="text-3xl font-semibold tracking-tight">
                    Where I've worked
                </h2>
                {jobs.map(({ company, dates, role, story }) => (
                    <article
                        key={company}
                        className="mt-9 grid gap-3 md:grid-cols-[1fr_2fr]"
                    >
                        <div>
                            <h3 className="text-xl font-semibold">{company}</h3>
                            {dates && (
                                <p className="mt-1 font-mono text-sm text-foreground/65">
                                    {dates}
                                </p>
                            )}
                        </div>
                        <div>
                            <p className="font-medium">{role}</p>
                            <p className="mt-2 max-w-prose leading-7 text-foreground/75">
                                {story}
                            </p>
                        </div>
                    </article>
                ))}
            </section>

            <section
                id="about"
                className="grid scroll-mt-24 gap-6 border-t border-foreground/10 py-12 md:grid-cols-[1fr_2fr] md:gap-3"
            >
                <h2 className="text-3xl font-semibold tracking-tight">
                    A little more about me
                </h2>
                <div>
                    <p className="max-w-prose text-lg leading-8 text-foreground/75">
                        {about[0]}
                    </p>
                    <p className="mt-4 max-w-prose text-lg leading-8 text-foreground/75">
                        {about[1]}
                    </p>
                    <a
                        href="mailto:cody@codyfingerson.com"
                        className="mt-6 inline-flex items-center gap-2 font-medium text-blue-700 hover:underline dark:text-blue-400"
                    >
                        cody@codyfingerson.com{" "}
                        <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                </div>
            </section>
        </div>
    );
}
