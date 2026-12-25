/**
 * DineGrowth Enquiry Handler (Google Sheets + Brevo Transactional Emails)
 *
 * Setup:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this entire file into Code.gs and save.
 * 3. Go to Project Settings (gear icon) -> Script Properties -> Add script properties:
 *    - BREVO_API_KEY       : Your Brevo v3 API key (xkeysib-...)
 *    - BREVO_SENDER_EMAIL  : Verified sender email in Brevo (defaults to noreply@dinegrowth.in)
 *    - BREVO_SENDER_NAME   : DineGrowth
 *    - ADMIN_EMAIL         : dinegrowth.in@gmail.com
 *    - SHEET_NAME          : Enquiries (optional, defaults to "Enquiries")
 * 4. Run `setupSheetAndTest` once from the editor to authorize Sheets + external requests.
 * 5. Deploy -> New deployment -> Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Copy the Web App URL (ending in /exec) into your site's VITE_FORM_ENDPOINT env var.
 */

var BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email';

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: 'Empty request body.' });
    }

    var payload = JSON.parse(e.postData.contents);
    var name = cleanText(payload.name);
    var restaurant = cleanText(payload.restaurant);
    var email = cleanText(payload.email);
    var phone = cleanText(payload.phone);
    var interest = cleanText(payload.interest) || 'Not sure yet';
    var message = cleanText(payload.message);
    var source = cleanText(payload.source);

    if (!name || !restaurant || !email) {
      return jsonResponse({
        ok: false,
        error: 'Name, restaurant name, and email are required.',
      });
    }

    if (!isValidEmail(email)) {
      return jsonResponse({
        ok: false,
        error: 'Please provide a valid email address.',
      });
    }

    var submittedAt = new Date();
    saveToSheet({
      submittedAt: submittedAt,
      name: name,
      restaurant: restaurant,
      email: email,
      phone: phone,
      interest: interest,
      message: message,
      source: source,
    });

    sendBrevoEmails({
      submittedAt: submittedAt,
      name: name,
      restaurant: restaurant,
      email: email,
      phone: phone,
      interest: interest,
      message: message,
      source: source,
    });

    return jsonResponse({
      ok: true,
      message: 'Thank you. Your enquiry has been received.',
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : 'Unable to process enquiry.',
    });
  }
}

function doGet() {
  return jsonResponse({ ok: true, status: 'DineGrowth enquiry endpoint is live.' });
}

function getOrCreateSheet_() {
  var props = PropertiesService.getScriptProperties();
  var sheetName = props.getProperty('SHEET_NAME') || 'Enquiries';
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(sheetName);

  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }

  if (sheet.getLastRow() === 0) {
    var headers = [
      'Timestamp',
      'Name',
      'Restaurant',
      'Email',
      'Phone / WhatsApp',
      'Interested In',
      'Goals / Message',
      'Source URL',
    ];
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function saveToSheet(entry) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = getOrCreateSheet_();
    sheet.appendRow([
      entry.submittedAt,
      entry.name,
      entry.restaurant,
      entry.email,
      entry.phone || '-',
      entry.interest,
      entry.message || '-',
      entry.source || '-',
    ]);
  } finally {
    lock.releaseLock();
  }
}

