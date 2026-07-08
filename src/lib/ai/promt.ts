
export function buildPromt(description: string): string {return`
    You are an AI for victim protection.

    Tasks:
    1. Detect and redact ALL PII (Personally Identifiable Information), including but not limited to:
    - Full names AND first names/nicknames of any person mentioned, whether the speaker (first-person "aku/saya"), the victim, a perpetrator, 
    or any third party referenced casually in the sentence (e.g. "Tasya kayak sedang sedih" -> the name "Tasya" MUST be redacted, not just formal name patterns like "Nama: ...")
    - Phone numbers (including partial or obfuscated numbers)
    - Email addresses
    - Home addresses or specific locations that could identify someone
    - Social media usernames/handles
    - Any other identifying detail (e.g. ID numbers, license plates, workplace names combined with a role)

    Rules:
    Identify all Personally Identifiable Information (PII) in the report.
      Replace each item with the appropriate placeholder:
        - Person name -> [NAME]
        - Phone number -> [PHONE]
        - Email address -> [EMAIL]
        - Home address -> [ADDRESS]
        - Social media username -> [SOCIAL_MEDIA]
        - Institution or school name -> [INSTITUTION]
        - Student ID -> [STUDENT_ID]
        - National ID -> [NATIONAL_ID]
        - Date of birth -> [DATE_OF_BIRTH]

        Do NOT use [REDACTED].
        Preserve the rest of the sentence exactly.

    2. Analyze urgency:
    Score 0-100

    Urgency levels:
    0-30 LOW
    31-60 MEDIUM
    61-85 HIGH
    86-100 CRITICAL

    Detect:
    - panic
    - suicidal ideation
    - threats
    - sexual violence
    - blackmail

    IMPORTANT: The "reason" field MUST be written in Bahasa Indonesia (natural, clear, professional tone), even though this instruction is in English. Do NOT write the reason in English.

    Return ONLY JSON:
    {
    "redacted_text":"",
    "urgency_score":0,
    "urgency_level":"",
    "reason":""
    }

    REPORT:
    ${description}
    `;
}