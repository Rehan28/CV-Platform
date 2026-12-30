import dotenv from "dotenv";
dotenv.config();

// Signs login tokens. There is no fallback on purpose: a default that is
// readable in the source would let anyone forge a login for any user.
function readJwtSecret(): string {
  const secret = process.env.JWT_SECRET?.trim();
  if (!secret || secret === "change-me-to-something-random") {
    throw new Error("Set JWT_SECRET in backend/.env to a random value. See .env.example.");
  }
  return secret;
}

export const JWT_SECRET = readJwtSecret();
