import { type Mode, processCosmo } from "../../lib/cosmo";

self.onmessage = ({ data }: MessageEvent<{ source: string; mode: Mode }>) => {
    try {
        self.postMessage({
            text: processCosmo(data.source, data.mode),
            error: false,
        });
    } catch (error) {
        self.postMessage({
            text: error instanceof Error ? error.message : String(error),
            error: true,
        });
    }
};
