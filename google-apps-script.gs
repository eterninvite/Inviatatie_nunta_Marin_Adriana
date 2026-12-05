/**
 * Google Apps Script pentru salvarea răspunsurilor în Google Sheets ("Excel de la Google")
 * și citirea listelor de jocuri de societate și cărți deja alese.
 *
 * Pași de configurare (1 minut):
 * 1. Deschide https://sheets.new și creează un fișier Google Sheets nou (ex: "Nunta Marin & Adriana").
 * 2. Din meniul de sus alege: Extensions (Extensii) -> Apps Script.
 * 3. Șterge codul existent, lipește tot acest fișier și apasă Save (Salvează).
 * 4. Apasă Deploy (Implementează) -> New deployment (Implementare nouă).
 * 5. La Type alege "Web app".
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Apasă Deploy, autorizează permisiunile și copiază linkul "Web app URL".
 * 7. Lipește acel link în invitation-config.js la: googleSheetUrl: "LINKUL_TAU_AICI"
 */

var SHEET_NAME = "Raspunsuri";
var HEADERS = [
  "Data și ora",
  "Nume și prenume",
  "Confirmare prezență",
  "Persoane mature",
  "Minori",
  "Joc de societate",
  "Carte",
  "Transport organizat",
  "De unde (transport)",
];

function getOrCreateSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sheet;
}

function getColumnUnique(sheet, colIndex) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];
  var values = sheet.getRange(2, colIndex, lastRow - 1, 1).getValues();
  var seen = {};
  var items = [];
  for (var i = 0; i < values.length; i++) {
    var raw = String(values[i][0] || "").trim();
    if (!raw) continue;
    var key = raw.toLowerCase();
    if (!seen[key]) {
      seen[key] = true;
      items.push(raw);
    }
  }
  return items;
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  try {
    var sheet = getOrCreateSheet();
    return jsonOut({
      ok: true,
      games: getColumnUnique(sheet, 6),
      books: getColumnUnique(sheet, 7),
    });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    var sheet = getOrCreateSheet();
    var body = {};
    if (e && e.postData && e.postData.contents) {
      body = JSON.parse(e.postData.contents);
    }
    var nume = String(body.nume || "").trim();
    var confirmare = String(body.confirmare || "").trim();
    var mature = confirmare === "Da" ? String(body.mature || "1").trim() : "0";
    var minori = confirmare === "Da" ? String(body.minori || "0").trim() : "0";
    var joc = confirmare === "Da" ? String(body.joc || "").trim() : "";
    var carte = confirmare === "Da" ? String(body.carte || "").trim() : "";
    var transport = confirmare === "Da" ? String(body.transport || "").trim() : "";
    var transportDeUnde = confirmare === "Da" && transport === "Da" ? String(body.transportDeUnde || "").trim() : "";

    sheet.appendRow([new Date(), nume, confirmare, mature, minori, joc, carte, transport, transportDeUnde]);

    return jsonOut({
      ok: true,
      games: getColumnUnique(sheet, 6),
      books: getColumnUnique(sheet, 7),
    });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}
