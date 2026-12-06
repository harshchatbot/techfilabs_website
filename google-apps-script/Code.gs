/**
 * Fi -> Google Sheets bridge for techfilabs.com. Free: runs on your Google account.
 *
 * Writes three tabs in the spreadsheet this script is bound to:
 *   Leads          one row per enquiry (from Fi or the contact form)
 *   Calls          one row per call request, plus a Google Calendar invite when an email is given
 *   Conversations  one row per chat session, updated on every turn (what visitors asked)
 *
 * The same script also serves Fi on thetechnologyfiction.com: requests with
 * site: "ttf" go to TTF Leads, TTF Calls and TTF Conversations (created on first use).
 *
 * Setup (5 minutes):
 *   1. Create a Google Sheet, then Extensions > Apps Script. Paste this file and appsscript.json.
 *   2. Project Settings > Script properties: add
 *        SECRET        a long random string (same value as SHEETS_WEBHOOK_SECRET on the website)
 *        NOTIFY_EMAIL  where new-lead alerts go (optional)
 *   3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 *      Copy the /exec URL into SHEETS_WEBHOOK_URL on the website.
 */

const TABS = {
  Leads: ['Received (IST)', 'Source', 'Session', 'Name', 'Email', 'Phone', 'Company', 'Need', 'Details', 'Timeline', 'Page', 'Status'],
  Calls: ['Received (IST)', 'Session', 'Slot (IST)', 'Name', 'Email', 'Phone', 'Topic', 'Calendar invite', 'Status'],
  Conversations: ['Started (IST)', 'Session', 'Last message (IST)', 'Turns', 'Visitor questions', 'Transcript', 'Page'],
};
// Same columns for The Technology Fiction tabs.
TABS['TTF Leads'] = TABS.Leads;
TABS['TTF Calls'] = TABS.Calls;
TABS['TTF Conversations'] = TABS.Conversations;
const SITES = {
  techfi: { prefix: '', brand: 'TechFi Labs', domain: 'techfilabs.com' },
  ttf: { prefix: 'TTF ', brand: 'The Technology Fiction', domain: 'thetechnologyfiction.com' },
};
function site(b) { return SITES[b.site] || SITES.techfi; }

const SLOT_HOURS = [11, 12, 15, 16, 17]; // IST start hours offered to visitors
const SLOT_MIN = 20;

function doPost(e) {
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json({ ok: false, error: 'bad_json' }); }
  const secret = PropertiesService.getScriptProperties().getProperty('SECRET');
  if (!secret || body.secret !== secret) return json({ ok: false, error: 'unauthorised' });

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return json({ ok: false, error: 'busy' });
  try {
    switch (body.action) {
      case 'lead': return json(saveLead(body));
      case 'slots': return json({ ok: true, slots: freeSlots(Number(body.days) || 7) });
      case 'call': return json(saveCall(body));
      case 'conversation': return json(saveConversation(body));
      default: return json({ ok: false, error: 'unknown_action' });
    }
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: 'server_error' });
  } finally {
    lock.releaseLock();
  }
}

function saveLead(b) {
  tab(site(b).prefix + 'Leads').appendRow([now(), b.source, b.sessionId, b.name, b.email, b.phone, b.company, b.need, b.details, b.timeline, b.page, 'New'].map(cell));
  notify((site(b).prefix ? '[TTF] ' : '') + 'New lead: ' + (b.name || b.email || b.phone || 'visitor'),
    ['Need: ' + (b.need || ''), 'Details: ' + (b.details || ''), 'Email: ' + (b.email || ''), 'Phone: ' + (b.phone || ''), 'Company: ' + (b.company || '')].join('\n'));
  return { ok: true };
}

function saveCall(b) {
  const start = new Date(b.start);
  if (isNaN(start)) return { ok: false, error: 'bad_time' };
  const end = new Date(start.getTime() + SLOT_MIN * 60000);
  const cal = CalendarApp.getDefaultCalendar();
  if (cal.getEvents(start, end).length) return { ok: false, error: 'slot_taken' };
  let invited = false;
  // Always block the time on your calendar; invite the visitor only when they gave an email.
  const opts = { description: ['Booked by Fi on ' + site(b).domain, 'Topic: ' + (b.topic || ''), 'Phone: ' + (b.phone || ''), 'Session: ' + b.sessionId].join('\n') };
  if (b.email) { opts.guests = String(b.email); opts.sendInvites = true; invited = true; }
  cal.createEvent(site(b).brand + ' intro call: ' + (b.name || 'visitor'), start, end, opts);
  tab(site(b).prefix + 'Calls').appendRow([now(), b.sessionId, fmt(start), b.name, b.email, b.phone, b.topic, invited ? 'Sent' : 'No email', 'Requested'].map(cell));
  notify((site(b).prefix ? '[TTF] ' : '') + 'Call requested: ' + fmt(start), (b.name || '') + ' ' + (b.email || '') + ' ' + (b.phone || '') + '\nTopic: ' + (b.topic || ''));
  return { ok: true, invited: invited };
}

function saveConversation(b) {
  const sh = tab(site(b).prefix + 'Conversations');
  const queries = (b.queries || []).map(String);
  const row = [null, b.sessionId, now(), queries.length, queries.join('\n'), String(b.transcript || '').slice(0, 45000), b.page];
  const hit = sh.getRange('B:B').createTextFinder(String(b.sessionId)).matchEntireCell(true).findNext();
  if (hit) {
    row[0] = sh.getRange(hit.getRow(), 1).getValue();
    sh.getRange(hit.getRow(), 1, 1, row.length).setValues([row.map(cell)]);
  } else {
    row[0] = now();
    sh.appendRow(row.map(cell));
  }
  return { ok: true };
}

function freeSlots(days) {
  const cal = CalendarApp.getDefaultCalendar();
  const out = [];
  const d = new Date();
  const earliest = new Date(d.getTime() + 60 * 60000); // same-day slots allowed, at least 1 hour ahead
  for (let i = 0; i <= days + 4 && out.length < 8; i++) {
    const day = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
    const wd = day.getDay();
    if (wd === 0 || wd === 6) continue;
    const events = cal.getEventsForDay(day);
    for (const h of SLOT_HOURS) {
      const s = new Date(day.getFullYear(), day.getMonth(), day.getDate(), h, 0);
      const e = new Date(s.getTime() + SLOT_MIN * 60000);
      if (s < earliest) continue;
      const busy = events.some(ev => ev.getStartTime() < e && ev.getEndTime() > s);
      if (!busy) out.push(s.toISOString());
      if (out.length >= 8) break;
    }
  }
  return out;
}

// ---- helpers ----
function tab(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(TABS[name]);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, TABS[name].length).setFontWeight('bold');
  }
  return sh;
}
// Stops "formula injection": a visitor typing =IMPORTXML(...) is stored as text.
function cell(v) {
  if (v === undefined || v === null) return '';
  const s = String(v).slice(0, 45000);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}
function now() { return Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm'); }
function fmt(d) { return Utilities.formatDate(d, 'Asia/Kolkata', 'EEE d MMM, HH:mm'); }
function notify(subject, text) {
  const to = PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL');
  if (to) MailApp.sendEmail(to, '[Fi] ' + subject, text);
}
function json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
