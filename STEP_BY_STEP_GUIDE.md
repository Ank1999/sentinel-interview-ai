# 🎯 Step-by-Step Visual Guide - Getting Environment Variables

## Overview Map

```
┌─────────────────────────────────────────────────────────┐
│  Google Cloud Console                                   │
│  https://console.cloud.google.com                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  1. Create Project                                      │
│  2. Enable Google Sheets API                            │
│  3. Create API Key → GOOGLE_SHEETS_API_KEY              │
│  4. Create Service Account → JSON File                  │
│     ├── Extract: GOOGLE_SERVICE_EMAIL                   │
│     └── Extract: GOOGLE_PRIVATE_KEY                     │
│                                                         │
└─────────────────────────────────────────────────────────┘
        ↓
┌─────────────────────────────────────────────────────────┐
│  Google Sheets                                          │
│  https://sheets.google.com                              │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  1. Create New Spreadsheet                              │
│  2. Add Headers (ID, Name, Email, Phone, Joined Date)   │
│  3. Share with Service Account Email                    │
│  4. Copy Sheet ID from URL → GOOGLE_SHEET_ID            │
│                                                         │
└─────────────────────────────────────────────────────────┘
        ↓
┌─────────────────────────────────────────────────────────┐
│  Your Project (.env.local)                              │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  GOOGLE_SHEETS_API_KEY=...                              │
│  GOOGLE_SHEET_ID=...                                    │
│  GOOGLE_SERVICE_EMAIL=...                               │
│  GOOGLE_PRIVATE_KEY=...                                 │
│  ADMIN_SECRET=...                                       │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## Step 1️⃣: Google Sheets API Key

### Location Path:
```
console.cloud.google.com
    ↓
Left Sidebar: "APIs & Services"
    ↓
Click: "Credentials"
    ↓
Button: "Create Credentials" (Top)
    ↓
Select: "API Key"
    ↓
Copy the Key
```

### Visual Steps:

**Step 1a: Go to Google Cloud Console**
```
Open: https://console.cloud.google.com/
(Sign in with your Google account)
```

**Step 1b: Select Project**
```
Top left → Click project name dropdown
Select or create your project
```

**Step 1c: Find APIs & Services**
```
Left sidebar → Search "APIs & Services"
Click: "APIs & Services"
```

**Step 1d: Go to Credentials**
```
Left sidebar (under APIs & Services)
Click: "Credentials"
```

**Step 1e: Create API Key**
```
Top button: "Create Credentials"
Select: "API Key"
A popup appears with your new key
Click: "Copy" button
```

**Step 1f: Save It**
```
Paste in .env.local:
GOOGLE_SHEETS_API_KEY=AIzaSyD...
```

---

## Step 2️⃣: Google Sheet ID

### Location Path:
```
sheets.google.com
    ↓
Create New Spreadsheet (or open existing)
    ↓
URL appears in browser
    ↓
Copy ID from URL
```

### Visual Steps:

**Step 2a: Create Google Sheet**
```
Open: https://sheets.google.com/
Click: "New" (or "Create")
Select: "Blank Spreadsheet"
```

**Step 2b: Name Your Sheet**
```
Top left: "Untitled spreadsheet"
Click and type: "Sentinel AI Waitlist"
Press: Enter
```

**Step 2c: Add Headers**
```
Row 1:
A1: ID
B1: Name
C1: Email
D1: Phone
E1: Joined Date
```

**Step 2d: Find Sheet ID in URL**
```
Look at browser URL bar:
https://docs.google.com/spreadsheets/d/[THIS_IS_YOUR_ID]/edit
                                        ^^^^^^^^^^^^^^^^
Copy this part (skip /d/ and /edit)
```

**Example:**
```
URL: https://docs.google.com/spreadsheets/d/1a2b3c4d5e/edit
ID to copy: 1a2b3c4d5e
```

**Step 2e: Save It**
```
Paste in .env.local:
GOOGLE_SHEET_ID=1a2b3c4d5e
```

---

## Step 3️⃣: Service Account Email

### Location Path:
```
console.cloud.google.com
    ↓
APIs & Services → Credentials
    ↓
Create Credentials → Service Account
    ↓
Fill Form and Create
    ↓
Create Key → JSON
    ↓
Open Downloaded File
    ↓
Find "client_email" field
```

### Visual Steps:

**Step 3a: Go to Service Accounts**
```
console.cloud.google.com
Left sidebar: APIs & Services → Credentials
```

**Step 3b: Create Service Account**
```
Top button: "Create Credentials"
Select: "Service Account"
```

**Step 3c: Fill the Form**
```
Service account name: sentinel-ai-sheets
Service account ID: (auto-fills)
Click: "Create and Continue"
```

**Step 3d: Grant Permissions**
```
Grant this service account access to project:
Select Role: "Editor" (or "Spreadsheet Editor")
Click: "Continue"
```

**Step 3e: Create and Download Key**
```
Click: "Create Key"
Select: "JSON"
File downloads automatically
```

**Step 3f: Open the JSON File**
```
Find the downloaded file (usually in Downloads)
Open with: Text Editor or Notepad
Look for: "client_email" field
```

**Step 3g: Copy Service Email**
```
Find line like:
"client_email": "sentinel-ai-sheets@my-project-123456.iam.gserviceaccount.com"

