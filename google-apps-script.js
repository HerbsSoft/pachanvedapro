// Google Apps Script - Lead Form to Google Sheet Integration
// 
// SETUP INSTRUCTIONS:
// 1. Go to https://sheets.google.com and create a new spreadsheet
// 2. Name it "Pachan Veda Leads"
// 3. In the first row, add these headers:
//    A1: Timestamp  B1: Name  C1: Phone  D1: Problem  E1: Address  F1: Source
// 4. Click Extensions > Apps Script
// 5. Delete existing code and paste this entire script
// 6. Click Deploy > New Deployment > Select type: Web App
// 7. Set "Execute as: Me" and "Who has access: Anyone"
// 8. Click Deploy, copy the Web App URL
// 9. Replace YOUR_GOOGLE_APPS_SCRIPT_ID in the HTML file with this URL

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    var timestamp = e.parameter.timestamp || new Date().toISOString();
    var name = e.parameter.name || '';
    var phone = e.parameter.phone || '';
    var problem = e.parameter.problem || '';
    var address = e.parameter.address || '';
    var source = e.parameter.source || 'main_form';
    
    sheet.appendRow([timestamp, name, phone, problem, address, source]);
    
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'success',
      'message': 'Lead saved successfully'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'error',
      'message': error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    'status': 'Pachan Veda Lead Form - Active'
  })).setMimeType(ContentService.MimeType.JSON);
}
