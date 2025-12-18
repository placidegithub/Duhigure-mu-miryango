# Social Media Links Setup

## Current Status

The social media section is now **fully clickable**! Users can:
- Click on individual posts to visit Twitter/X or Facebook
- Click "Follow Us" buttons in the card headers
- Click "Visit Our Twitter/Facebook Page" buttons
- Click social media icons in the footer

## Update Social Media URLs

When you have your actual social media pages, update the URLs in these files:

### 1. `index.html` - Update these URLs:

**Line ~256** (Twitter header button):
```html
<a href="https://twitter.com/duhigure_rw" target="_blank" ...>
```
Replace `duhigure_rw` with your actual Twitter/X handle.

**Line ~262** (Twitter button):
```html
<a href="https://twitter.com/duhigure_rw" target="_blank" ...>
```

**Line ~268** (Facebook header button):
```html
<a href="https://facebook.com/duhigure.rw" target="_blank" ...>
```
Replace `duhigure.rw` with your actual Facebook page username or ID.

**Line ~274** (Facebook button):
```html
<a href="https://facebook.com/duhigure.rw" target="_blank" ...>
```

**Line ~365** (Footer Twitter):
```html
<a href="https://twitter.com/duhigure_rw" target="_blank" ...>
```

**Line ~368** (Footer Facebook):
```html
<a href="https://facebook.com/duhigure.rw" target="_blank" ...>
```

**Line ~371** (Footer Instagram):
```html
<a href="https://instagram.com/duhigure.rw" target="_blank" ...>
```

### 2. `js/social-media.js` - Update these URLs:

**Line ~69** (Twitter post click):
```javascript
window.open('https://twitter.com/duhigure_rw', '_blank');
```

**Line ~133** (Facebook post click):
```javascript
window.open('https://facebook.com/duhigure.rw', '_blank');
```

## Example URLs Format

- **Twitter/X**: `https://twitter.com/YOUR_HANDLE` or `https://x.com/YOUR_HANDLE`
- **Facebook**: `https://facebook.com/YOUR_PAGE_USERNAME` or `https://www.facebook.com/YOUR_PAGE_ID`
- **Instagram**: `https://instagram.com/YOUR_USERNAME`

## Features Added

✅ Clickable social media cards  
✅ "Follow Us" buttons in headers  
✅ "Visit Page" buttons below feeds  
✅ Clickable individual posts  
✅ Footer social media icons  
✅ Hover effects for better UX  
✅ Visual indicators (arrows) showing links are clickable  

## Testing

After updating URLs:
1. Refresh the page
2. Click on Twitter posts/cards - should open Twitter
3. Click on Facebook posts/cards - should open Facebook
4. Click footer icons - should open respective pages
5. All links should open in new tabs (`target="_blank"`)

## Note

The feeds currently show sample data. To display real feeds:
1. Get API credentials from Twitter/X and Facebook
2. Update the API calls in `js/social-media.js`
3. See comments in the code for API integration instructions

