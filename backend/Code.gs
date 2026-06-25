/**
 * AI in Graduate Hiring — lightweight response store for a GitHub Pages survey.
 *
 * SETUP
 * 1. Create a Google Sheet owned by the research team.
 * 2. Paste its ID below.
 * 3. Optionally restrict ALLOWED_ORIGINS after the GitHub Pages URL is known.
 * 4. Deploy this Apps Script project as a web app, executing as the owner and
 *    allowing access to anyone who may complete the survey.
 * 5. Paste the deployed /exec URL into docs/config.js.
 *
 * This endpoint does not intentionally record IP addresses. Google may retain
 * service logs under the institution's Google Workspace configuration; confirm
 * the final arrangement with the project data controller before fieldwork.
 */

const SPREADSHEET_ID = 'REPLACE_WITH_GOOGLE_SHEET_ID';

// Leave empty during setup. For production, use the exact GitHub Pages origin,
// for example: ['https://your-account.github.io']
const ALLOWED_ORIGINS = [];

const SHEETS = Object.freeze({
  MAIN: 'MainResponses',
  ORGANISATIONS: 'OrganisationIdentifiers',
  FOLLOW_UP: 'FollowUp'
});

const MAX_PAYLOAD_CHARS = 500000;
const RESPONSE_SOURCE = 'mdx-ai-graduate-hiring-survey';

function doGet() {
  return HtmlService.createHtmlOutput(
    '<!doctype html><html><body><p>AI in Graduate Hiring response endpoint is running.</p></body></html>'
  ).setTitle('Survey endpoint');
}

