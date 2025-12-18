# Database Setup Guide

## Current Implementation

**Currently using: Browser Local Storage (NOT SQLite)**

The application currently uses **browser Local Storage** to store data. This is a temporary solution for the prototype/demonstration versions.

### Current Storage Method:
- **Location**: Browser's Local Storage (client-side only)
- **Data Format**: JSON strings
- **Storage Keys**: 
  - `duhigure_families`
  - `duhigure_members`
  - `duhigure_contracts`

### Limitations of Local Storage:
- ❌ Data is stored only in the user's browser
- ❌ Data is lost if browser cache is cleared
- ❌ Not accessible across different devices/browsers
- ❌ No server-side backup
- ❌ Limited storage capacity (~5-10MB)
- ❌ No user authentication/authorization
- ❌ Not suitable for production use

---

## Production Database Options

For production deployment at www.duhigure.rw, you'll need a proper database. Here are recommended options:

### Option 1: SQLite (Recommended for Small-Medium Scale)

**Pros:**
- ✅ Lightweight and easy to set up
- ✅ No separate server process needed
- ✅ File-based database
- ✅ Good for single-server deployments
- ✅ Easy to backup (just copy the file)

**Cons:**
- ❌ Limited concurrent writes
- ❌ Not ideal for high-traffic scenarios
- ❌ Requires backend server (Node.js, Python, PHP, etc.)

**Best for:** Small to medium deployments, single server setup

---

### Option 2: MySQL / PostgreSQL (Recommended for Production)

**Pros:**
- ✅ Robust and reliable
- ✅ Handles concurrent users well
- ✅ Industry standard
- ✅ Good for scaling
- ✅ Strong data integrity

**Cons:**
- ❌ Requires database server setup
- ❌ More complex configuration
- ❌ Needs regular maintenance

**Best for:** Production deployments, multiple users, scalability

---

### Option 3: MongoDB (NoSQL Option)

**Pros:**
- ✅ Flexible schema
- ✅ Good for rapid development
- ✅ Handles JSON data naturally

**Cons:**
- ❌ Different query language
- ❌ May require more server resources

**Best for:** Projects with changing data structures

---

## Migration Path: Local Storage → SQLite

If you want to use SQLite, here's what needs to be done:

### Step 1: Set Up Backend Server

You'll need a backend server. Options:

**A. Node.js + Express + SQLite**
```bash
npm install express sqlite3
```

**B. Python + Flask + SQLite**
```bash
pip install flask sqlite3
```

**C. PHP + SQLite**
```php
// PHP has built-in SQLite support
```

### Step 2: Create Database Schema

**SQLite Database Structure:**

```sql
-- Families Table
CREATE TABLE families (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    family_name TEXT NOT NULL,
    family_head TEXT NOT NULL,
    sector TEXT NOT NULL,
    cell TEXT NOT NULL,
    village TEXT NOT NULL,
    house_number TEXT,
    phone TEXT NOT NULL,
    email TEXT,
    registered_by TEXT NOT NULL,
    registrar_name TEXT NOT NULL,
    registration_date DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Members Table
CREATE TABLE members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    family_id INTEGER NOT NULL,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    date_of_birth DATE NOT NULL,
    gender TEXT NOT NULL,
    relationship TEXT NOT NULL,
    education TEXT,
    occupation TEXT,
    id_number TEXT,
    registration_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (family_id) REFERENCES families(id)
);

-- Contracts Table
CREATE TABLE contracts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL, -- 'family' or 'member'
    family_id INTEGER NOT NULL,
    member_id INTEGER, -- NULL for family contracts
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    target_value TEXT,
    status TEXT DEFAULT 'active',
    progress INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (family_id) REFERENCES families(id),
    FOREIGN KEY (member_id) REFERENCES members(id)
);
```

### Step 3: Create API Endpoints

Replace Local Storage calls with API calls:

**Current (Local Storage):**
```javascript
families.push(familyData);
saveData(); // Saves to localStorage
```

**New (API Call):**
```javascript
fetch('/api/families', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(familyData)
})
.then(response => response.json())
.then(data => {
    // Handle response
});
```

### Step 4: Update JavaScript Files

Replace all `localStorage` operations in `js/system.js` with API calls.

---

## Quick Start: SQLite Setup (Node.js Example)

If you want me to set up SQLite integration, I can create:

1. **Backend server** (Node.js/Express)
2. **Database schema** and initialization
3. **API endpoints** for CRUD operations
4. **Updated frontend** to use API instead of Local Storage

Would you like me to:
- ✅ Set up SQLite with Node.js backend?
- ✅ Set up SQLite with Python/Flask backend?
- ✅ Set up MySQL/PostgreSQL instead?
- ✅ Keep Local Storage for now (prototype only)?

---

## Current Data Location

Right now, data is stored in:
- **Browser**: Each user's browser Local Storage
- **Location**: Browser DevTools → Application → Local Storage → `http://localhost:8000` (or your domain)

To view current data:
1. Open browser DevTools (F12)
2. Go to Application tab
3. Click Local Storage
4. View the stored JSON data

---

## Recommendation

For **www.duhigure.rw** production deployment:

1. **Start with SQLite** if you expect moderate traffic
2. **Upgrade to MySQL/PostgreSQL** if you need to scale
3. **Set up proper authentication** for admin access
4. **Implement data backup** procedures
5. **Add data export** functionality

Let me know which database solution you'd like, and I can help implement it!

