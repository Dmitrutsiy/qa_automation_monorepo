import { randomUUID } from "node:crypto";
import { GeneratedTestUser } from "../types/fixtures";
export function generateTestUser({
  prefix = "user",
  domain = "gmail.com"
}: {
  prefix?: string;
  domain?: string;
} = {}): GeneratedTestUser {
  const id = randomUUID();
  const name = `${prefix.slice(0, 7)}_${id.slice(0, 8)}`;
  return {
    name,
    email: `${prefix}_${id}@${domain}`,
    password: "ytkalub712"
  };
};
