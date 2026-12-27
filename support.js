'use strict';
// Support chat: tickets + feedback with photo/video, replies from the admin. Web version only (the app hides it).
// Admin = the account named in ADMIN_EMAIL whose password hash equals ADMIN_H. Set both on Render; with no ADMIN_H the admin console stays closed.
// (No password or hash is stored in this file.)
const crypto = require('crypto');
const MAXATT = 12 * 1024 * 1024;                 // 12 MB per upload (base64 JSON body is ~4/3 of that)
const TYPES = { ticket: 'Ticket', feedback: 'Feedback', other: 'Other' };
const OKMIME = /^(image\/(jpeg|png|webp|gif)|video\/(mp4|webm|quicktime|3gpp))$/;

function makeSupport(users, tickets, atts, env, opt = {}) {
  const now = opt.now || (() => Date.now());
  const adminEmail = String(env.ADMIN_EMAIL || 'vasukgp856@gmail.com').toLowerCase();
  const adminH = String(env.ADMIN_H || '');   // set ADMIN_H on Render = sha256("ed:"+password); empty = admin console disabled
  const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
  const scrypt = (h, salt) => new Promise((ok, no) => crypto.scrypt(h, salt, 32, (e, k) => e ? no(e) : ok(k.toString('hex'))));
  const isAdmin = (key, h) => !!adminH && key === adminEmail && same(h, adminH);
  async function who(key, h) {                   // 'admin' | 'user' | null
    if (key.length < 5 || !/^[0-9a-f]{64}$/.test(h)) return null;
    if (isAdmin(key, h)) return 'admin';
    const d = await users.findOne({ _id: key }); if (!d || !d.salt || !d.ph) return null;
    const a = Buffer.from(await scrypt(h, d.salt), 'hex'), c = Buffer.from(d.ph, 'hex');
    return a.length === c.length && crypto.timingSafeEqual(a, c) ? 'user' : null;
  }
  const num = async () => {                      // unique, easy to read: TK-251220-7K3QF
    for (let i = 0; i < 8; i++) {
      const d = new Date(now()), p = n => String(n).padStart(2, '0');
      const id = 'TK-' + String(d.getUTCFullYear()).slice(2) + p(d.getUTCMonth() + 1) + p(d.getUTCDate()) + '-' + crypto.randomBytes(4).toString('hex').slice(0, 5).toUpperCase().replace(/[01OI]/g, c => 'ABCD'[(c.charCodeAt(0)) % 4]);
      if (!(await tickets.findOne({ _id: id }))) return id;
    }
    throw new Error('ticket id');
  };
  const clip = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').slice(0, n);
  const pub = (t, admin) => ({ id: t._id, type: t.type, status: t.status, text: t.text, who: admin ? t.key : undefined, name: admin ? t.name : undefined, team: t.team || 'Developers', created: t.created, updated: t.updated, att: (t.att || []).map(a => ({ id: a.id, name: a.name, mime: a.mime, size: a.size })), msgs: t.msgs || [], transcript: admin ? (t.transcript || []) : undefined, unread: admin ? !!t.unreadAdmin : !!t.unreadUser });

  return async function handle(req, res, send, ip) {
    if (req.method === 'OPTIONS') return send(res, 204, {});
    if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
    let raw = '', size = 0;
    for await (const c of req) { size += c.length; if (size > MAXATT * 1.4 + 20000) return send(res, 413, { error: 'That file is too big. Photos up to 12 MB or short videos up to 12 MB.' }); raw += c; }
    let b; try { b = JSON.parse(raw || '{}'); } catch (_) { return send(res, 400, { error: 'Bad request' }); }
    const key = clip(b.key, 120).toLowerCase(), h = String(b.h || '');
    const role = await who(key, h); if (!role) return send(res, 401, { error: 'Please log in again.' });
    const url = req.url.split('?')[0];
    const admin = role === 'admin';

    if (url === '/support/whoami') return send(res, 200, { ok: 1, admin });

    if (url === '/support/new') {                // user raises a ticket / feedback / other
      const type = TYPES[b.type] ? b.type : 'other', text = clip(b.text, 3000).trim();
      if (text.length < 3) return send(res, 400, { error: 'Please describe your message.' });
      const since = now() - 24 * 3600e3;
      if (!admin && (await tickets.countDocuments({ key, created: { $gte: since } })) >= 10) return send(res, 429, { error: 'You have sent many messages today. Please wait for a reply.' });
      const id = await num(), t = now(), att = [];
      for (const a of (Array.isArray(b.att) ? b.att : []).slice(0, 3)) {
        const mime = clip(a.mime, 40), data = String(a.data || '');
        if (!OKMIME.test(mime) || !/^[A-Za-z0-9+/=]+$/.test(data)) return send(res, 400, { error: 'Only photos and videos can be attached.' });
        const buf = Buffer.from(data, 'base64'); if (buf.length > MAXATT) return send(res, 413, { error: 'That file is too big (12 MB max).' });
        const aid = id + '-' + (att.length + 1);
        await atts.updateOne({ _id: aid }, { $set: { ticket: id, mime, name: clip(a.name || 'file', 80), size: buf.length, data: buf } }, { upsert: true });
        att.push({ id: aid, name: clip(a.name || 'file', 80), mime, size: buf.length });
      }
      const transcript = (Array.isArray(b.chat) ? b.chat : []).slice(0, 40).map(m => ({ from: m.from === 'user' ? 'user' : 'bot', text: clip(m.text, 400), at: +m.at || t }));
      const doc = { _id: id, team: 'Developers', key, name: clip(b.name, 60), type, status: 'open', text, att, msgs: [], transcript, created: t, updated: t, unreadAdmin: true, unreadUser: false };
      await tickets.insertOne(doc);
      return send(res, 200, { ok: 1, ticket: pub(doc, false) });
    }

    if (url === '/support/mine') {               // my tickets with replies
      const L = await tickets.find({ key }).sort({ updated: -1 }).limit(50).toArray();
      return send(res, 200, { ok: 1, tickets: L.map(t => pub(t, false)) });
    }

    if (url === '/support/seen') {               // user opened their ticket
      const id = clip(b.id, 30); await tickets.updateOne({ _id: id, key }, { $set: { unreadUser: false } }); return send(res, 200, { ok: 1 });
    }

    if (url === '/support/say') {                // follow-up message from the owner, or the admin's reply
      const id = clip(b.id, 30), text = clip(b.text, 3000).trim(); if (!text) return send(res, 400, { error: 'Type a message first.' });
      const t = await tickets.findOne({ _id: id }); if (!t || (!admin && t.key !== key)) return send(res, 404, { error: 'Ticket not found' });
      const m = { from: admin ? 'admin' : 'user', text, at: now() };
      const set = admin ? { updated: now(), unreadUser: true, unreadAdmin: false, status: ['open', 'answered', 'closed'].includes(b.status) ? b.status : 'answered' } : { updated: now(), unreadAdmin: true, status: 'open' };
      await tickets.updateOne({ _id: id }, { $push: { msgs: m }, $set: set });
      return send(res, 200, { ok: 1, ticket: pub(await tickets.findOne({ _id: id }), admin) });
    }

    if (url === '/support/file') {               // an attachment (owner or admin)
      const a = await atts.findOne({ _id: clip(b.id, 40) }); if (!a) return send(res, 404, { error: 'Not found' });
      const t = await tickets.findOne({ _id: a.ticket }); if (!t || (!admin && t.key !== key)) return send(res, 404, { error: 'Not found' });
      return send(res, 200, { ok: 1, mime: a.mime, name: a.name, data: (Buffer.isBuffer(a.data) ? a.data : Buffer.from(a.data.buffer || a.data)).toString('base64') });
    }

    // ---- admin only below ----
    if (!admin) return send(res, 403, { error: 'Admin only' });

    if (url === '/support/admin/list') {
      const q = ['open', 'answered', 'closed'].includes(b.status) ? { status: b.status } : {};
      if (b.q) { const n = clip(b.q, 40).toUpperCase(); const one = await tickets.findOne({ _id: n }); if (one) return send(res, 200, { ok: 1, tickets: [pub(one, true)], counts: {} }); }
      const L = await tickets.find(q).sort({ updated: -1 }).limit(100).toArray();
      const counts = { open: await tickets.countDocuments({ status: 'open' }), answered: await tickets.countDocuments({ status: 'answered' }), closed: await tickets.countDocuments({ status: 'closed' }) };
      return send(res, 200, { ok: 1, tickets: L.map(t => pub(t, true)), counts });
    }
    if (url === '/support/admin/get') {
      const t = await tickets.findOne({ _id: clip(b.id, 30).toUpperCase() }); if (!t) return send(res, 404, { error: 'No ticket with that number' });
      await tickets.updateOne({ _id: t._id }, { $set: { unreadAdmin: false } }); return send(res, 200, { ok: 1, ticket: pub(t, true) });
    }
    if (url === '/support/admin/status') {
      const s = ['open', 'answered', 'closed'].includes(b.status) ? b.status : null; if (!s) return send(res, 400, { error: 'Bad status' });
      await tickets.updateOne({ _id: clip(b.id, 30) }, { $set: { status: s, updated: now() } }); return send(res, 200, { ok: 1 });
    }
    return send(res, 404, { error: 'Not found' });
  };
}

// tiny in-memory collection (tests, or when no database is attached)
function memCol() {
  const m = new Map();
  const match = (d, q) => Object.entries(q).every(([k, v]) => v && typeof v === 'object' && '$gte' in v ? d[k] >= v.$gte : d[k] === v);
  const cur = a => ({ sort(o) { const [k, dir] = Object.entries(o)[0]; a.sort((x, y) => (x[k] - y[k]) * dir); return this; }, limit(n) { a = a.slice(0, n); return this; }, toArray: async () => a });
  return {
    findOne: async q => [...m.values()].find(d => match(d, q)) || null,
    find: q => cur([...m.values()].filter(d => match(d, q))),
    countDocuments: async q => [...m.values()].filter(d => match(d, q || {})).length,
    insertOne: async d => { m.set(d._id, d); },
    updateOne: async (q, u, o) => { let d = [...m.values()].find(x => match(x, q)); if (!d) { if (!(o && o.upsert)) return; d = { _id: q._id }; m.set(d._id, d); } Object.assign(d, u.$set || {}); for (const [k, v] of Object.entries(u.$push || {})) (d[k] = d[k] || []).push(v); }
  };
}
module.exports = { makeSupport, memCol };
