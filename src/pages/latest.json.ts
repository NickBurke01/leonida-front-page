/**
 * The newest video IDs the site was built with. The GitHub check (every 48 hours) compares these with
 * YouTube and asks Netlify to rebuild when something new is up, or when the site is a few days old.
 */
import type { APIRoute } from 'astro';
import { getChannels } from '~/lib/youtube';

export const GET: APIRoute = async () => {
  const { long, shorts } = await getChannels();
  const body = {
    builtAt: new Date().toISOString(),
    long: long.newestId,
    shorts: shorts.newestId,
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'content-type': 'application/json' } });
};
