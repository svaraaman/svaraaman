import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const secret = new TextEncoder().encode(
  process.env.REPORT_SESSION_SECRET!
);

const COOKIE_NAME = "report_session";

export interface ReportSessionPayload {
  reportId: number;
}

export async function createReportSession(
  reportId: number
) {
  const token = await new SignJWT({
    reportId,
  })
    .setProtectedHeader({
      alg: "HS256",
    })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(secret);

  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24,
  });
}

export async function verifyReportSession() {
  const cookieStore = await cookies();

  const token = cookieStore.get(COOKIE_NAME);

  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token.value, secret);

    return payload as ReportSessionPayload;
  } catch {
    return null;
  }
}

export async function destroyReportSession() {
  const cookieStore = await cookies();

  cookieStore.delete(COOKIE_NAME);
}