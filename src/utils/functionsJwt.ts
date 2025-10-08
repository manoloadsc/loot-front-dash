import { JwtPayload, jwtDecode } from "jwt-decode";
import { JWTPayload, SignJWT } from "jose";

export function decodeJWT(token: string) {
  const decoded = jwtDecode<JwtPayload>(token);
  return decoded;
}

export async function encodeJWT(
  payload: JWTPayload,
  secretKey: string
): Promise<string> {
  const encoder = new TextEncoder();
  const secret = encoder.encode(secretKey);

  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .sign(secret);

  return token;
}
