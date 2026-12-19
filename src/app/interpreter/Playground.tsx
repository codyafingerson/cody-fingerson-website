"use client";

import { StreamLanguage } from "@codemirror/language";
import { EditorView } from "@codemirror/view";
import CodeMirror from "@uiw/react-codemirror";
import {
    Check,
    ChevronDown,
    Copy,
    Play,
    RotateCcw,
    Square,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Mode } from "../../lib/cosmo";
import { examples } from "./examples";
import { type Result, runWorker } from "./runWorker";

const extensions = [
    EditorView.lineWrapping,
    EditorView.contentAttributes.of({ "aria-label": "Cosmo source code" }),
    StreamLanguage.define({
        token(stream) {
            if (stream.eatSpace()) return null;
            if (stream.match("//")) {
                stream.skipToEnd();
                return "comment";
            }
            if (stream.match(/^"[^"]*"?/)) return "string";
            if (stream.match(/^\d+(\.\d+)?/)) return "number";
            if (
                stream.match(
                    /^(create|func|if|else|while|for|output|return|and|or|not)\b/,
                )
            )
                return "keyword";
            if (stream.match(/^(true|false|null)\b/)) return "atom";
            if (stream.match(/^\w+/)) return "variableName";
            stream.next();
            return null;
        },
    }),
];
const modes: Mode[] = ["Output", "Tokens", "Syntax tree", "JavaScript"];
const panel = "min-w-0 overflow-hidden rounded-2xl border border-foreground/15";
const toolbar =
    "flex min-h-14 items-center gap-2 border-b border-foreground/10 bg-foreground/[.03] px-4 text-sm";
const iconButton = "rounded-lg p-2 hover:bg-foreground/10 disabled:opacity-40";

export default function Playground() {
    const [example, setExample] = useState<keyof typeof examples>("Squares");
    const [source, setSource] = useState(examples.Squares);
    const [mode, setMode] = useState<Mode>("Output");
    const [result, setResult] = useState<Result>();
    const [running, setRunning] = useState(false);
    const [copied, setCopied] = useState(false);
    const [dark, setDark] = useState(false);
    const cancel = useRef<() => void>(() => {});
    useEffect(() => {
        const query = window.matchMedia("(prefers-color-scheme: dark)");
        const update = () => setDark(query.matches);
        update();
        query.addEventListener("change", update);
        return () => {
            query.removeEventListener("change", update);
            cancel.current();
        };
    }, []);

    function stop() {
        cancel.current();
        setRunning(false);
        setCopied(false);
        setResult(undefined);
    }
    function run(next: Mode) {
        stop();
        setMode(next);
        setRunning(true);
        cancel.current = runWorker(source, next, (value) => {
            setRunning(false);
            setResult(value);
        });
    }
    function edit(code: string) {
        stop();
        setSource(code);
    }
    return (
        <>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <select
                            aria-label="Example program"
                            className="h-11 cursor-pointer appearance-none rounded-xl border border-foreground/20 bg-background pl-4 pr-10 text-sm font-medium text-foreground transition-colors hover:border-foreground/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:scheme-dark forced-colors:appearance-auto"
                            value={example}
                            onChange={(e) => {
                                const key = e.target
                                    .value as keyof typeof examples;
                                setExample(key);
                                edit(examples[key]);
                                setMode("Output");
                            }}
                        >
                            {Object.keys(examples).map((name) => (
                                <option key={name}>{name}</option>
                            ))}
                        </select>
                        <ChevronDown
                            aria-hidden="true"
                            size={16}
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-foreground/70 forced-colors:hidden"
                        />
                    </div>
                    <button
                        type="button"
                        className={iconButton}
                        aria-label="Reset example"
                        title="Reset example"
                        onClick={() => edit(examples[example])}
                    >
                        <RotateCcw size={17} />
                    </button>
                </div>
                <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 dark:bg-blue-400 dark:text-slate-950 dark:hover:bg-blue-300"
                    onClick={() => (running ? stop() : run("Output"))}
                >
                    {running ? (
                        <>
                            <Square size={15} />
                            Stop
                        </>
                    ) : (
                        <>
                            <Play size={16} />
                            Run code
                        </>
                    )}
                </button>
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
                <div className={panel}>
                    <div className={toolbar}>
                        <span className="font-mono">main.cos</span>
                        <span className="ml-auto text-xs text-foreground/60">
                            Ctrl / ⌘ + Enter
                        </span>
                    </div>
                    <CodeMirror
                        onKeyDownCapture={(e) => {
                            if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                                e.preventDefault();
                                run("Output");
                            }
                        }}
                        value={source}
                        onChange={edit}
                        extensions={extensions}
                        theme={dark ? "dark" : "light"}
                        height="clamp(280px, 45vh, 480px)"
                        basicSetup={{
                            foldGutter: false,
                            autocompletion: false,
                        }}
                    />
                </div>
                <div className={panel}>
                    <div className={`${toolbar} flex-wrap py-2`}>
                        {modes.map((name) => (
                            <button
                                key={name}
                                type="button"
                                aria-pressed={mode === name}
                                className="cursor-pointer rounded-lg px-2 py-2 text-xs font-medium hover:bg-foreground/5 aria-pressed:bg-blue-100 aria-pressed:text-blue-800 dark:aria-pressed:bg-blue-400/20 dark:aria-pressed:text-blue-200"
                                onClick={() => run(name)}
                            >
                                {name}
                            </button>
                        ))}
                        <button
                            type="button"
                            title={copied ? "Copied" : "Copy result"}
                            aria-label={copied ? "Copied" : "Copy result"}
                            disabled={!result}
                            className={`${iconButton} ml-auto`}
                            onClick={async () => {
                                if (result) {
                                    await navigator.clipboard.writeText(
                                        result.text,
                                    );
                                    setCopied(true);
                                }
                            }}
                        >
                            {copied ? <Check size={16} /> : <Copy size={16} />}
                        </button>
                    </div>
                    <pre
                        aria-live="polite"
                        className={`h-[clamp(280px,45vh,480px)] overflow-auto p-5 font-mono text-sm leading-6 ${result?.error ? "text-red-600 dark:text-red-400" : result ? "" : "text-foreground/60 whitespace-pre-wrap"}`}
                    >
                        {running
                            ? "Running…"
                            : (result?.text ??
                              "Run code or choose a view above to inspect your program.")}
                    </pre>
                </div>
            </div>
        </>
    );
}
