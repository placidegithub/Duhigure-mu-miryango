# How to Run DUHIGURE MU MIRYANGO

There are several ways to run this web application. Choose the method that works best for you:

## Quick Start (Windows PowerShell)

**Easiest method:** Double-click `start-server.ps1` in the project folder, or run:
```powershell
cd C:\Duhigure
.\start-server.ps1
```

---

## Method 1: Direct Browser Opening (Simplest)

1. **Navigate to the project folder** (`C:\Duhigure`)
2. **Double-click** `index.html` to open it in your default browser
3. The application will open and you can navigate between pages

**Note**: Some browsers may have restrictions on local files. If you encounter issues, use Method 2 or 3.

---

## Method 2: Using Python's Built-in Server (Recommended)

If you have Python installed:

1. **Open PowerShell** or Command Prompt
2. **Navigate to the project folder**:
   ```powershell
   cd C:\Duhigure
   ```

3. **Start the server**:
   ```powershell
   # For Python 3 (use semicolon for PowerShell, not &&)
   python -m http.server 8000
   
   # OR if python doesn't work, try:
   python3 -m http.server 8000
   ```
   
   **Note:** In PowerShell, use `;` instead of `&&` to chain commands, or run commands separately.

4. **Open your browser** and go to:
   ```
   http://localhost:8000
   ```

5. **To stop the server**, press `Ctrl + C` in the terminal

---

## Method 3: Using Node.js http-server

If you have Node.js installed:

1. **Install http-server globally** (one-time setup):
   ```powershell
   npm install -g http-server
   ```

2. **Navigate to the project folder**:
   ```powershell
   cd C:\Duhigure
   ```

3. **Start the server**:
   ```powershell
   http-server -p 8000
   ```

4. **Open your browser** and go to:
   ```
   http://localhost:8000
   ```

---

## Method 4: Using VS Code Live Server Extension

If you use Visual Studio Code:

1. **Install the Live Server extension** in VS Code
2. **Open the project folder** in VS Code
3. **Right-click** on `index.html`
4. **Select "Open with Live Server"**
5. The application will open automatically in your browser

---

## Method 5: Using PHP Built-in Server

If you have PHP installed:

1. **Open PowerShell** or Command Prompt
2. **Navigate to the project folder**:
   ```powershell
   cd C:\Duhigure
   ```

3. **Start the server**:
   ```powershell
   php -S localhost:8000
   ```

4. **Open your browser** and go to:
   ```
   http://localhost:8000
   ```

---

## Quick Start Commands

### Windows PowerShell (Recommended)
```powershell
# Navigate to project
cd C:\Duhigure

# Start Python server (if Python is installed)
python -m http.server 8000

# Then open browser to: http://localhost:8000
```

---

## Troubleshooting

### Issue: Pages don't load properly
- **Solution**: Use a local web server (Method 2, 3, or 4) instead of opening files directly

### Issue: CSS/JavaScript not loading
- **Solution**: Make sure you're using a web server, not opening files directly
- Check that all files are in the correct folder structure

### Issue: Port 8000 is already in use
- **Solution**: Use a different port number:
  ```powershell
  python -m http.server 8080
  # Then access: http://localhost:8080
  ```

### Issue: Python/Node.js not found
- **Solution**: 
  - Install Python from https://www.python.org/downloads/
  - OR Install Node.js from https://nodejs.org/
  - OR Use Method 1 (direct file opening) or Method 4 (VS Code)

---

## Testing the Application

Once running:

1. **Home Page**: Navigate to `index.html` or `http://localhost:8000/index.html`
   - View program information
   - Check social media feeds
   - Test contact form

2. **System Page**: Navigate to `system.html` or `http://localhost:8000/system.html`
   - Register a family
   - Add family members
   - Create Performance Contracts
   - View dashboard statistics

---

## Data Persistence

The application uses **Browser Local Storage** to save data. This means:
- Data is saved in your browser
- Data persists between sessions
- Data is specific to each browser
- To clear data: Open browser DevTools → Application → Local Storage → Clear

---

## Recommended Method

For development and testing, **Method 2 (Python server)** is recommended because:
- Python is commonly installed
- Simple one-command setup
- Works reliably with all browsers
- No additional installations needed

---

## Need Help?

If you encounter any issues:
1. Check that all files are in the correct locations
2. Ensure you're using a modern browser (Chrome, Firefox, Edge, Safari)
3. Check browser console for errors (F12 → Console tab)
4. Try a different method from the list above

