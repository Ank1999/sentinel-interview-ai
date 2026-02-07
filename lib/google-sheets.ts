import { google } from "googleapis";
import { JWT } from "google-auth-library";

let sheetsInstance: any = null;
let authInstance: JWT | null = null;

// Initialize Google Sheets API
async function initializeGoogleSheets() {
  if (sheetsInstance && authInstance) {
    return { sheets: sheetsInstance, auth: authInstance };
  }

  const googleSheetsApiKey = process.env.GOOGLE_SHEETS_API_KEY;
  const googleSheetId = process.env.GOOGLE_SHEET_ID;
  const googleServiceEmail = process.env.GOOGLE_SERVICE_EMAIL;
  const googlePrivateKey = process.env.GOOGLE_PRIVATE_KEY;

  if (!googleSheetsApiKey || !googleSheetId) {
    throw new Error(
      "Missing Google Sheets configuration: GOOGLE_SHEETS_API_KEY and GOOGLE_SHEET_ID required"
    );
  }

  // Use service account if available (recommended for production)
  if (googleServiceEmail && googlePrivateKey) {
    authInstance = new JWT({
      email: googleServiceEmail,
      key: googlePrivateKey.replace(/\\n/g, "\n"),
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    sheetsInstance = google.sheets({ version: "v4", auth: authInstance });
  } else {
    // Fallback to API key (limited functionality)
    sheetsInstance = google.sheets({
      version: "v4",
      auth: googleSheetsApiKey,
    });
  }

  return { sheets: sheetsInstance, auth: authInstance };
}

// Add entry to Google Sheet
export async function addEntryToGoogleSheet(entry: {
  id: string;
  name: string;
  email: string;
  phone: string;
  timestamp: string;
}) {
  try {
    const { sheets } = await initializeGoogleSheets();
    const sheetId = process.env.GOOGLE_SHEET_ID;

    if (!sheetId) {
      throw new Error("GOOGLE_SHEET_ID not configured");
    }

    // Format the data
    const values = [
      [
        entry.id,
        entry.name,
        entry.email,
        entry.phone,
        new Date(entry.timestamp).toLocaleDateString("en-US", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        }),
      ],
    ];

    // Append to sheet
    const result = await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: "Sheet1!A:E",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values,
      },
    });

    return {
      success: true,
      updatedRange: result.data.updates?.updatedRange,
      updatedRows: result.data.updates?.updatedRows,
    };
  } catch (error) {
    console.error("Error adding entry to Google Sheet:", error);
    throw error;
  }
}

// Check if email exists in Google Sheet
export async function emailExistsInGoogleSheet(email: string): Promise<boolean> {
  try {
    const { sheets } = await initializeGoogleSheets();
    const sheetId = process.env.GOOGLE_SHEET_ID;

    if (!sheetId) {
      throw new Error("GOOGLE_SHEET_ID not configured");
    }

    // Get all values
    const result = await sheets.spreadsheets.values.get({
      spreadsheetId: sheetId,
      range: "Sheet1!A:E",
    });

    const rows = result.data.values || [];

    // Check if email exists (skip header row)
    for (let i = 1; i < rows.length; i++) {
      if (rows[i][2]?.toLowerCase() === email.toLowerCase()) {
        return true;
      }
    }

    return false;
  } catch (error) {
    console.error("Error checking email in Google Sheet:", error);
    // If there's an error, we proceed to save (fail-safe)
    return false;
  }
}

// Get all entries from Google Sheet
export async function getAllEntriesFromGoogleSheet(): Promise<any[]> {
  try {
    const { sheets } = await initializeGoogleSheets();
    const sheetId = process.env.GOOGLE_SHEET_ID;

    if (!sheetId) {
      throw new Error("GOOGLE_SHEET_ID not configured");
    }

    // Get all values
    const result = await sheets.spreadsheets.values.get({
      spreadsheetId: sheetId,
      range: "Sheet1!A:E",
    });

    const rows = result.data.values || [];
    const entries: any[] = [];

    // Parse rows (skip header)
    for (let i = 1; i < rows.length; i++) {
      if (rows[i].length > 0) {
        entries.push({
          id: rows[i][0],
          name: rows[i][1],
          email: rows[i][2],
          phone: rows[i][3],
          createdAt: rows[i][4],
        });
      }
    }

    return entries;
  } catch (error) {
    console.error("Error getting entries from Google Sheet:", error);
    throw error;
  }
}

// Initialize sheet with headers if empty
export async function initializeGoogleSheetHeaders() {
  try {
    const { sheets } = await initializeGoogleSheets();
    const sheetId = process.env.GOOGLE_SHEET_ID;

    if (!sheetId) {
      throw new Error("GOOGLE_SHEET_ID not configured");
    }

    // Check if sheet has data
    const result = await sheets.spreadsheets.values.get({
      spreadsheetId: sheetId,
      range: "Sheet1!A1:E1",
    });

    const hasHeaders = result.data.values && result.data.values.length > 0;

    if (!hasHeaders) {
      // Add headers
      await sheets.spreadsheets.values.update({
        spreadsheetId: sheetId,
        range: "Sheet1!A1:E1",
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [["ID", "Name", "Email", "Phone", "Joined Date"]],
        },
      });

      console.log("Google Sheet headers initialized");
    }

    return hasHeaders;
  } catch (error) {
    console.error("Error initializing Google Sheet headers:", error);
    throw error;
  }
}
