import { NextRequest, NextResponse } from "next/server";
import {
  addEntryToGoogleSheet,
  emailExistsInGoogleSheet,
  getAllEntriesFromGoogleSheet,
  initializeGoogleSheetHeaders,
} from "@/lib/google-sheets";

// Commented out - Using Google Sheets instead
// import { connectDB } from "@/lib/db";
// import Waitlist from "@/lib/models/Waitlist";
// import { addEntryToExcel, emailExistsInExcel } from "@/lib/excel-storage";
// import * as fs from "fs";
// import * as path from "path";

// const USE_MONGODB = !!process.env.MONGODB_URI;
// const DATA_FILE = path.join(process.cwd(), "data", "waitlist.json");

// Commented out - Using Google Sheets instead
// function ensureDataDir() {
//   const dataDir = path.dirname(DATA_FILE);
//   if (!fs.existsSync(dataDir)) {
//     fs.mkdirSync(dataDir, { recursive: true });
//   }
// }

// Commented out - Using Google Sheets instead
// function readWaitlistJSON() {
//   ensureDataDir();
//   try {
//     if (fs.existsSync(DATA_FILE)) {
//       const data = fs.readFileSync(DATA_FILE, "utf-8");
//       return JSON.parse(data);
//     }
//   } catch (error) {
//     console.error("Error reading waitlist file:", error);
//   }
//   return [];
// }

// Commented out - Using Google Sheets instead
// function writeWaitlistJSON(entries: any[]) {
//   ensureDataDir();
//   try {
//     fs.writeFileSync(DATA_FILE, JSON.stringify(entries, null, 2));
//   } catch (error) {
//     console.error("Error writing waitlist file:", error);
//     throw error;
//   }
// }

export async function POST(request: NextRequest) {
  try {
    // Initialize Google Sheet headers on first request
    try {
      await initializeGoogleSheetHeaders();
    } catch (error) {
      console.error("Error initializing sheet headers:", error);
    }

    const { name, email, phone } = await request.json();

    // Validate input
    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: "Name, email, and contact number are required" },
        { status: 400 }
      );
    }

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Check for duplicate email in Google Sheets
    try {
      const emailExists = await emailExistsInGoogleSheet(email);
      if (emailExists) {
        return NextResponse.json(
          { message: "Email already registered", isDuplicate: true },
          { status: 200 }
        );
      }
    } catch (error) {
      console.error("Error checking duplicate email:", error);
      // Proceed to save anyway (fail-safe)
    }

    // Create new entry
    const newEntry = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      timestamp: new Date().toISOString(),
    };

    // Save to Google Sheets
    try {
      await addEntryToGoogleSheet(newEntry);
    } catch (error) {
      console.error("Error saving to Google Sheets:", error);
      return NextResponse.json(
        {
          error: "Failed to save entry to Google Sheets. Check configuration.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        message: "Successfully joined waitlist",
        entry: newEntry,
        source: "Google Sheets",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Waitlist API error:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // Verify authentication
    const authHeader = request.headers.get("authorization");
    const adminSecret = process.env.ADMIN_SECRET;

    if (!adminSecret || authHeader !== `Bearer ${adminSecret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get all entries from Google Sheets
    try {
      const entries = await getAllEntriesFromGoogleSheet();

      return NextResponse.json({
        entries,
        total: entries.length,
        source: "Google Sheets",
      });
    } catch (error) {
      console.error("Error retrieving entries from Google Sheets:", error);
      return NextResponse.json(
        { error: "Failed to retrieve data from Google Sheets" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Waitlist API error:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}

// Commented out - MongoDB code no longer needed
// export async function GET(request: NextRequest) {
//   try {
//     // Verify authentication
//     const authHeader = request.headers.get("authorization");
//     const adminSecret = process.env.ADMIN_SECRET;

//     if (!adminSecret || authHeader !== `Bearer ${adminSecret}`) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     if (USE_MONGODB) {
//       try {
//         await connectDB();
//         const entries = await Waitlist.find().sort({ createdAt: -1 });

//         return NextResponse.json({
//           entries,
//           total: entries.length,
//           source: "MongoDB",
//         });
//       } catch (dbError) {
//         console.error("MongoDB error:", dbError);
//         // Fall back to JSON
//       }
//     }

//     // JSON fallback
//     const entries = readWaitlistJSON();

//     return NextResponse.json({
//       entries,
//       total: entries.length,
//       source: "JSON",
//     });
//   } catch (error) {
//     console.error("Waitlist API error:", error);
//     return NextResponse.json(
//       { error: "Failed to retrieve data" },
//       { status: 500 }
//     );
//   }
// }
