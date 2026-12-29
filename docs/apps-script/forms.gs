/**
 * KRML website forms → email.
 *
 * One Google Apps Script web app for the five forms on krml.com:
 *   general_contact (/contact/)    → krml@krml.com
 *   session_pitch   (/community/)  → craig@krml.com
 *   news_tip        (/community/)  → craig@krml.com
 *   session_inquiry (/watch/)      → craig@krml.com
 *   partner_contact (/partners/)   → salesteam@krml.com
 *
 * The site POSTs {"form": "<type>", "fields": {...}} as text/plain (no CORS preflight).
 * The recipient and the subject are chosen here from the form type, never from the request.
 * Messages are emailed and nothing else: they are not stored or logged anywhere.
 * The only thing kept is a count of emails sent today (for the daily cap).
 *
 * To change it: paste this whole file into the project, save, then Deploy → Manage deployments →
 * Edit → Version: New version → Deploy. That keeps the address in FORM_ENDPOINT in data.js.
 * "New deployment" would make a new address. Execute as: Me, Who has access: Anyone.
 */

var DAILY_CAP = 100;           // emails per day, all forms together
var MAX_BODY_CHARS = 20000;    // whole request
var TIMEZONE = 'America/Los_Angeles';

var FORMS = {
  general_contact: {
    to: 'krml@krml.com',
    subject: 'New contact message',
    title: 'Contact message',
    leadField: 'name',
    replyToField: 'email',
    fields: [
      { name: 'name', label: 'Name', required: true, max: 200 },
      { name: 'email', label: 'Email', required: true, max: 254, email: true },
      { name: 'phone', label: 'Phone (optional)', max: 40 },
      { name: 'message', label: 'Message', required: true, max: 5000, multiline: true }
    ]
  },
  session_pitch: {
    to: 'craig@krml.com',
    subject: 'New session pitch',
    title: 'Session pitch',
    leadField: 'artist',
    replyToField: 'email',
    fields: [
      { name: 'artist', label: 'Artist / band name', required: true, max: 200 },
      { name: 'genre', label: 'Genre / style', max: 200 },
      { name: 'music_link', label: 'Music / press link', required: true, max: 500, url: true },
      { name: 'connection', label: 'Monterey Bay connection', max: 500 },
      { name: 'message', label: 'Why KRML?', max: 5000, multiline: true },
      { name: 'email', label: 'Email', required: true, max: 254, email: true }
    ]
  },
  news_tip: {
    to: 'craig@krml.com',
    subject: 'New news tip',
    title: 'News tip',
    leadField: 'headline',
    replyToField: 'email',
    fields: [
      { name: 'headline', label: "What's happening?", required: true, max: 200 },
      { name: 'detail', label: 'More detail', max: 5000, multiline: true },
      { name: 'link', label: 'Link', max: 500, url: true },
      { name: 'email', label: 'Email (optional)', max: 254, email: true }
    ]
  },
  session_inquiry: {
    to: 'craig@krml.com',
    subject: 'New session inquiry',
    title: 'Session inquiry',
    leadField: 'artist',
    replyToField: 'email',
    fields: [
      { name: 'artist', label: 'Artist or band name', required: true, max: 200 },
      { name: 'music_link', label: 'Music link', max: 500, url: true },
      { name: 'message', label: 'About the project', max: 5000, multiline: true },
      { name: 'email', label: 'Email', required: true, max: 254, email: true }
    ]
  },
  partner_contact: {
    to: 'salesteam@krml.com',
    subject: 'New partner inquiry',
    title: 'Partner inquiry',
    leadField: 'name',
    replyToField: 'email',
    fields: [
      { name: 'name', label: 'Name', required: true, max: 200 },
      { name: 'company', label: 'Company', max: 200 },
      { name: 'email', label: 'Email', required: true, max: 254, email: true },
      { name: 'partnership_type', label: 'Partnership type', max: 100 },
      { name: 'message', label: 'What are you trying to do?', max: 5000, multiline: true }
    ]
  }
};

// Hidden field that people never see; bots fill it in.
var TRAP_FIELD = 'website';

