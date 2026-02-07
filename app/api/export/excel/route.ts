// Commented out - Excel export no longer needed
// All data is stored in Google Sheets. Access it directly from the Google Sheet.

/*
import { NextRequest, NextResponse } from "next/server";
import { exportWaitlistToExcel } from "@/lib/excel";

export async function GET(request: NextRequest) {
  try {
    // Verify authentication
    const authHeader = request.headers.get("authorization");
    const adminSecret = process.env.ADMIN_SECRET;

    if (!adminSecret || authHeader !== `Bearer ${adminSecret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { buffer, filename, totalEntries } =
      await exportWaitlistToExcel();

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      },
    });
  } catch (error) {
    console.error("Excel export error:", error);
    return NextResponse.json(
      { error: "Failed to export data" },
      { status: 500 }
    );
  }
}
*/

// Use Google Sheets instead: Access your data directly at your GOOGLE_SHEET_ID