Copy the email address (without quotes)
```

**Step 3h: Save It**
```
Paste in .env.local:
GOOGLE_SERVICE_EMAIL=sentinel-ai-sheets@my-project-123456.iam.gserviceaccount.com
```

---

## Step 4️⃣: Service Account Private Key

### Location Path:
```
Same JSON file from Step 3
    ↓
Find "private_key" field
    ↓
Copy entire value (with quotes)
```

### Visual Steps:

**Step 4a: Find Private Key in JSON**
```
Open the JSON file from Step 3
Look for line starting with: "private_key"
```

**Step 4b: What It Looks Like**
```json
"private_key": "-----BEGIN RSA PRIVATE KEY-----\nMIIEpAIBAAKCAQEA...\n-----END RSA PRIVATE KEY-----\n"
```

**Step 4c: Copy the Entire Value**
```
Select from opening quote to closing quote:
"-----BEGIN RSA PRIVATE KEY-----\n...\n-----END RSA PRIVATE KEY-----\n"

Include the quotes!
Include the \n characters!
```

**Step 4d: Save It**
```
Paste in .env.local:
GOOGLE_PRIVATE_KEY="-----BEGIN RSA PRIVATE KEY-----\nMIIEpAI...\n-----END RSA PRIVATE KEY-----\n"
```

---

## Step 5️⃣: Admin Secret

### This Is Simple!

**Step 5a: Create Strong Secret**

Option 1 (Simple):
```
Think of any strong password:
ADMIN_SECRET=MyVerySecretAdminKey123!@#
```

Option 2 (Command Line - Recommended):
```bash
# On Mac/Linux, run:
openssl rand -hex 32

# You'll get something like:
# a1b2c3d4e5f6789012345678901234567890abcdefghijklmnopqrstuvwxyz

# Use it:
ADMIN_SECRET=a1b2c3d4e5f6789012345678901234567890abcdefghijklmnopqrstuvwxyz
```

**Step 5b: Make It Strong**
```
✅ At least 15-20 characters
✅ Mix of letters, numbers, symbols
✅ Not a dictionary word
✅ Not easy to guess

Example:
ADMIN_SECRET=Sent1n3l!@#$%^&*()AdminKey2024
```

**Step 5c: Save It**
```
Paste in .env.local:
ADMIN_SECRET=Sent1n3l!@#$%^&*()AdminKey2024
```

---

## Step 6️⃣: Share Google Sheet with Service Account

### Final Setup Step!

**Step 6a: Open Your Google Sheet**
```
sheets.google.com
Open: "Sentinel AI Waitlist"
```

**Step 6b: Click Share**
```
Top right: "Share" button
Click it
```

**Step 6c: Enter Service Account Email**
```
"Share with people and groups"
Enter: sentinel-ai-sheets@my-project-123456.iam.gserviceaccount.com
```

**Step 6d: Set Permissions**
```
Permission level: "Editor"
Uncheck: "Notify people"
Click: "Share"
```

---

## 📋 Final .env.local File

After all steps, your .env.local should look like:

```bash
# .env.local

GOOGLE_SHEETS_API_KEY=AIzaSyD1234567890abcdefghijklmnopqrstuvwxyz

GOOGLE_SHEET_ID=1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o

GOOGLE_SERVICE_EMAIL=sentinel-ai-sheets@my-project-123456.iam.gserviceaccount.com

GOOGLE_PRIVATE_KEY="-----BEGIN RSA PRIVATE KEY-----\nMIIEpAIBAAKCAQEA1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ...\n-----END RSA PRIVATE KEY-----\n"

ADMIN_SECRET=Sent1n3l!@#$%^&*()AdminKey2024
```

---

## ✅ Verification Checklist

After creating .env.local:

- [ ] GOOGLE_SHEETS_API_KEY starts with "AIzaSy"
- [ ] GOOGLE_SHEET_ID looks like "1a2b3c..." (long string)
- [ ] GOOGLE_SERVICE_EMAIL ends with "@project.iam.gserviceaccount.com"
- [ ] GOOGLE_PRIVATE_KEY starts with "-----BEGIN RSA PRIVATE KEY-----"
- [ ] GOOGLE_PRIVATE_KEY ends with "-----END RSA PRIVATE KEY-----\n""
- [ ] ADMIN_SECRET is at least 15 characters long
- [ ] All 5 variables are in .env.local
- [ ] .env.local is in .gitignore (should be automatic)

---

## 🚀 Test It

```bash
# In your project directory:
npm run dev

# Open in browser:
http://localhost:3000

# Click "Join Waitlist"
# Fill in form
# Submit

# Check your Google Sheet:
# New row should appear with the data!
```

---

## 🆘 Troubleshooting

| Issue | Check |
|-------|-------|
| Form not submitting | Verify GOOGLE_SHEET_ID is correct |
| "Failed to add entry" | Service account email shared with sheet? |
| Data not appearing | Check Google Sheet has headers |
| API error | All 5 variables filled in .env.local? |
| "Invalid Key" | Is private key wrapped in quotes? |

---

## 📞 Quick Reference

| Variable | Source | Format |
|----------|--------|--------|
| GOOGLE_SHEETS_API_KEY | Cloud Console | AIzaSy... |
| GOOGLE_SHEET_ID | Sheet URL | 1a2b3c... |
| GOOGLE_SERVICE_EMAIL | JSON file | name@project.iam... |
| GOOGLE_PRIVATE_KEY | JSON file | "-----BEGIN... |
| ADMIN_SECRET | You create | Strong password |

---

**You're all set! 🎉 Follow the steps above and you'll have all environment variables ready in 15 minutes.**
