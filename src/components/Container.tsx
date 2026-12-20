import type { ReactNode } from "react";

export default function Container({ children }: { children: ReactNode }) {
    return (
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8 md:py-12">
            {children}
        </main>
    );
}
