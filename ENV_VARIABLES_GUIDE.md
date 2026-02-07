# 🔑 Where to Get Environment Variables - Complete Guide

## Environment Variables Explained

```
GOOGLE_SHEETS_API_KEY     ← From Google Cloud Console
GOOGLE_SHEET_ID           ← From your Google Sheet URL
GOOGLE_SERVICE_EMAIL      ← From Service Account JSON
GOOGLE_PRIVATE_KEY        ← From Service Account JSON
ADMIN_SECRET              ← You create this
```

---

## 1️⃣ GOOGLE_SHEETS_API_KEY

### Where to Get It:
**Google Cloud Console → APIs & Services → Credentials**

### Step-by-Step:

```
1. Go to: https://console.cloud.google.com/
2. Select your project (or create one)
3. Left sidebar → APIs & Services
4. Click: Credentials
5. Click: Create Credentials → API Key
6. Copy the API Key
7. Paste into .env.local as GOOGLE_SHEETS_API_KEY
```

### What It Looks Like:
```
GOOGLE_SHEETS_API_KEY=AIzaSyD1234567890abcdefghijklmnopqrstuvwxyz
```

---

## 2️⃣ GOOGLE_SHEET_ID

### Where to Get It:
**Your Google Sheet URL**

### Step-by-Step:

```
1. Go to: https://sheets.google.com
2. Create New Spreadsheet (or open existing)
3. Look at the URL in your browser
4. URL format:
   https://docs.google.com/spreadsheets/d/[SHEET_ID]/edit
                                          ^^^^^^^^
5. Copy the SHEET_ID part (long string between /d/ and /edit)
6. Paste into .env.local as GOOGLE_SHEET_ID
```

### Example:
```
URL: https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMKUVfIEWWAW367CQenBLbMiZXaiTmM/edit

GOOGLE_SHEET_ID=1BxiMVs0XRA5nFMKUVfIEWWAW367CQenBLbMiZXaiTmM
```

### How to Find It Quickly:
```
1. Open your Google Sheet
2. URL bar shows: docs.google.com/spreadsheets/d/[ID]/edit
3. Copy everything between /d/ and /edit
```

---

## 3️⃣ GOOGLE_SERVICE_EMAIL

### Where to Get It:
**Google Cloud Console → Service Account JSON**

### Step-by-Step:

```
1. Go to: https://console.cloud.google.com/
2. Select your project
3. Left sidebar → APIs & Services
4. Click: Credentials
5. Click: Create Credentials → Service Account
6. Fill in name: sentinel-ai-sheets
7. Click: Create and Continue
8. Select Role: Editor (or Spreadsheet Editor)
9. Click: Continue
10. Click: Create Key
11. Select: JSON
12. Download the JSON file
13. Open the downloaded file with a text editor
14. Find "client_email" field
15. Copy the email address
16. Paste into .env.local as GOOGLE_SERVICE_EMAIL
```

### What It Looks Like:
```
GOOGLE_SERVICE_EMAIL=sentinel-ai-sheets@my-project-123456.iam.gserviceaccount.com
```

### In the JSON File:
```json
{
  "type": "service_account",
  "project_id": "my-project-123456",
  "private_key_id": "abc123...",
  "private_key": "-----BEGIN RSA PRIVATE KEY-----\n...\n-----END RSA PRIVATE KEY-----\n",
  "client_email": "sentinel-ai-sheets@my-project-123456.iam.gserviceaccount.com",
  ↑ THIS IS WHAT YOU NEED
  "client_id": "123456789",
  ...
}
```

---

## 4️⃣ GOOGLE_PRIVATE_KEY

### Where to Get It:
**Google Cloud Console → Service Account JSON (same file as above)**

### Step-by-Step:

```
1. Open the JSON file you downloaded for service account
2. Find the "private_key" field
3. Copy the entire value (including quotes and \n characters)
4. Paste into .env.local as GOOGLE_PRIVATE_KEY
```

### What It Looks Like:
```
GOOGLE_PRIVATE_KEY="-----BEGIN RSA PRIVATE KEY-----\nMIIEpAIBAAKCAQEA1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ...\n-----END RSA PRIVATE KEY-----\n"
```

### In the JSON File:
```json
{
  "type": "service_account",
  "project_id": "my-project-123456",
  "private_key_id": "abc123...",
  "private_key": "-----BEGIN RSA PRIVATE KEY-----\nMIIEpAIBAAKCAQEA...\n-----END RSA PRIVATE KEY-----\n",
  ↑ THIS IS WHAT YOU NEED - Copy everything including the quotes
  "client_email": "...",
  ...
}
```

### ⚠️ Important Notes:
- Keep the quotes `"..."` 
- Keep the `\n` characters (newline markers)
- Never share this key publicly
- Store securely in .env.local (which is .gitignored)

---

## 5️⃣ ADMIN_SECRET

### Where to Get It:
**You Create This!**

### Step-by-Step:

```
1. Think of any strong secret key
2. Examples:
   - admin-secret-key-12345
   - my-super-secret-admin-key
   - YourRandomString123!@#
   - Generated: openssl rand -hex 32

3. Use something like:
   ADMIN_SECRET=your-very-secret-key-here
```

### How to Generate a Strong One:
```bash
# On Mac/Linux, run this command:
openssl rand -hex 32

# Output example:
# a1b2c3d4e5f6789012345678901234567890abcdefghijklmnopqrstuvwxyz

# Then use as:
# ADMIN_SECRET=a1b2c3d4e5f6789012345678901234567890abcdefghijklmnopqrstuvwxyz
```

