/**
 * Google Apps Script handler for ORBIT STUDIO contact & booking enquiries.
 *
 * Setup (2 minutes):
 * 1. Open Google Sheets -> create a new sheet (e.g., "ORBIT STUDIO Enquiries").
 * 2. Click Extensions -> Apps Script, replace everything with this file, and Save.
 * 3. Click Deploy -> New deployment -> Type: Web app
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 4. Copy the Web app URL (ends in /exec) and set it as:
 *      - VITE_GOOGLE_SHEETS_URL in .env.local (for local testing)
 *      - VITE_GOOGLE_SHEETS_URL in Vercel -> Project Settings -> Environment Variables
 */

const HEADERS = [
  'Submitted At',
  'Kind',
  'Full Name',
  'Email',
  'Phone',
  'Organization',
  'Industry',
  'Service',
  'Description',
  'Budget',
  'Contact Method',
  'Preferred Times',
  'Timezone',
  'Source',
];

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || '{}';
    const data = JSON.parse(raw);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    const cell = (val) => {
      const s = val == null ? '' : String(val);
      return /^[=+\-@]/.test(s.trim()) ? `'${s.trim()}` : s;
    };

    sheet.appendRow([
      cell(data.submitted_at || new Date().toISOString()),
      cell(data.kind || 'enquiry'),
      cell(data.fullName),
      cell(data.email),
      cell(data.phone),
      cell(data.organization),
      cell(data.industry),
      cell(data.service),
      cell(data.description),
      cell(data.budget),
      cell(data.contactMethod),
      cell(data.preferredTimes),
      cell(data.timezone),
      cell(data.source),
    ]);

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON,
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: err && err.message ? err.message : String(err) }),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
