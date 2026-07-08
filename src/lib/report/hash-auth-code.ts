import bcrypt from "bcryptjs";

const SALT_ROUNDS = 10;

export async function hashAuthCode(
  authCode: string
): Promise<string> {
  return bcrypt.hash(authCode, SALT_ROUNDS);
}

export async function verifyAuthCode(
  authCode: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(authCode, hash);
}