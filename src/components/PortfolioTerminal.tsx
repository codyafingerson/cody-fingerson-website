"use client";

import { Terminal, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { runWorker } from "@/app/interpreter/runWorker";
import { shell } from "@/lib/shell";

const welcome =
    "Cody Fingerson  /  Portfolio shell\nType help for commands or try neofetch.";
export default function PortfolioTerminal() {
    const router = useRouter();
    const dialog = useRef<HTMLDialogElement>(null);
    const input = useRef<HTMLInputElement>(null);
    const history = useRef<string[]>([]);
    const index = useRef(0);
    const draft = useRef("");
    const cancel = useRef<() => void>(() => {});
    const [cwd, setCwd] = useState("");
    const [log, setLog] = useState(welcome);
    const [busy, setBusy] = useState(false);
    const prompt = `cody@portfolio:~${cwd ? `/${cwd}` : ""}$`;
    const open = useCallback(() => {
        dialog.current?.showModal();
        input.current?.focus();
    }, []);
    useEffect(() => {
        function shortcut(e: KeyboardEvent) {
            if (
                e.key !== "`" ||
                e.ctrlKey ||
                e.metaKey ||
                e.altKey ||
                e.repeat ||
                e.isComposing ||
                e.defaultPrevented
            )
                return;
            if (dialog.current?.open) {
                if (input.current?.value) return;
                e.preventDefault();
                dialog.current.close();
                return;
            }
            if (
                e.target instanceof HTMLElement &&
                (e.target.isContentEditable ||
                    e.target.closest(
                        "input, textarea, select, [contenteditable]",
                    ))
            )
                return;
            e.preventDefault();
            open();
        }
        window.addEventListener("keydown", shortcut);
        return () => {
            window.removeEventListener("keydown", shortcut);
            cancel.current();
        };
    }, [open]);
    function append(text: string) {
        setLog((old) =>
            [old, text.trimEnd()].filter(Boolean).join("\n").slice(-120000),
        );
    }
    function interrupt() {
        cancel.current();
        setBusy(false);
        append("^C");
    }
    function submit() {
        const field = input.current;
        if (!field || busy) return;
        const line = field.value.trim();
        field.value = "";
        if (!line) return;
        history.current = [...history.current.slice(-99), line];
        index.current = history.current.length;
        draft.current = "";
        if (line === "clear") {
            setLog("");
            return;
        }
        append(`${prompt} ${line}`);
        if (line === "exit") {
            dialog.current?.close();
            return;
        }
        if (line === "cosmo") {
            dialog.current?.close();
            router.push("/interpreter");
            return;
        }
        if (/^cosmo\s/.test(line)) {
            setBusy(true);
            cancel.current = runWorker(line.slice(6), "Output", (result) => {
                setBusy(false);
                append(result.text);
            });
            return;
        }
        const result = shell(line, cwd, history.current);
        if (result.directory !== undefined) setCwd(result.directory);
        if (result.text) append(result.text);
    }
    return (
        <>
            <button
                type="button"
                onClick={open}
                aria-label="Open terminal"
                aria-haspopup="dialog"
                title="Open terminal (backtick)"
                className="grid size-11 place-items-center rounded-full text-foreground/70 transition-colors hover:bg-foreground/10 hover:text-blue-500"
            >
                <Terminal size={20} aria-hidden="true" />
            </button>
            <dialog
                ref={dialog}
                aria-label="Portfolio terminal"
                onClose={() => {
                    if (busy) interrupt();
                }}
                className="fixed inset-0 m-auto w-[min(44rem,94vw)] overflow-hidden rounded-2xl border border-white/15 bg-[#0b1120] font-mono text-sm text-slate-100 shadow-2xl backdrop:bg-black/55 backdrop:backdrop-blur-sm"
            >
                <header className="flex items-center gap-3 border-b border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
                    <Terminal size={17} className="text-blue-400" />
                    cody@portfolio
                    <kbd className="ml-auto text-slate-400">esc</kbd>
                    <button
                        type="button"
                        aria-label="Close terminal"
                        onClick={() => dialog.current?.close()}
                        className="rounded-lg p-2 hover:bg-white/10"
                    >
                        <X size={17} />
                    </button>
                </header>
                <div className="flex h-[min(26rem,60dvh)] flex-col p-4 sm:p-6">
                    <pre
                        role="log"
                        aria-live="polite"
                        ref={(node) => {
                            if (node) node.scrollTop = node.scrollHeight;
                        }}
                        className="min-h-0 flex-1 overflow-y-auto whitespace-pre-wrap break-words leading-6 text-slate-200"
                    >
                        {log}
                        {busy ? "\nRunning…" : ""}
                    </pre>
                    <form
                        className="mt-3 flex flex-wrap items-center gap-x-2 border-t border-white/10 pt-3 focus-within:border-blue-400"
                        onSubmit={(e) => {
                            e.preventDefault();
                            submit();
                        }}
                    >
                        <span className="text-emerald-300">{prompt}</span>
                        <input
                            ref={input}
                            readOnly={busy}
                            aria-label="Terminal command"
                            maxLength={4096}
                            autoComplete="off"
                            autoCapitalize="off"
                            autoCorrect="off"
                            spellCheck={false}
                            enterKeyHint="go"
                            className="min-w-32 flex-1 bg-transparent py-1 text-base caret-blue-400 outline-none sm:text-sm"
                            onKeyDown={(e) => {
                                if (e.ctrlKey && e.key === "c" && busy) {
                                    e.preventDefault();
                                    interrupt();
                                }
                                if (e.ctrlKey && e.key === "l") {
                                    e.preventDefault();
                                    setLog("");
                                }
                                if (
                                    busy ||
                                    !["ArrowUp", "ArrowDown"].includes(e.key)
                                )
                                    return;
                                e.preventDefault();
                                const field = e.currentTarget;
                                if (index.current === history.current.length)
                                    draft.current = field.value;
                                index.current = Math.max(
                                    0,
                                    Math.min(
                                        history.current.length,
                                        index.current +
                                            (e.key === "ArrowUp" ? -1 : 1),
                                    ),
                                );
                                field.value =
                                    history.current[index.current] ??
                                    draft.current;
                                field.setSelectionRange(
                                    field.value.length,
                                    field.value.length,
                                );
                            }}
                        />
                    </form>
                </div>
            </dialog>
        </>
    );
}
