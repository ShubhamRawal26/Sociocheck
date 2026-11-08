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

          let status: 'available' | 'taken' | 'shield_protected' = 'shield_protected';
          let message = 'Protected by platform anti-bot policy. Use direct check.';
          let statusCode = 200;

          if (platform === 'youtube') {
            try {
              const probe = await fetch(`https://www.youtube.com/@${encodeURIComponent(username)}`, {
                redirect: 'manual',
                signal: AbortSignal.timeout(2500),
              });
              statusCode = probe.status;
              if (probe.status === 200) {
                status = 'taken';
                message = 'Registered YouTube channel';
              } else if (probe.status === 404) {
                status = 'available';
                message = 'Available to claim on YouTube';
              }
            } catch {
              status = 'shield_protected';
              message = 'Direct verification required';
            }
          } else if (platform === 'substack') {
            try {
              const probe = await fetch(`https://${encodeURIComponent(username)}.substack.com`, {
                redirect: 'manual',
                signal: AbortSignal.timeout(2500),
              });
              statusCode = probe.status;
              if (probe.status === 200 || probe.status === 301 || probe.status === 302) {
                status = 'taken';
                message = 'Publication exists on Substack';
              } else if (probe.status === 404) {
                status = 'available';
                message = 'Available to claim on Substack';
              }
            } catch {
              status = 'shield_protected';
              message = 'Direct verification required';
            }
          }

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.end(JSON.stringify({ platform, username, status, message, statusCode }));
        } catch (err: unknown) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: String(err) }));
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), platformCheckPlugin()],
});
