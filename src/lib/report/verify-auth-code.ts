import bcrypt from "bcryptjs";

export async function verifyAuthCode(
  plain: string,
  hash: string
) {
  return bcrypt.compare(plain, hash);
}