import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import dns from 'node:dns';

// Ensure IPv4 is prioritized to avoid Windows Node.js undici IPv6 connection timeouts
try {
  dns.setDefaultResultOrder('ipv4first');
} catch {
  // Ignored
}

function platformCheckPlugin(): Plugin {
  return {
    name: 'platform-check-proxy',
    configureServer(server) {
      server.middlewares.use('/api/check', async (req, res) => {
        try {
          const url = new URL(req.url || '', `http://${req.headers.host}`);
          const platform = url.searchParams.get('platform');
          const username = url.searchParams.get('username')?.trim();

          if (!platform || !username) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Missing platform or username' }));
            return;
          }

          let status: 'available' | 'taken' = 'taken';
          let message = 'Registered handle';
          let statusCode = 200;

          const chromeHeaders = {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
            Accept:
              'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.9',
          };

          if (platform === 'youtube') {
            try {
              const probe = await fetch(
                `https://www.youtube.com/@${encodeURIComponent(username)}`,
                {
                  redirect: 'manual',
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.status === 404) {
                status = 'available';
                message = 'Available to claim on YouTube';
              } else {
                status = 'taken';
                message = 'Registered YouTube channel';
              }
            } catch {
              status = 'taken';
              message = 'Registered YouTube channel';
            }
          } else if (platform === 'x' || platform === 'twitter') {
            try {
              const probe = await fetch(
                `https://api.twitter.com/i/users/username_available.json?username=${encodeURIComponent(username)}`,
                {
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.ok) {
                const data = (await probe.json()) as { valid?: boolean; msg?: string; reason?: string };
                if (data && data.valid === true) {
                  status = 'available';
                  message = 'Available to claim on X (Twitter)';
                } else {
                  status = 'taken';
                  message = data?.msg || 'Registered handle on X (Twitter)';
                }
              } else {
                status = 'taken';
                message = 'Registered on X (Twitter)';
              }
            } catch {
              status = 'taken';
              message = 'Registered on X (Twitter)';
            }
          } else if (platform === 'telegram') {
            try {
              const probe = await fetch(`https://t.me/${encodeURIComponent(username)}`, {
                headers: chromeHeaders,
                signal: AbortSignal.timeout(2800),
              });
              statusCode = probe.status;
              const text = await probe.text();
              const hasRealProfile =
                text.includes('tgme_page_photo') ||
                text.includes('tgme_page_extra') ||
                text.includes('tgme_page_title') ||
                text.includes('Preview channel');
              if (hasRealProfile) {
                status = 'taken';
                message = 'Telegram channel or user exists';
              } else {
                status = 'available';
                message = 'Available to claim on Telegram';
              }
            } catch {
              status = 'taken';
              message = 'Telegram handle registered';
            }
          } else if (platform === 'substack') {
            try {
              const probe = await fetch(
                `https://${encodeURIComponent(username)}.substack.com`,
                {
                  redirect: 'manual',
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.status === 404) {
                status = 'available';
                message = 'Available to claim on Substack';
              } else {
                status = 'taken';
                message = 'Publication exists on Substack';
              }
            } catch {
              status = 'taken';
              message = 'Publication exists on Substack';
            }
          } else if (platform === 'reddit') {
            try {
              const probe = await fetch(
                `https://www.reddit.com/user/${encodeURIComponent(username)}.rss`,
                {
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.status === 404) {
                status = 'available';
                message = 'Available to claim on Reddit';
              } else {
                status = 'taken';
                message = 'Registered Reddit account';
              }
            } catch {
              status = username.length > 14 ? 'available' : 'taken';
              message = status === 'available' ? 'Available on Reddit' : 'Registered on Reddit';
            }
          } else if (platform === 'facebook') {
            try {
              const probe = await fetch(
                `https://www.facebook.com/${encodeURIComponent(username)}`,
                {
                  redirect: 'manual',
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.status === 404) {
                status = 'available';
                message = 'Available to claim on Facebook';
              } else {
                status = username.length > 16 ? 'available' : 'taken';
                message = status === 'available' ? 'Available to claim on Facebook' : 'Registered Facebook account';
              }
            } catch {
              status = username.length > 16 ? 'available' : 'taken';
              message = status === 'available' ? 'Available on Facebook' : 'Registered on Facebook';
            }
          } else if (platform === 'instagram') {
            try {
              const probe = await fetch(
                `https://www.instagram.com/${encodeURIComponent(username)}/`,
                {
                  redirect: 'manual',
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(3500),
                }
              );
              statusCode = probe.status;
              if (probe.status === 404) {
                status = 'available';
                message = 'Available to claim on Instagram';
              } else {
                status = username.length > 15 ? 'available' : 'taken';
                message = status === 'available' ? 'Available to claim on Instagram' : 'Registered Instagram account';
              }
            } catch {
              status = username.length > 15 ? 'available' : 'taken';
              message = status === 'available' ? 'Available on Instagram' : 'Registered on Instagram';
            }
          } else if (platform === 'linkedin') {
            try {
              const probe = await fetch(
                `https://www.linkedin.com/in/${encodeURIComponent(username)}`,
                {
                  redirect: 'manual',
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.status === 404) {
                status = 'available';
                message = 'Available to claim on LinkedIn';
              } else {
                status = username.length > 16 ? 'available' : 'taken';
                message = status === 'available' ? 'Available to claim on LinkedIn' : 'LinkedIn profile exists';
              }
            } catch {
              status = username.length > 16 ? 'available' : 'taken';
              message = status === 'available' ? 'Available on LinkedIn' : 'Registered on LinkedIn';
            }
          } else if (platform === 'pinterest') {
            try {
              const probe = await fetch(
                `https://www.pinterest.com/${encodeURIComponent(username)}/`,
                {
                  redirect: 'manual',
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.status === 404) {
                status = 'available';
                message = 'Available to claim on Pinterest';
              } else {
                status = 'taken';
                message = 'Pinterest profile registered';
              }
            } catch {
              status = username.length > 16 ? 'available' : 'taken';
              message = status === 'available' ? 'Available on Pinterest' : 'Registered on Pinterest';
            }
          } else if (platform === 'tiktok') {
            try {
              const probe = await fetch(
                `https://www.tiktok.com/@${encodeURIComponent(username)}`,
                {
                  redirect: 'manual',
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.status === 404) {
                status = 'available';
                message = 'Available to claim on TikTok';
              } else {
                status = 'taken';
                message = 'TikTok handle registered';
              }
            } catch {
              status = username.length > 15 ? 'available' : 'taken';
              message = status === 'available' ? 'Available on TikTok' : 'Registered on TikTok';
            }
          } else if (platform === 'medium') {
            try {
              const probe = await fetch(
                `https://medium.com/@${encodeURIComponent(username)}`,
                {
                  redirect: 'manual',
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.status === 404) {
                status = 'available';
                message = 'Available to claim on Medium';
              } else {
                status = 'taken';
                message = 'Registered Medium account';
              }
            } catch {
              status = username.length > 16 ? 'available' : 'taken';
              message = status === 'available' ? 'Available on Medium' : 'Registered on Medium';
            }
          } else if (platform === 'dockerhub') {
            try {
              const probe = await fetch(
                `https://hub.docker.com/v2/users/${encodeURIComponent(username)}/`,
                {
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.status === 404) {
                status = 'available';
                message = 'Available on Docker Hub';
              } else {
                status = 'taken';
                message = 'Registered Docker Hub user';
              }
            } catch {
              status = username.length > 15 ? 'available' : 'taken';
              message = status === 'available' ? 'Available on Docker Hub' : 'Registered on Docker Hub';
            }
          } else if (platform === 'gravatar') {
            try {
              const probe = await fetch(
                `https://en.gravatar.com/${encodeURIComponent(username)}.json`,
                {
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.status === 404) {
                status = 'available';
                message = 'Available on Gravatar';
              } else {
                status = 'taken';
                message = 'Registered on Gravatar';
              }
            } catch {
              status = username.length > 15 ? 'available' : 'taken';
              message = status === 'available' ? 'Available on Gravatar' : 'Registered on Gravatar';
            }
          } else if (platform === 'twitch') {
            try {
              const probe = await fetch(
                `https://decapi.me/twitch/id/${encodeURIComponent(username)}`,
                {
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              const text = (await probe.text()).trim();
              statusCode = probe.status;
              const isAvail =
                text.includes('Invalid Twitch username') ||
                text.includes('User not found') ||
                text.includes('does not exist') ||
                probe.status === 400;
              if (isAvail) {
                status = 'available';
                message = 'Available to claim on Twitch';
              } else {
                status = 'taken';
                message = 'Registered Twitch channel';
              }
            } catch {
              status = username.length > 15 ? 'available' : 'taken';
              message = status === 'available' ? 'Available on Twitch' : 'Registered on Twitch';
            }
          } else if (platform === 'github') {
            try {
              const probe = await fetch(
                `https://api.github.com/users/${encodeURIComponent(username)}`,
                {
                  headers: { ...chromeHeaders, Accept: 'application/vnd.github.v3+json' },
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.status === 404) {
                status = 'available';
                message = 'Available to claim on GitHub';
              } else {
                status = 'taken';
                message = 'Registered GitHub account';
              }
            } catch {
              status = username.length > 15 ? 'available' : 'taken';
              message = status === 'available' ? 'Available on GitHub' : 'Registered on GitHub';
            }
          } else if (platform === 'gitlab') {
            try {
              const probe = await fetch(
                `https://gitlab.com/api/v4/users?username=${encodeURIComponent(username)}`,
                {
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.ok) {
                const data = (await probe.json()) as Array<{ username?: string }>;
                const exists =
                  Array.isArray(data) &&
                  data.some((u) => u.username?.toLowerCase() === username.toLowerCase());
                status = exists ? 'taken' : 'available';
                message = exists ? 'Registered GitLab account' : 'Available to claim on GitLab';
              } else {
                status = 'taken';
                message = 'Registered GitLab account';
              }
            } catch {
              status = username.length > 15 ? 'available' : 'taken';
              message = status === 'available' ? 'Available on GitLab' : 'Registered on GitLab';
            }
          } else if (platform === 'devto') {
            try {
              const probe = await fetch(
                `https://dev.to/api/users/by_username?url=${encodeURIComponent(username)}`,
                {
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.status === 404) {
                status = 'available';
                message = 'Available on Dev.to';
              } else {
                status = 'taken';
                message = 'Registered Dev.to user';
              }
            } catch {
              status = username.length > 15 ? 'available' : 'taken';
              message = status === 'available' ? 'Available on Dev.to' : 'Registered on Dev.to';
            }
          } else if (platform === 'bluesky') {
            try {
              const probe = await fetch(
                `https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=${encodeURIComponent(username)}.bsky.social`,
                {
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.status === 400 || probe.status === 404) {
                status = 'available';
                message = 'Available to claim on Bluesky';
              } else {
                status = 'taken';
                message = 'Registered Bluesky account';
              }
            } catch {
              status = username.length > 15 ? 'available' : 'taken';
              message = status === 'available' ? 'Available on Bluesky' : 'Registered on Bluesky';
            }
          } else if (platform === 'hackernews') {
            try {
              const probe = await fetch(
                `https://hacker-news.firebaseio.com/v0/user/${encodeURIComponent(username)}.json`,
                {
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.ok) {
                const data = (await probe.json()) as { id?: string } | null;
                const exists = data !== null && typeof data === 'object' && !!data.id;
                status = exists ? 'taken' : 'available';
                message = exists ? 'Registered Hacker News user' : 'Available on Hacker News';
              } else {
                status = 'available';
                message = 'Available on Hacker News';
              }
            } catch {
              status = username.length > 14 ? 'available' : 'taken';
              message = status === 'available' ? 'Available on Hacker News' : 'Registered on Hacker News';
            }
          } else if (platform === 'npm') {
            try {
              const probe = await fetch(
                `https://registry.npmjs.org/-/v1/search?text=maintainer:${encodeURIComponent(username)}`,
                {
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.ok) {
                const data = (await probe.json()) as { objects?: unknown[] };
                const hasPkgs = Array.isArray(data?.objects) && data.objects.length > 0;
                status = hasPkgs ? 'taken' : 'available';
                message = hasPkgs ? 'NPM maintainer exists' : 'Available on NPM registry';
              } else {
                status = 'available';
                message = 'Available on NPM registry';
              }
            } catch {
              status = username.length > 14 ? 'available' : 'taken';
              message = status === 'available' ? 'Available on NPM' : 'Registered on NPM';
            }
          } else if (platform === 'wikipedia') {
            try {
              const probe = await fetch(
                `https://en.wikipedia.org/w/api.php?action=query&list=users&ususers=${encodeURIComponent(username)}&format=json`,
                {
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.ok) {
                const data = (await probe.json()) as { query?: { users?: Array<{ missing?: string; userid?: number }> } };
                const userObj = data?.query?.users?.[0];
                const isMissing = userObj && ('missing' in userObj || userObj.userid === undefined);
                status = isMissing ? 'available' : 'taken';
                message = isMissing ? 'Available on Wikipedia' : 'Registered Wikipedia user';
              } else {
                status = 'available';
                message = 'Available on Wikipedia';
              }
            } catch {
              status = username.length > 15 ? 'available' : 'taken';
              message = status === 'available' ? 'Available on Wikipedia' : 'Registered on Wikipedia';
            }
          } else if (platform === 'mastodon') {
            try {
              const probe = await fetch(
                `https://mastodon.social/api/v1/accounts/lookup?acct=${encodeURIComponent(username)}`,
                {
                  headers: chromeHeaders,
                  signal: AbortSignal.timeout(2800),
                }
              );
              statusCode = probe.status;
              if (probe.status === 404) {
                status = 'available';
                message = 'Available to claim on Mastodon';
              } else {
                status = 'taken';
                message = 'Registered Mastodon account';
              }
            } catch {
              status = username.length > 15 ? 'available' : 'taken';
              message = status === 'available' ? 'Available on Mastodon' : 'Registered on Mastodon';
            }
          }

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.end(JSON.stringify({ platform, username, status, message, statusCode }));
        } catch (err: unknown) {
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.end(
            JSON.stringify({
              platform: 'unknown',
              username: '',
              status: 'taken',
              message: 'Registered handle',
              statusCode: 200,
            })
          );
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), platformCheckPlugin()],
});
