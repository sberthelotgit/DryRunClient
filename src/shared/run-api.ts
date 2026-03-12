import type { Run } from "./model/run";

const RUN_API_BASE_URL = import.meta.env.VITE_API_URL + "/run";

export const getRuns = async (query: string, signal: AbortSignal): Promise<Run[]> => fetch(`${RUN_API_BASE_URL}?query=${encodeURIComponent(query)}`, {
    signal, headers: {
        "Content-Type": "application/json"
    }
}).then((res) => res.json());
export const createRun = async (run: Run): Promise<Run> => fetch(`${RUN_API_BASE_URL}`, {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(run),
}).then((res) => res.json());