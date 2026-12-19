import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Playground from "./Playground";

export const metadata = {
    title: "Cosmo Playground",
    description:
        "Write and run Cosmo in your browser. Explore the tokens, syntax tree and generated JavaScript.",
};

export default function InterpreterPage() {
    return (
        <div className="font-sans">
            <Link
                href="/#work"
                className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-foreground"
            >
                <ArrowLeft size={16} aria-hidden="true" />
                Projects
            </Link>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
                Cosmo Playground
                <span className="text-blue-600 dark:text-blue-400">.</span>
            </h1>
            <p className="mt-4 mb-8 max-w-2xl text-foreground/75 leading-relaxed">
                Cosmo is a programming language I wrote in TypeScript. Run an
                example or edit the code to see how the interpreter reads it.
                Everything runs in your browser.
            </p>
            <Playground />
        </div>
    );
}
