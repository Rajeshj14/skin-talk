/**
 * The SkinTalk Clinic — website leads → Google Sheet
 *
 * SETUP
 * 1. Open your Google Sheet → Extensions → Apps Script.
 * 2. Delete any code there, paste this whole file, and click Save.
 * 3. Deploy → New deployment → type "Web app"
 *      - Execute as: Me
 *      - Who has access: Anyone
 *    → Deploy → copy the Web app URL (ends with /exec).
 * 4. In the Next.js project, add to `.env.local`:
 *      GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/XXXX/exec
 *    and restart `npm run dev` (or redeploy on your host).
 *
 * If you change this script later: Deploy → Manage deployments → Edit (pencil)
 * → Version: "New version" → Deploy. (The URL stays the same.)
 */

var SHEET_NAME = 'The Skin Talk';
var FORM_NAME = 'The Skin Talk Form';
var SOURCE = 'Skin Talk Clinic';

var HEADERS = [
  'Timestamp',
  'Form Name',
  'Source',
  'Name',
  'Phone',
  'Email',
  'Concern',
  'Preferred Time',
  'Location',
  'Page URL',
  'TeleCRM Status',
];

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    var header = sheet.getRange(1, 1, 1, HEADERS.length);
    header.setFontWeight('bold').setBackground('#012B2A').setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);

    var data = {};
    if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    }

    if (!data.name || !data.phone) {
      return json_({ success: false, error: 'Name and phone are required' });
    }

    var sheet = getSheet_();
    sheet.appendRow([
      data.timestamp || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      data.formName || FORM_NAME,
      data.source || SOURCE,
      data.name || '',
      // leading apostrophe keeps phone numbers as text (no scientific notation / lost +91)
      "'" + (data.phone || ''),
      data.email || '',
      data.concern || '',
      data.preferredTime || '',
      data.location || '',
      data.pageUrl || data.url || '',
      data.telecrm || '',
    ]);

    return json_({ success: true });
  } catch (err) {
    return json_({ success: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (ignore) {}
  }
}

// Open the Web app URL in a browser to check the deployment is live.
function doGet() {
  getSheet_();
  return json_({ success: true, message: 'The Skin Talk sheet endpoint is running', sheet: SHEET_NAME });
}
