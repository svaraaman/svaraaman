export const aiLogger = {
    info: (message: string, payload?: unknown) => {
        console.log(`[AI] ${message}`, payload ?? "");
    },

    error: (message: string, payload?: unknown) => {
        console.error(`[AI] ${message}`, payload ?? "");
    },

    warn: (message: string, payload?: unknown) => {
        console.warn(`[AI] ${message}`, payload ?? "");
    },
};