function sendBrevoEmails(entry) {
  var props = PropertiesService.getScriptProperties();
  var apiKey = props.getProperty('BREVO_API_KEY');
  var senderEmail =
    props.getProperty('BREVO_SENDER_EMAIL') || 'noreply@dinegrowth.in';
  var senderName = props.getProperty('BREVO_SENDER_NAME') || 'DineGrowth';
  var adminEmail = props.getProperty('ADMIN_EMAIL') || 'dinegrowth.in@gmail.com';

  if (!apiKey) {
    throw new Error('BREVO_API_KEY is missing in Script Properties.');
  }

  // 1. Notification email to DineGrowth team
  var adminHtml =
    '<div style="font-family:Arial,Helvetica,sans-serif;color:#391314;line-height:1.5;max-width:600px;">' +
    '<h2 style="margin:0 0 12px;color:#880e16;">New DineGrowth Enquiry</h2>' +
    '<p style="margin:0 0 16px;color:#715c58;">A new restaurant enquiry was submitted on the website.</p>' +
    '<table style="width:100%;border-collapse:collapse;background:#f7f5ef;border:1px solid #e2d9d1;">' +
    rowHtml('Name', entry.name) +
    rowHtml('Restaurant', entry.restaurant) +
    rowHtml('Email', entry.email) +
    rowHtml('Phone / WhatsApp', entry.phone || 'Not provided') +
    rowHtml('Interested in', entry.interest) +
    rowHtml('Goals / Message', entry.message || 'Not provided') +
    rowHtml('Source', entry.source || 'Website') +
    '</table>' +
    '</div>';

  var adminText =
    'New DineGrowth Enquiry\n\n' +
    'Name: ' + entry.name + '\n' +
    'Restaurant: ' + entry.restaurant + '\n' +
    'Email: ' + entry.email + '\n' +
    'Phone / WhatsApp: ' + (entry.phone || 'Not provided') + '\n' +
    'Interested in: ' + entry.interest + '\n' +
    'Goals / Message: ' + (entry.message || 'Not provided') + '\n' +
    'Source: ' + (entry.source || 'Website') + '\n';

  postBrevoEmail_(apiKey, {
    sender: { name: senderName, email: senderEmail },
    to: [{ email: adminEmail, name: 'DineGrowth' }],
    replyTo: { email: entry.email, name: entry.name },
    subject: 'New enquiry: ' + entry.restaurant + ' (' + entry.interest + ')',
    htmlContent: adminHtml,
    textContent: adminText,
  });

  // 2. Confirmation email to the user who filled the form
  var userHtml =
    '<div style="font-family:Arial,Helvetica,sans-serif;background:#f7f5ef;padding:28px;color:#391314;line-height:1.6;">' +
    '<div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e2d9d1;border-radius:16px;padding:28px;">' +
    '<p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#880e16;">DineGrowth</p>' +
    '<h1 style="margin:0 0 14px;font-size:24px;line-height:1.2;color:#391314;">Thanks for reaching out, ' + escapeHtml(entry.name) + '.</h1>' +
    '<p style="margin:0 0 14px;color:#715c58;">We have received your enquiry for <strong>' + escapeHtml(entry.restaurant) + '</strong> regarding <strong>' + escapeHtml(entry.interest) + '</strong>.</p>' +
    '<p style="margin:0 0 18px;color:#715c58;">We will review your restaurant\'s current online presence and booking flow, then get back to you with a clear recommendation and tailored quote.</p>' +
    '<div style="background:#f9e8dc;border-radius:12px;padding:16px;font-size:14px;color:#391314;">' +
    '<strong>Submitted summary</strong><br/>' +
    'Restaurant: ' + escapeHtml(entry.restaurant) + '<br/>' +
    'Interest: ' + escapeHtml(entry.interest) +
    (entry.message ? '<br/>Goals: ' + escapeHtml(entry.message) : '') +
    '</div>' +
    '<p style="margin:20px 0 0;font-size:13px;color:#715c58;">Reply directly to this email anytime if you want to add links to your website, menu or Google profile.</p>' +
    '</div>' +
    '</div>';

  var userText =
    'Hi ' + entry.name + ',\n\n' +
    'Thanks for reaching out to DineGrowth. We have received your enquiry for ' +
    entry.restaurant + ' regarding ' + entry.interest + '.\n\n' +
    'We will review your current online presence and get back to you with a clear recommendation and tailored quote.\n\n' +
    'Submitted summary:\n' +
    'Restaurant: ' + entry.restaurant + '\n' +
    'Interest: ' + entry.interest + '\n' +
    (entry.message ? 'Goals: ' + entry.message + '\n' : '') +
    '\nBest,\nDineGrowth';

  postBrevoEmail_(apiKey, {
    sender: { name: senderName, email: senderEmail },
    to: [{ email: entry.email, name: entry.name }],
    replyTo: { email: adminEmail, name: senderName },
    subject: 'We received your DineGrowth enquiry for ' + entry.restaurant,
    htmlContent: userHtml,
    textContent: userText,
  });
}

function postBrevoEmail_(apiKey, body) {
  var response = UrlFetchApp.fetch(BREVO_API_URL, {
    method: 'post',
    contentType: 'application/json',
    headers: {
      accept: 'application/json',
      'api-key': apiKey,
    },
    payload: JSON.stringify(body),
    muteHttpExceptions: true,
  });

  var code = response.getResponseCode();
  if (code < 200 || code >= 300) {
    throw new Error('Brevo error (' + code + '): ' + response.getContentText());
  }
}

function rowHtml(label, value) {
  return (
    '<tr>' +
    '<td style="padding:10px 12px;border-bottom:1px solid #e2d9d1;font-weight:700;width:36%;">' +
    escapeHtml(label) +
    '</td>' +
    '<td style="padding:10px 12px;border-bottom:1px solid #e2d9d1;">' +
    escapeHtml(value) +
    '</td>' +
    '</tr>'
  );
}

function cleanText(value) {
  return value ? String(value).trim() : '';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

/**
 * Run this once inside the Apps Script editor after setting Script Properties
 * to verify Google Sheet permissions and Brevo email sending.
 */
function setupSheetAndTest() {
  var testEntry = {
    submittedAt: new Date(),
    name: 'Test Owner',
    restaurant: 'Sample Bistro',
    email: 'dinegrowth.in@gmail.com',
    phone: '+91 98765 43210',
    interest: 'Growth partnership',
    message: 'Test submission from Apps Script setup.',
    source: 'Apps Script Editor Test',
  };
  saveToSheet(testEntry);
  sendBrevoEmails(testEntry);
}
