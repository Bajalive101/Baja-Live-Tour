export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is not configured. Add it to .env.local before using this integration.`);
  }
  return value;
}

export function hasEnv(name: string): boolean {
  return Boolean(process.env[name]);
}
