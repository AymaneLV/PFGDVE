Aymane Laffigh — Video Editor & Graphic Designer Portfolio
=========================================================

A clean, responsive portfolio website showcasing video editing and graphic design work. This static site uses plain HTML, CSS and JavaScript and is optimized for embedding hosted videos (e.g., Google Drive) within a responsive modal viewer.

Highlights
---------

- Modern, minimal design focusing on your portfolio content.
- Responsive modal viewer that handles both landscape and portrait videos without cropping.
- Touch-friendly UI, keyboard support (Esc to close modal) and mobile-friendly breakpoints.
- Resume link opens in a new tab and automatically downloads the PDF (same-origin requirement).
- Plain, dependency-free front-end — easy to host on GitHub Pages or any static host.

What’s included
----------------

- index.html — Main website markup and modal.
- style.css — All styling and responsive rules.
- script.js — Modal logic, resume download helper, and other site interactions.
- assets/ — Images, videos, and resume PDF.
- coverage/ — (Optional) test/coverage artifacts if available.

How to use / run locally
------------------------

1. Clone or download this repository.
2. Ensure the resume PDF is placed inside assets/pdf/ (same origin) so the auto-download works.
3. Open index.html in your browser (double-click or use a static server). No build tools required.

Recommended for local testing
-----------------------------
- For best parity with GitHub Pages and a local server, you can start a simple HTTP server:
  - Python 3: python -m http.server 8000; then open http://localhost:8000/
  - Node.js: use serve or http-server packages

Notes and implementation details
--------------------------------

- The modal uses an internal .iframe-wrapper to maintain a robust 16:9 experience while also allowing per-item "portrait" layouts (controlled via data attributes on items). This reduces cropping and prevents Google Drive player UIs from appearing oversized on small screens.
- The resume link opens in a new tab (target="_blank") and a JS fallback triggers a programmatic download of the same-origin PDF. The auto-download requires the file to be hosted in the same origin due to browser security restrictions.
- Comments have been intentionally removed from the main project files (index.html, style.css, script.js) for a cleaner production-ready snapshot.

Troubleshooting: EmailJS Gmail "Invalid grant"
-----------------------------------------------

If EmailJS returns an error like "Gmail_API: Invalid grant. Please reconnect your Gmail account", this means the Gmail OAuth connection used by the EmailJS service has an invalid or expired token. Common causes and fixes:

- Reconnect the Gmail service in EmailJS:
  1. Login to your EmailJS dashboard (https://dashboard.emailjs.com/).
 2. Go to Services and locate your Gmail service (your Service ID: service_2hcufh1).
 3. Choose to reconnect or re-authorize the Gmail account. Follow the Google sign-in flow to re-grant access.

- Why it happens:
  - Password changes, revoked access, or clearing saved tokens in Google can invalidate EmailJS refresh tokens.
  - The Gmail account owner revoked the EmailJS app or changed security settings.

- Alternatives & security:
  - For higher reliability or to keep credentials private, consider implementing a small server endpoint to send email (server-side EmailJS, SMTP, or another mail service). Avoid placing private keys or tokens in front-end code.

If you'd like I can help add server-side email as a secure fallback or include step-by-step screenshots for reconnecting Gmail on EmailJS.

Accessibility & UX
-------------------
- Keyboard support: press Esc to close the modal.
- The modal prevents page scrolling while open.
- Close controls are large and tap-friendly on smaller devices.

Deploying to GitHub Pages
------------------------
1. If the repository is public, push to GitHub.
2. Enable GitHub Pages under repository settings and set the source branch to main (or master) and root folder.
3. Your site should be available at https://<username>.github.io/<repo>/

Contact & Credits
-----------------
- Built for Aymane Laffigh.
- If you want improvements or help customizing the site, open an issue or contact the author directly.

License
-------
This project contains original content. If you plan to reuse large portions or publish it as your own work, please credit the author or ask for permission.