var EMAIL_RE = /^[^\s@<>()\[\],;:"\\]+@[^\s@<>()\[\],;:"\\]+\.[A-Za-z]{2,}$/;
var URL_RE = /^https?:\/\/\S+$/i;
var CONTROL_RE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g;
var LINE_BREAKS_RE = new RegExp('[\\r\\n' + String.fromCharCode(0x2028, 0x2029) + ']+', 'g');

function doPost(e) {
  try {
    var raw = e && e.postData && typeof e.postData.contents === 'string' ? e.postData.contents : '';
    if (!raw || raw.length > MAX_BODY_CHARS) return reply_(false, 'invalid');

    var data;
    try { data = JSON.parse(raw); } catch (parseError) { return reply_(false, 'invalid'); }
    if (!data || typeof data !== 'object') return reply_(false, 'invalid');

    var type = typeof data.form === 'string' ? data.form : '';
    if (!Object.prototype.hasOwnProperty.call(FORMS, type)) return reply_(false, 'unknown_form');
    var spec = FORMS[type];
    var input = data.fields && typeof data.fields === 'object' ? data.fields : {};

    // Trap filled in: drop the message, but answer like a success so bots learn nothing.
    if (clean_(input[TRAP_FIELD])) return reply_(true);

    var values = {};
    for (var i = 0; i < spec.fields.length; i++) {
      var f = spec.fields[i];
      var v = clean_(input[f.name]);
      if (!f.multiline) v = oneLine_(v);
      if (f.required && !v) return reply_(false, 'missing_' + f.name);
      if (v.length > f.max) return reply_(false, 'too_long_' + f.name);
      if (v && f.email && !EMAIL_RE.test(v)) return reply_(false, 'bad_email');
      if (v && f.url && !URL_RE.test(v)) return reply_(false, 'bad_url');
      values[f.name] = v;
    }

    if (!takeFromDailyCap_()) return reply_(false, 'daily_cap');

    // The subject is always the same for a form. What the visitor wrote goes in the body only.
    var lines = [spec.title + ': ' + values[spec.leadField], '', 'Sent from the form on krml.com.', ''];
    for (var j = 0; j < spec.fields.length; j++) {
      var field = spec.fields[j];
      var value = values[field.name] || '(blank)';
      lines.push(field.multiline ? field.label + ':\n' + value + '\n' : field.label + ': ' + value);
    }
    lines.push('', 'Reply to this email to answer the sender (when they gave an address).');

    var message = { to: spec.to, subject: spec.subject, body: lines.join('\n'), name: 'KRML website' };
    var replyTo = oneLine_(values[spec.replyToField]);
    if (replyTo && EMAIL_RE.test(replyTo)) message.replyTo = replyTo;

    MailApp.sendEmail(message);
    return reply_(true);
  } catch (err) {
    // Deliberately not logged: the error could include what the visitor wrote.
    return reply_(false, 'server_error');
  }
}

// Opening the URL in a browser gets a short JSON note instead of an error page.
function doGet() {
  return reply_(false, 'post_only');
}

function clean_(value) {
  if (value === null || value === undefined || typeof value === 'object') return '';
  return String(value).replace(/\r\n?/g, '\n').replace(CONTROL_RE, '').trim();
}

// Strips line breaks: used for single-line fields and reply-to.
function oneLine_(value) {
  return String(value || '').replace(LINE_BREAKS_RE, ' ').trim();
}

// Counts emails per Pacific day in Script Properties (a number only, no content).
function takeFromDailyCap_() {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var props = PropertiesService.getScriptProperties();
    var key = 'sent_' + Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd');
    var all = props.getProperties();
    Object.keys(all).forEach(function (k) {
      if (k.indexOf('sent_') === 0 && k !== key) props.deleteProperty(k);
    });
    var count = parseInt(all[key] || '0', 10);
    if (count >= DAILY_CAP || MailApp.getRemainingDailyQuota() < 1) return false;
    props.setProperty(key, String(count + 1));
    return true;
  } finally {
    lock.releaseLock();
  }
}

function reply_(ok, error) {
  var body = ok ? { ok: true } : { ok: false, error: error || 'error' };
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
