import ExcelJS from "exceljs";
import * as fs from "fs";
import * as path from "path";

const EXCEL_FILE = path.join(process.cwd(), "data", "waitlist-data.xlsx");

// Ensure data directory exists
function ensureDataDir() {
  const dataDir = path.dirname(EXCEL_FILE);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

// Initialize Excel file with headers if it doesn't exist
async function initializeExcelFile() {
  ensureDataDir();

  // Check if file already exists
  if (fs.existsSync(EXCEL_FILE)) {
    return;
  }

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Waitlist");

  // Add headers
  worksheet.columns = [
    { header: "ID", key: "_id", width: 25 },
    { header: "Name", key: "name", width: 25 },
    { header: "Email", key: "email", width: 30 },
    { header: "Phone", key: "phone", width: 15 },
    { header: "Joined Date", key: "createdAt", width: 20 },
  ];

  // Style the header row
  worksheet.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
  worksheet.getRow(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF4F46E5" }, // Indigo color
  };

  // Add autofilter
  worksheet.autoFilter = {
    from: "A1",
    to: "E1",
  };

  await workbook.xlsx.writeFile(EXCEL_FILE);
}

// Add entry to Excel file
export async function addEntryToExcel(entry: {
  id: string;
  name: string;
  email: string;
  phone: string;
  timestamp: string;
}) {
  await initializeExcelFile();

  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(EXCEL_FILE);
  const worksheet = workbook.worksheets[0];

  // Add new row
  worksheet.addRow({
    _id: entry.id,
    name: entry.name,
    email: entry.email,
    phone: entry.phone,
    createdAt: new Date(entry.timestamp).toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }),
  });

  // Update autofilter range
  const rowCount = worksheet.rowCount;
  worksheet.autoFilter = {
    from: "A1",
    to: `E${rowCount}`,
  };

  await workbook.xlsx.writeFile(EXCEL_FILE);
}

// Get all entries from Excel file
export async function getEntriesFromExcel(): Promise<any[]> {
  await initializeExcelFile();

  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(EXCEL_FILE);
  const worksheet = workbook.worksheets[0];

  const entries: any[] = [];

  worksheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return; // Skip header row

    entries.push({
      _id: row.getCell(1).value,
      name: row.getCell(2).value,
      email: row.getCell(3).value,
      phone: row.getCell(4).value,
      createdAt: row.getCell(5).value,
    });
  });

  return entries;
}

// Check if email exists in Excel file
export async function emailExistsInExcel(email: string): Promise<boolean> {
  try {
    const entries = await getEntriesFromExcel();
    return entries.some(
      (entry) => entry.email.toLowerCase() === email.toLowerCase()
    );
  } catch (error) {
    console.error("Error checking email in Excel:", error);
    return false;
  }
}
