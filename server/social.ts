import { createHash } from 'node:crypto';

export type Provider = 'tiktok';
type Config = { id: string; secret: string; redirect: string };

export function providerConfig(provider: Provider): Config | null {
  const prefix = 'TIKTOK';
  const id = process.env[`${prefix}_CLIENT_KEY`] ?? '';
  const secret = process.env[`${prefix}_CLIENT_SECRET`] ?? '';
  const redirect = process.env[`${prefix}_REDIRECT_URI`] ?? '';
  if (!id || !secret || !redirect) return null;
  try {
    const url = new URL(redirect);
    if (url.protocol !== 'https:' || url.pathname !== `/api/customer/oauth/${provider}/callback`) return null;
  } catch { return null; }
  return { id, secret, redirect };
}

export function authorizationUrl(provider: Provider, config: Config, state: string, nonce: string, verifier: string): string {
  const url = new URL('https://www.tiktok.com/v2/auth/authorize/');
  url.search = new URLSearchParams({ client_key: config.id, response_type: 'code', scope: 'user.info.basic', redirect_uri: config.redirect, state }).toString();
  return url.toString();
}

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid provider response');
  return value as Record<string, unknown>;
}

async function tiktokIdentity(config: Config, code: string) {
  const response = await fetch('https://open.tiktokapis.com/v2/oauth/token/', {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_key: config.id, client_secret: config.secret, code, grant_type: 'authorization_code', redirect_uri: config.redirect }), signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error('TikTok token exchange failed');
  const token = object(await response.json());
  if (typeof token.open_id !== 'string' || !token.open_id || typeof token.access_token !== 'string') throw new Error('Invalid TikTok token response');
  let name = '';
  try {
    const userResponse = await fetch('https://open.tiktokapis.com/v2/user/info/?fields=display_name', { headers: { Authorization: `Bearer ${token.access_token}` }, signal: AbortSignal.timeout(10000) });
    if (userResponse.ok) { const user = object(object(await userResponse.json()).data).user; if (typeof object(user).display_name === 'string') name = String(object(user).display_name).slice(0, 120); }
  } catch { /* Profile name can be completed in the store. */ }
  return { id: token.open_id, name };
}

export async function exchangeIdentity(provider: Provider, config: Config, code: string, nonce: string, verifier: string) {
  return tiktokIdentity(config, code);
}
