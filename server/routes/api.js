import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import crypto from 'node:crypto';

const router = Router();
const inquiries = [];

const inquiryLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Inquiry limit reached. Please try again in an hour.' }
});

function sanitizeText(val, maxLen = 500) {
  if (typeof val !== 'string') return '';
  return val.replace(/[<>]/g, '').trim().slice(0, maxLen);
}

function escapeHtml(val) {
  return String(val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'zandr-media-group-api',
    emailConfigured: Boolean(process.env.RESEND_API_KEY),
    timestamp: new Date().toISOString()
  });
});

router.post('/inquiries', inquiryLimiter, async (req, res) => {
  const name = sanitizeText(req.body?.name, 100);
  const email = sanitizeText(req.body?.email, 160);
  const scope = sanitizeText(req.body?.scope, 100);
  const timeline = sanitizeText(req.body?.timeline, 80);
  const message = sanitizeText(req.body?.message, 1500);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!name || !emailRegex.test(email) || !message) {
    return res.status(400).json({ error: 'Please provide a valid name, email, and project brief.' });
  }

  const record = {
    id: crypto.randomUUID(),
    name,
    email,
    scope: scope || 'Full-Stack Web App',
    timeline: timeline || 'Flexible',
    message,
    createdAt: new Date().toISOString()
  };

  inquiries.push(record);

  const apiKey = process.env.RESEND_API_KEY;
  const notifyTo = process.env.NOTIFY_EMAIL || 'zeviandrivka@gmail.com';
  let emailed = false;

  if (apiKey) {
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          from: 'Zandr Media Group <onboarding@resend.dev>',
          to: [notifyTo],
          reply_to: record.email,
          subject: `New Inquiry: ${record.scope} — ${record.name}`,
          text: `Name: ${record.name}\nEmail: ${record.email}\nScope: ${record.scope}\nTimeline: ${record.timeline}\n\n${record.message}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; color: #0f172a;">
              <h2 style="margin-bottom: 8px; color: #1d4ed8;">New Zandr Media Group Inquiry</h2>
              <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(record.name)}</p>
              <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(record.email)}</p>
              <p style="margin: 4px 0;"><strong>Scope:</strong> ${escapeHtml(record.scope)}</p>
              <p style="margin: 4px 0;"><strong>Timeline:</strong> ${escapeHtml(record.timeline)}</p>
              <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
              <p style="white-space: pre-wrap; margin-top: 6px;">${escapeHtml(record.message)}</p>
            </div>
          `
        })
      });
      emailed = r.ok;
      if (!r.ok) {
        console.error('Resend error:', r.status, await r.text());
      }
    } catch (err) {
      console.error('Failed to send inquiry email:', err.message);
    }
  }

  return res.status(201).json({
    ok: true,
    id: record.id,
    emailed,
    summary: `Thanks, ${record.name}. Your ${record.scope} brief (${record.timeline}) has been logged for Zevi & Rivka at Zandr Media Group.`
  });
});

router.get('/inquiries', (req, res) => {
  const expected = process.env.ADMIN_TOKEN;
  const provided = req.get('X-Admin-Token') || '';
  if (!expected || provided.length !== expected.length) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const match = crypto.timingSafeEqual(Buffer.from(provided), Buffer.from(expected));
  if (!match) return res.status(401).json({ error: 'Unauthorized' });
  return res.json({ count: inquiries.length, inquiries });
});

router.post('/demo/koshered', (req, res) => {
  const topic = sanitizeText(req.body?.topic, 40);
  const responses = {
    castiron: {
      stage1: 'Matched KosherEd Drive Chabura: "Pre-Seasoned Cast Iron Skillets (Metzius & Tevila/Kashering)"',
      stage2: 'Cross-referenced 8 agencies (OU, OK, cRc, KOF-K, Star-K, COR, MK, KF) via parallel Serper queries.',
      body: 'Factory pre-seasoning typically uses soy or vegetable oil polymerized onto raw iron. KosherEd presents both sides of the halachic discussion—when libun kal vs. hagalah suffices—so consumers can ask their Rav with full technical clarity.'
    },
    strawberries: {
      stage1: 'Matched KosherEd Drive Chabura: "Bodek & Bedikas Tolaim — Strawberries (Yoreh De\'ah 84:8)"',
      stage2: 'Cross-referenced OU, Star-K, and cRc produce inspection protocols.',
      body: 'Presents the metzius of thrips/mites on strawberry achenes alongside differing agency protocols (agitation washing vs. peeling/blending) without arbitrating between poskim.'
    },
    sherry: {
      stage1: 'Matched KosherEd Drive Chabura: "Stam Yaynam & Sherry-Cask Finished Spirits"',
      stage2: 'Cross-referenced OU, OK, Star-K, and cRc liquor advisories.',
      body: 'Outlines the technical barrel-reconditioning process and key halachic variables (batul b\'shishim, nosein ta\'am lifgam, and agency-specific guidelines) for Asei Lecha Rav.'
    }
  };
  return res.json(responses[topic] || responses.castiron);
});

router.post('/demo/corridor', (req, res) => {
  const route = sanitizeText(req.body?.route, 40) || 'JFK → TLV';
  const day = sanitizeText(req.body?.day, 40) || 'Thursday Night';
  const risk = day.includes('Friday');
  return res.json({
    route,
    day,
    status: risk ? 'CONFLICT_RISK' : 'CLEAR',
    message: risk
      ? `Shabbos Window Alert (${route}): ${day} arrivals risk landing after candle-lighting. Cron alert filter holds for clear windows.`
      : `Observant Window Verified (${route}): ${day} clears Shabbos & Yom Tov buffers. Fare watcher armed via nodemailer.`
  });
});

export default router;
