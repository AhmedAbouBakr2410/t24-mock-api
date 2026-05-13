# T24 Mock API Server — InstantUpdate

A mock REST API server replicating T24 InstantUpdate endpoints with full field validation.

---

## 📁 Project Structure

```
mock-t24-server/
├── server.js                        # Entry point
├── package.json
├── .gitignore
├── src/
│   ├── validators.js                # Shared validation helpers
│   └── routes.js                    # All 6 endpoint handlers
└── T24_MockAPI.postman_collection.json
```

---

## 🔌 Endpoints

| # | Method | Path |
|---|--------|------|
| 1 | POST | `/api/v1/InstantUpdate/AddNewCI` |
| 2 | POST | `/api/v1/InstantUpdate/maintainaccountcycles` |
| 3 | POST | `/api/v1/InstantUpdate/defaultingaccount` |
| 4 | POST | `/api/v1/InstantUpdate/updatedefault` |
| 5 | POST | `/api/v1/InstantUpdate/settledefault` |
| 6 | POST | `/api/v1/InstantUpdate/closeaccount` |
| - | GET  | `/health` (health check) |

---

## ✅ Validation Rules Applied

- All fields are **required** → missing = `"Value required for tag <fieldName>"`
- Date fields must be **DD/MM/YYYY** format
- String-typed fields (`productType`, `applicantType`, `productStatus`, `subProductType`, `defaultStatus`, `currentCycleStatus`, `securityType`, `salaryAssigned`, `paymentFrequency`) → must be strings
- Numeric fields (`productLimit`, `installmentAmount`, `downPayment`, etc.) → must be numbers
- **Cross-field rules:**
  - `settledefault`: `defaultStatus` must be `"FS"`
  - `closeaccount`: `productStatus` must be `"C"`

---

## 🚀 Deploy to Render.com (Free)

### Step 1 — Push to GitHub
```bash
cd mock-t24-server
git init
git add .
git commit -m "T24 mock API server"
# Create a repo on github.com first, then:
git remote add origin https://github.com/YOUR_USERNAME/mock-t24-server.git
git push -u origin main
```

### Step 2 — Deploy on Render
1. Go to https://render.com → Sign up / Log in
2. Click **New** → **Web Service**
3. Connect your GitHub repo
4. Configure:
   - **Name:** `t24-mock-api`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
5. Click **Create Web Service**
6. Wait ~2 minutes → You get a URL like:
   `https://t24-mock-api.onrender.com`

### Step 3 — Verify
```
GET https://t24-mock-api.onrender.com/health
```

---

## 📬 Success Response
```json
{
  "accept": true,
  "status": "SUCCESS",
  "responseCode": "00",
  "responseMessage": "AddNewCI processed successfully",
  "timestamp": "2026-04-26T10:00:00.000Z"
}
```

## ❌ Error Response
```json
{
  "accept": false,
  "status": "ERROR",
  "responseCode": "01",
  "errors": [
    { "tag": "issuedDate", "message": "Invalid date format for <issuedDate>. Expected DD/MM/YYYY" },
    { "tag": "productLimit", "message": "Value required for tag <productLimit>" }
  ]
}
```

---

## 🧪 Testing with Postman
1. Import `T24_MockAPI.postman_collection.json` into Postman
2. Set the `base_url` variable to your Render URL
3. Run each request