### ⚠️ Important:
- Make it long and complex
- Never share it
- Store in .env.local only
- Use same value for all admin API calls

---

## 📋 Complete Setup Checklist

### Prerequisites:
- [ ] Google Account
- [ ] Google Cloud Project created
- [ ] Google Sheets API enabled
- [ ] Service Account created

### Getting Values:
- [ ] Copy GOOGLE_SHEETS_API_KEY from Cloud Console
- [ ] Copy GOOGLE_SHEET_ID from your Sheet URL
- [ ] Download Service Account JSON
- [ ] Extract GOOGLE_SERVICE_EMAIL from JSON
- [ ] Extract GOOGLE_PRIVATE_KEY from JSON
- [ ] Create strong ADMIN_SECRET

### Create .env.local:
```bash
# Create file in project root
touch .env.local

# Add these lines:
GOOGLE_SHEETS_API_KEY=your-api-key-here
GOOGLE_SHEET_ID=your-sheet-id-here
GOOGLE_SERVICE_EMAIL=your-service@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN RSA PRIVATE KEY-----\n...\n-----END RSA PRIVATE KEY-----\n"
ADMIN_SECRET=your-secret-key-here
```

---

## 🔍 Finding Each Value - Visual Guide

### GOOGLE_SHEETS_API_KEY Location:
```
Google Cloud Console
└── APIs & Services
    └── Credentials
        └── Create Credentials
            └── API Key ← HERE
```

### GOOGLE_SHEET_ID Location:
```
Google Sheet URL
https://docs.google.com/spreadsheets/d/[SHEET_ID]/edit
                                        ^^^^^^^^
                                        Copy this
```

### GOOGLE_SERVICE_EMAIL & GOOGLE_PRIVATE_KEY Location:
```
Downloaded JSON File
├── "client_email" ← GOOGLE_SERVICE_EMAIL
└── "private_key" ← GOOGLE_PRIVATE_KEY
```

### ADMIN_SECRET Location:
```
You create this value
Use any strong secret string
```

---

## ✅ Verification

After getting all values, your .env.local should look like:

```bash
GOOGLE_SHEETS_API_KEY=AIzaSyD...
GOOGLE_SHEET_ID=1BxiMVs0XRA5n...
GOOGLE_SERVICE_EMAIL=sentinel-ai-sheets@my-project-123456.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN RSA PRIVATE KEY-----\nMIIEpAI...\n-----END RSA PRIVATE KEY-----\n"
ADMIN_SECRET=my-very-secret-admin-key-12345
```

Then test:
```bash
npm run dev
# Should start without errors
```

---

## 🚨 Common Mistakes

| Mistake | Solution |
|---------|----------|
| Missing quotes around GOOGLE_PRIVATE_KEY | Add `"..."` around the entire key |
| Forgetting \n newline characters | Keep them as-is from JSON file |
| Wrong GOOGLE_SHEET_ID format | Copy only the ID, not the entire URL |
| ADMIN_SECRET too simple | Use at least 20 characters |
| Sharing secrets in git | Make sure .env.local is in .gitignore |

---

## 🔐 Security Best Practices

✅ Store secrets in .env.local only
✅ Never commit .env.local to git
✅ Use strong ADMIN_SECRET
✅ Rotate keys regularly in production
✅ Use service account for production
✅ Restrict service account permissions
✅ Enable API logging

---

## 📝 Step-by-Step Summary

### Step 1: Create API Key (2 minutes)
```
console.cloud.google.com → APIs & Services → Credentials → Create API Key
```

### Step 2: Get Sheet ID (1 minute)
```
sheets.google.com → Open your sheet → Copy ID from URL
```

### Step 3: Create Service Account (3 minutes)
```
console.cloud.google.com → APIs & Services → Credentials → Service Account
Download JSON file
```

### Step 4: Extract from JSON (1 minute)
```
Open JSON file → Copy client_email and private_key
```

### Step 5: Create Admin Secret (1 minute)
```
Think of strong secret or run: openssl rand -hex 32
```

### Step 6: Create .env.local (1 minute)
```
Create file at project root
Add all 5 variables
```

### Step 7: Share Sheet (1 minute)
```
Google Sheet → Share → Add service account email
Grant Editor access
```

---

## ❓ Need Help?

If you get stuck on any step, here are the key resources:

- **Google Cloud Console**: https://console.cloud.google.com/
- **Google Sheets**: https://sheets.google.com/
- **Service Account Setup**: https://cloud.google.com/docs/authentication/getting-started
- **Google Sheets API**: https://developers.google.com/sheets/api

---

## 🎯 Final Check

Before starting `npm run dev`, verify:

✅ GOOGLE_SHEETS_API_KEY is not empty
✅ GOOGLE_SHEET_ID looks like: 1BxiMVs0XRA5nFMKUVf...
✅ GOOGLE_SERVICE_EMAIL ends with .iam.gserviceaccount.com
✅ GOOGLE_PRIVATE_KEY starts with "-----BEGIN RSA PRIVATE KEY-----
✅ ADMIN_SECRET is at least 15 characters
✅ Google Sheet is shared with service account email
✅ Google Sheets API is enabled in Cloud Console

Once all checked, run:
```bash
npm run dev
```

🎉 **You're ready!**
