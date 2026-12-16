// Artful Attire feedback chat -> Google Sheet
// Paste into Extensions > Apps Script inside the "Artful attire product2" spreadsheet.

var TRACKER_TAB = 'Sheet1';     // your follow-up tracker tab
var RESPONSES_TAB = 'Responses'; // created automatically
var FOLLOW_UP_DAYS = 5;          // days after "Date emailed" before it says Follow up

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var r = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    // 1) Every response goes to the Responses tab
    var rs = ss.getSheetByName(RESPONSES_TAB);
    if (!rs) {
      rs = ss.insertSheet(RESPONSES_TAB);
      rs.appendRow(['Timestamp', 'Rating', 'Favorite part', 'Idea for next time', 'Borough', 'Wants booking']);
    }
    rs.appendRow([
      new Date(),
      r.rating || '',
      r.favorite || '',
      r.next && r.next !== '(skipped)' ? r.next : '',
      r.borough || '',
      r.lead ? 'Yes' : 'No'
    ]);

    // 2) Booking requests also go to the tracker tab
    if (r.lead) {
      var t = ss.getSheetByName(TRACKER_TAB);
      var row = t.getLastRow() + 1;
      var who = r.lead.org + (r.lead.name ? ' (' + r.lead.name + ')' : '');
      t.getRange(row, 1, 1, 2).setValues([[who, r.lead.email]]); // A: School/Person, B: Contact email
      // C (Date emailed) stays blank until you email them
      t.getRange(row, 5).setFormula(
        '=IF(AND(C' + row + '<>"",D' + row + '<>"yes"),IF(TODAY()-C' + row + '>=' + FOLLOW_UP_DAYS + ',"Follow up",""),"")'
      );

      MailApp.sendEmail(
        Session.getEffectiveUser().getEmail(),
        'New workshop booking request: ' + r.lead.org,
        r.lead.name + ' (' + r.lead.email + ') wants a workshop ' + r.lead.when.toLowerCase() +
        '. Borough: ' + (r.borough || 'not given') + '.'
      );
    }
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}
