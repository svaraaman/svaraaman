import { randomBytes } from "crypto";

export function generateAuthCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

  const bytes = randomBytes(12);

  let code = "";

  for (let i = 0; i < bytes.length; i++) {
    code += chars[bytes[i] % chars.length];
  }

  return code.match(/.{1,4}/g)?.join("-") ?? code;
}