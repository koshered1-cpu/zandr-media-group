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

router.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'zandr-media-group-api', timestamp: new Date().toISOString() });
});

router.post('/inquiries', inquiryLimiter, (req, res) => {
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

  return res.status(201).json({
    ok: true,
    id: record.id,
    summary: `Thanks, ${record.name}. Your ${record.scope} brief (${record.timeline}) has been logged for Zevi & Rivka at Zandr Media Group.`
  });
});

// Admin-only endpoint protected by timing-safe X-Admin-Token comparison
router.get('/inquiries', (req, res) => {
  const expected = process.env.ADMIN_TOKEN;
  const provided = req.get('X-Admin-Token') || '';
  if (!expected || provided.length !== expected.length) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const match = crypto.timingSafeEqual(Buffer.from(provided), Buffer.from(expected));
  if (!match) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  return res.json({ count: inquiries.length, inquiries });
});

// Server-side interactive demo endpoints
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
