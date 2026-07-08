import { AIServiceError } from "./errors";

export async function withTimeout<T>(
    promise: Promise<T>, 
    timeout: number
): Promise<T> {
    const controller = new AbortController();

    const timer = setTimeout(() => {
        controller.abort();
    }, timeout);

    try { 
        return await Promise.race([
            promise,
            new Promise<T>((_, reject) => {
                controller.signal.addEventListener("abort", () => {
                    reject(new AIServiceError("AI request timeout", 408));
                });
            })
        ]);
    } finally {
        clearTimeout(timer);
    }
}