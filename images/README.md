# Images Folder

This folder is for storing images used in the DUHIGURE MU MIRYANGO website.

## Hero Image

The hero image is currently using an Unsplash image URL. To use your own image:

1. **Add your image file** to this folder (e.g., `hero-image.jpg`)
2. **Recommended specifications:**
   - Format: JPG or PNG
   - Size: 1200x800 pixels or larger
   - File size: Under 500KB for faster loading
   - Content: Should represent family, community, or development themes

3. **Update `index.html`** line ~59:
   ```html
   <img src="images/hero-image.jpg" alt="..." class="...">
   ```

## Image Suggestions

Good hero images for this project would show:
- Families working together
- Community meetings or gatherings
- People in Rwanda/African context
- Development and progress themes
- Unity and collaboration

## Free Image Resources

- **Unsplash**: https://unsplash.com (free high-quality photos)
- **Pexels**: https://pexels.com (free stock photos)
- **Pixabay**: https://pixabay.com (free images)

Search terms: "family", "community", "Rwanda", "African family", "development", "unity"

## Current Image

The current hero image is loaded from Unsplash and shows a community/family theme. If the image doesn't load, it will fallback to `images/hero-image.jpg` if you add one.