function doPost(e) {
  let submissionNonce = '';
  try {
    if (!e || !e.parameter) throw new Error('Missing request parameters.');
    if (String(e.parameter.website || '').trim()) {
      return responseHtml_({ ok: false, message: 'Submission rejected.' });
    }

    const raw = String(e.parameter.payload || '');
    if (!raw) throw new Error('Missing payload.');
    if (raw.length > MAX_PAYLOAD_CHARS) throw new Error('Payload exceeds the configured size limit.');

    const payload = JSON.parse(raw);
    submissionNonce = String(payload.submissionNonce || '').slice(0, 120);
    const requestOrigin = String(payload.origin || e.parameter.origin || '').trim();
    assertOriginAllowed_(requestOrigin);
    assertConfigured_();

    const kind = String(payload.kind || '');
    const data = payload.data;
    if (!data || Object.prototype.toString.call(data) !== '[object Object]') {
      throw new Error('Payload data must be an object.');
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(30000);
    try {
      const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
      const receivedAt = new Date().toISOString();

      if (kind === 'main') {
        const main = sanitiseObject_(data);
        main.server_received_at_utc = receivedAt;

        // Contact fields from the separate follow-up form are never accepted in
        // the analytical main-response row.
        Object.keys(main).forEach(function (key) {
          if (/^H[1-5]_/.test(key) || /email/i.test(key)) delete main[key];
        });

        const responseId = String(main.response_id || '');
        if (!responseId) throw new Error('Main survey response_id is required.');

        const mainSheet = getOrCreateSheet_(ss, SHEETS.MAIN);
        if (!rowExists_(mainSheet, 'response_id', responseId)) {
          appendObject_(mainSheet, main);
        }

        const organisationName = String(payload.organisationName || '').trim();
        if (organisationName) {
          const identifiers = {
            response_id: responseId,
            participant_code: String(main.participant_code || ''),
            organisation_name: organisationName,
            server_received_at_utc: receivedAt
          };
          const orgSheet = getOrCreateSheet_(ss, SHEETS.ORGANISATIONS);
          if (!rowExists_(orgSheet, 'response_id', responseId)) appendObject_(orgSheet, identifiers);
        }

        return responseHtml_({ ok: true, responseId: responseId, submissionNonce: submissionNonce });
      }

      if (kind === 'followup') {
        const followup = sanitiseObject_(data);
        followup.server_received_at_utc = receivedAt;
        appendObject_(getOrCreateSheet_(ss, SHEETS.FOLLOW_UP), followup);
        return responseHtml_({ ok: true, submissionNonce: submissionNonce });
      }

      throw new Error('Unsupported submission kind.');
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    console.error(error);
    return responseHtml_({
      ok: false,
      message: 'The response could not be stored. Please contact the research team if the problem persists.',
      submissionNonce: submissionNonce
    });
  }
}

function assertConfigured_() {
  if (!SPREADSHEET_ID || SPREADSHEET_ID === 'REPLACE_WITH_GOOGLE_SHEET_ID') {
    throw new Error('SPREADSHEET_ID is not configured.');
  }
}

function assertOriginAllowed_(origin) {
  if (!ALLOWED_ORIGINS.length) return;
  if (!origin || ALLOWED_ORIGINS.indexOf(origin) === -1) {
    throw new Error('Origin is not permitted.');
  }
}

function getOrCreateSheet_(ss, name) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/**
 * Appends an object while preserving a stable header row. New variables are
 * added as new columns, which makes the store tolerant of minor instrument
 * revisions while keeping each response in one row.
 */
function appendObject_(sheet, object) {
  const clean = sanitiseObject_(object);
  const keys = Object.keys(clean);
  if (!keys.length) throw new Error('Cannot append an empty object.');

  const lastColumn = sheet.getLastColumn();
  let headers = lastColumn > 0
    ? sheet.getRange(1, 1, 1, lastColumn).getDisplayValues()[0].filter(String)
    : [];

  const newKeys = keys.filter(function (key) { return headers.indexOf(key) === -1; });
  if (!headers.length) {
    headers = keys.slice();
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    formatHeader_(sheet, headers.length);
  } else if (newKeys.length) {
    sheet.getRange(1, headers.length + 1, 1, newKeys.length).setValues([newKeys]);
    headers = headers.concat(newKeys);
    formatHeader_(sheet, headers.length);
  }

  const row = headers.map(function (header) {
    return toSafeCell_(clean[header]);
  });
  sheet.appendRow(row);
}

function formatHeader_(sheet, width) {
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, width)
    .setFontWeight('bold')
    .setBackground('#173b57')
    .setFontColor('#ffffff')
    .setWrap(true);
}

function rowExists_(sheet, headerName, value) {
  if (!value || sheet.getLastRow() < 2 || sheet.getLastColumn() < 1) return false;
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getDisplayValues()[0];
  const index = headers.indexOf(headerName);
  if (index === -1) return false;
  const range = sheet.getRange(2, index + 1, sheet.getLastRow() - 1, 1);
  return Boolean(range.createTextFinder(String(value)).matchEntireCell(true).findNext());
}

function sanitiseObject_(input) {
  const output = {};
  Object.keys(input || {}).forEach(function (key) {
    const safeKey = String(key).replace(/[^A-Za-z0-9_.-]/g, '_').slice(0, 120);
    if (!safeKey) return;
    const value = input[key];
    if (value === undefined || typeof value === 'function') return;
    output[safeKey] = value;
  });
  return output;
}

/** Prevents spreadsheet-formula injection when a respondent begins text with
 * =, +, -, or @. Arrays and objects are stored as JSON strings. */
function toSafeCell_(value) {
  if (value === null || value === undefined) return '';
  let cell = value;
  if (Array.isArray(value) || Object.prototype.toString.call(value) === '[object Object]') {
    cell = JSON.stringify(value);
  }
  if (typeof cell === 'boolean') return cell ? 1 : 0;
  if (typeof cell === 'number') return cell;
  const text = String(cell);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function responseHtml_(message) {
  const json = JSON.stringify({
    source: RESPONSE_SOURCE,
    ok: Boolean(message.ok),
    responseId: message.responseId || '',
    message: message.message || '',
    submissionNonce: message.submissionNonce || ''
  }).replace(/</g, '\\u003c');

  const html = [
    '<!doctype html><html><head><meta charset="utf-8"></head><body>',
    '<script>',
    'window.parent.postMessage(' + json + ', "*");',
    '</script>',
    '</body></html>'
  ].join('');
  return HtmlService.createHtmlOutput(html).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
