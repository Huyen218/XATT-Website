XATT WEBSITE — SEO & SOCIAL SHARING UPDATE

Files to copy into the project:

1) index.html
   Replace: XATT-Website/index.html

2) public/og-image.png
   Copy to: XATT-Website/public/og-image.png
   This is the 1200x630 social preview image used by Open Graph and Twitter Card.

3) public/apple-touch-icon.png
   Copy to: XATT-Website/public/apple-touch-icon.png
   Used when saving the website to an iPhone/iPad home screen.

4) public/robots.txt
   Copy to: XATT-Website/public/robots.txt

5) public/sitemap.xml
   Copy to: XATT-Website/public/sitemap.xml

No React components, CSS, music files, or existing favicon were changed.
The canonical URL and social metadata use:
https://xatt-website.vercel.app/

After copying:
- Run: npm run build
- Then: git add index.html public/og-image.png public/apple-touch-icon.png public/robots.txt public/sitemap.xml
- git commit -m "Add SEO and social sharing metadata"
- git push

Vercel should deploy automatically after the push.
Social platforms may cache old previews; use their sharing/debugger tools to refresh the URL preview if needed.
