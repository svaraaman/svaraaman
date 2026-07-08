export const AI_TIMEOUT = 30_000; 

export const DEFAULT_ANALYSIS = {
    redacted_text: "",
    urgency_score: 50,
    urgency_level: "MEDIUM",
    reason: "AI analysis unavailable",
    category: "OTHER"
} as const;