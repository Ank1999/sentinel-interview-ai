// Commented out - Using Google Sheets instead
// This file is no longer needed. The export functionality is now provided via Google Sheets API.

/*
import ExcelJS from "exceljs";
import Waitlist from "@/lib/models/Waitlist";
import { connectDB } from "@/lib/db";

export async function exportWaitlistToExcel() {
  try {
    // Connect to database
    await connectDB();

    // Fetch all waitlist entries
    const entries = await Waitlist.find().sort({ createdAt: -1 }).lean();

    // Create a new workbook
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

    // Add data rows
    entries.forEach((entry: any) => {
      worksheet.addRow({
        _id: entry._id.toString(),
        name: entry.name,
        email: entry.email,
        phone: entry.phone,
        createdAt: new Date(entry.createdAt).toLocaleDateString("en-US", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        }),
      });
    });

    // Add autofilter to header row
    worksheet.autoFilter = {
      from: "A1",
      to: `E${entries.length + 1}`,
    };

    // Generate buffer
    const buffer = await workbook.xlsx.writeBuffer();

    return {
      buffer,
      filename: `sentinel-waitlist-${new Date().toISOString().split("T")[0]}.xlsx`,
      totalEntries: entries.length,
    };
  } catch (error) {
    console.error("Error exporting to Excel:", error);
    throw error;
  }
}
*/
