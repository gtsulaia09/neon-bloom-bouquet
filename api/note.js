import crypto from 'node:crypto';
import { get, put } from '@vercel/blob';

const NOTE_PATH = 'bouquet-note.json';
const DEFAULT_NOTE = {
  to: 'FOR YOU',
  msg: 'In a universe of endless code and starlight, you are my favorite signal — every bloom lights up for you.'
};

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ''), 'utf8');
  const bufB = Buffer.from(String(b || ''), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'GET') {
    try {
      const result = await get(NOTE_PATH, { access: 'public', useCache: false });
      if (result && result.statusCode === 200 && result.stream) {
        const text = await new Response(result.stream).text();
        const data = JSON.parse(text);
        return res.status(200).json({
          to: typeof data.to === 'string' && data.to.trim() ? data.to.trim() : DEFAULT_NOTE.to,
          msg: typeof data.msg === 'string' && data.msg.trim() ? data.msg.trim() : DEFAULT_NOTE.msg
        });
      }
      return res.status(200).json(DEFAULT_NOTE);
    } catch (err) {
      return res.status(200).json(DEFAULT_NOTE);
    }
  }

  if (req.method === 'POST') {
    const adminPasscode = process.env.ADMIN_PASSCODE;
    if (!adminPasscode) {
      return res.status(503).json({ error: 'Admin passcode is not configured on the server.' });
    }

    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        return res.status(400).json({ error: 'Invalid JSON payload.' });
      }
    }

    const { to, msg, passcode } = body || {};
    if (!passcode || !safeEqual(passcode, adminPasscode)) {
      return res.status(401).json({ error: 'Invalid passcode. Only the owner can edit this note.' });
    }

    const cleanTo = String(to || '').trim().slice(0, 48) || DEFAULT_NOTE.to;
    const cleanMsg = String(msg || '').trim().slice(0, 200) || DEFAULT_NOTE.msg;

    try {
      await put(
        NOTE_PATH,
        JSON.stringify({ to: cleanTo, msg: cleanMsg, updatedAt: Date.now() }),
        {
          access: 'public',
          allowOverwrite: true,
          addRandomSuffix: false,
          contentType: 'application/json'
        }
      );
      return res.status(200).json({ ok: true, to: cleanTo, msg: cleanMsg });
    } catch (err) {
      return res.status(500).json({ error: 'Failed to save note to storage.' });
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method not allowed.' });
}
