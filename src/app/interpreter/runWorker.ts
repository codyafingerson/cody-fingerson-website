import type { Mode } from "../../lib/cosmo";
export type Result = { text: string; error: boolean };
export function runWorker(
    source: string,
    next: Mode,
    onResult: (result: Result) => void,
) {
    const worker = new Worker(new URL("./cosmo.worker.ts", import.meta.url), {
        type: "module",
    });
    function finish(value: Result) {
        cancel();
        onResult(value);
    }
    const timeout = setTimeout(
        () =>
            finish({
                error: true,
                text: "Stopped after 5 seconds. Check for an infinite loop.",
            }),
        5000,
    );
    const cancel = () => {
        clearTimeout(timeout);
        worker.terminate();
        worker.onmessage = null;
        worker.onerror = null;
    };
    worker.onmessage = (event: MessageEvent<Result>) => finish(event.data);
    worker.onerror = () =>
        finish({
            error: true,
            text: "Could not start Cosmo. Reload the page and try again.",
        });
    worker.postMessage({ source, mode: next });
    return cancel;
}
