import { Github, Linkedin } from "lucide-react";
import PortfolioTerminal from "./PortfolioTerminal";

const profiles = [
    {
        name: "LinkedIn",
        icon: Linkedin,
        href: "https://www.linkedin.com/in/codyfingerson",
    },
    { name: "GitHub", icon: Github, href: "https://github.com/codyafingerson" },
];

export default async function Footer() {
    "use cache";
    return (
        <footer className="border-t border-foreground/10 font-sans text-sm">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
                <p className="text-foreground/70">
                    © {new Date().getFullYear()} Cody Fingerson
                </p>
                <div className="flex gap-1">
                    <PortfolioTerminal />
                    {profiles.map(({ name, href, icon: Icon }) => (
                        <a
                            key={name}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={name}
                            title={name}
                            className="grid size-11 place-items-center rounded-full transition-colors hover:bg-foreground/10"
                        >
                            <Icon size={20} aria-hidden="true" />
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
}
