# Deployment Guide - www.duhigure.rw

## Current Status

✅ **Local Development Files Created**  
❌ **Not Yet Deployed to www.duhigure.rw**

The application is currently only available locally on your computer. To make it accessible at www.duhigure.rw, you need to deploy it to a web server.

---

## Steps to Deploy to www.duhigure.rw

### Step 1: Choose a Web Hosting Provider

You'll need web hosting that supports:
- Static HTML/CSS/JavaScript files
- (Optional) Backend server if you add database functionality

**Recommended Hosting Options:**

1. **Traditional Web Hosting** (cPanel, etc.)
   - Upload files via FTP/SFTP
   - Works with any hosting provider
   - Examples: Bluehost, Hostinger, local Rwandan hosting providers

2. **GitHub Pages** (Free)
   - Free hosting for static sites
   - Easy deployment via Git
   - URL: `yourusername.github.io/duhigure`

3. **Netlify** (Free tier available)
   - Easy deployment
   - Free SSL certificate
   - Good performance

4. **Vercel** (Free tier available)
   - Easy deployment
   - Good for static sites

5. **Local Rwandan Hosting**
   - Check with local ISPs or hosting providers in Rwanda
   - May offer better local performance

### Step 2: Register/Configure Domain

1. **Domain Registration**
   - Ensure www.duhigure.rw is registered
   - Point DNS to your hosting provider
   - Configure DNS records (A record, CNAME)

2. **DNS Configuration**
   ```
   Type    Name    Value
   A       @       [Your server IP]
   CNAME   www     [Your hosting provider]
   ```

### Step 3: Prepare Files for Deployment

**Files to Upload:**
```
Duhigure/
├── index.html
├── guide.html
├── system.html
├── css/
│   ├── style.css
│   └── system.css
├── js/
│   ├── main.js
│   ├── system.js
│   └── social-media.js
├── images/
│   └── (your image files)
└── (any other assets)
```

**Files NOT to Upload:**
- `README.md`
- `HOW_TO_RUN.md`
- `DATABASE_SETUP.md`
- `SOCIAL_MEDIA_SETUP.md`
- `DEPLOYMENT_GUIDE.md`
- `start-server.ps1`
- `.git/` (if using version control)

### Step 4: Upload Files

**Method 1: FTP/SFTP (Traditional Hosting)**
1. Use FTP client (FileZilla, WinSCP, etc.)
2. Connect to your hosting server
3. Upload all files to `public_html/` or `www/` directory
4. Ensure `index.html` is in the root directory

**Method 2: cPanel File Manager**
1. Log into cPanel
2. Open File Manager
3. Navigate to `public_html/`
4. Upload files (drag and drop or upload)

**Method 3: Git Deployment (GitHub Pages/Netlify)**
```bash
git init
git add .
git commit -m "Initial deployment"
git push origin main
```

### Step 5: Configure Web Server

**Apache Configuration (.htaccess)**
Create `.htaccess` file in root directory:
```apache
# Enable rewrite engine
RewriteEngine On

# Redirect www to non-www (or vice versa)
RewriteCond %{HTTP_HOST} ^duhigure\.rw [NC]
RewriteRule ^(.*)$ http://www.duhigure.rw/$1 [L,R=301]

# Set default index file
DirectoryIndex index.html

# Enable compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>
```

**Nginx Configuration**
```nginx
server {
    listen 80;
    server_name www.duhigure.rw duhigure.rw;
    
    root /var/www/duhigure;
    index index.html;
    
    location / {
        try_files $uri $uri/ =404;
    }
}
```

### Step 6: SSL Certificate (HTTPS)

**Important:** Use HTTPS for security, especially for data entry.

**Options:**
1. **Let's Encrypt** (Free)
   - Automatic SSL certificate
   - Most hosting providers offer this
   - Valid for 90 days, auto-renewal

2. **Hosting Provider SSL**
   - Many providers include free SSL
   - Check with your hosting provider

3. **Cloudflare** (Free)
   - Free SSL certificate
   - CDN and security features
   - Easy setup

### Step 7: Test Deployment

After uploading, test:
1. ✅ Visit www.duhigure.rw
2. ✅ Check all pages load correctly
3. ✅ Test forms and functionality
4. ✅ Check images load
5. ✅ Test on mobile devices
6. ✅ Verify HTTPS is working

### Step 8: Update Social Media URLs

Before going live:
1. Update Twitter/X URLs in `index.html` and `js/social-media.js`
2. Update Facebook URLs in `index.html` and `js/social-media.js`
3. See `SOCIAL_MEDIA_SETUP.md` for details

---

## Post-Deployment Checklist

- [ ] Domain is pointing to correct server
- [ ] All files uploaded correctly
- [ ] `index.html` loads as homepage
- [ ] All pages accessible (index.html, guide.html, system.html)
- [ ] CSS and JavaScript files loading
- [ ] Images displaying correctly
- [ ] Forms working (test registration)
- [ ] HTTPS/SSL certificate installed
- [ ] Social media links updated
- [ ] Contact information is correct
- [ ] Mobile responsive design working
- [ ] Tested in different browsers

---

## Database Setup (For Production)

**Important:** Before going live with real data:

1. **Set up proper database** (see `DATABASE_SETUP.md`)
   - Replace Local Storage with SQLite/MySQL
   - Set up backend API
   - Implement data backup

2. **Security Considerations:**
   - Add user authentication for admin access
   - Implement data validation on server-side
   - Set up regular backups
   - Add rate limiting for forms

---

## Maintenance

**Regular Tasks:**
- Backup database regularly
- Monitor website performance
- Update content as needed
- Keep software/hosting updated
- Monitor for security issues

---

## Need Help?

If you need assistance with:
- Setting up hosting
- Configuring domain DNS
- Deploying files
- Setting up database
- SSL certificate setup

Contact your hosting provider or a web developer for assistance.

---

## Quick Deployment Commands

**If using Git + GitHub Pages:**
```bash
cd C:\Duhigure
git init
git add .
git commit -m "Deploy to production"
git branch -M main
git remote add origin [your-github-repo-url]
git push -u origin main
```

Then enable GitHub Pages in repository settings.

---

**Note:** The application is ready for deployment. All you need is web hosting and domain configuration!

