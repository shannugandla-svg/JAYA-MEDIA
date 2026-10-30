# Jaya Media — Luxury Event Management Portfolio

A simple, elegant, high-performance portfolio website for **Jaya Media**, a premier bespoke event management and wedding planning atelier serving **India** and worldwide destinations. Inspired by the editorial elegance, rich photography, and warm ambiance of luxury event studios like Alankaran.

---

## 🌟 Highlights

- **Aesthetic & Feel:** Warm ivory, deep espresso, and regal antique gold palette with classic serif headings (`Cormorant Garamond` & `Cinzel`) and ultra-readable modern typography (`Plus Jakarta Sans`).
- **Complete Single-Page Flow:**
  1. **Top Announcement Bar:** Immediate location & phone/email visibility.
  2. **Sticky Header & Mobile Menu:** Responsive navigation with a slide-down mobile drawer and prominent "Plan Your Event" CTA.
  3. **Hero Section:** Full-width atmospheric imagery, luxury tagline, and trust highlights strip.
  4. **Portfolio Grid (Work):** 7 signature photographic productions across Weddings, Corporate Events, and Brand Promotions. Includes instant category filters and an interactive **Lightbox Modal**.
  5. **Services Section:** 6 clean, scannable service cards with one-click "Inquire About This" buttons that jump to and pre-select the service on the contact form.
  6. **About Section:** Studio story, core 3-pillar philosophy (*Listen, Architect, Deliver*), and space for team/creative director photo.
  7. **Testimonials (Words):** 3 elegant client review cards with quotation styling, clearly marked as sample reviews.
  8. **Contact & Enquiry Section:** Direct phone/WhatsApp, email, and Instagram links paired with an accessible, real-time validated inquiry form.
  9. **Direct WhatsApp Inquiry Submission:** When a client fills the form and taps "Send Inquiry on WhatsApp", all their event details (Name, Phone, Event Type, Date, Venue, Guest Count, Vision) are formatted and sent directly to your WhatsApp (`+91 9948705116`), with a green success confirmation on the page (no email ID or third-party email server needed).
  10. **Floating WhatsApp Button:** Accessible bottom-right action button for instant client connection.

---

## 🚀 Quick Start (How to Preview)

No runtime or build tools (Node.js, npm, Python) are required! This site is 100% lightweight vanilla HTML, CSS, and JavaScript.

### Option 1: Direct File Open
Double-click `index.html` in Windows Explorer or drag it into any web browser (Chrome, Edge, Safari, Firefox).

### Option 2: VS Code Live Server
If using VS Code or Antigravity IDE, right-click `index.html` and choose **"Open with Live Server"**.

---

## 📝 Where to Update Your Details

### Method 1: The Quick Config File (`js/config.js`) — *Recommended*
Open `js/config.js` in any text editor. Update the fields in `SITE_CONFIG`:

```javascript
const SITE_CONFIG = {
  businessName: "Alankriti Events & Weddings",
  businessTagline: "Luxury Weddings & Bespoke Event Experiences",
  location: "Mumbai & Global Destinations",
  phoneDisplay: "+91 98765 43210",
  phoneNumberClean: "+919876543210",
  email: "concierge@alankritievents.com",
  instagramUrl: "https://instagram.com/alankritievents",
  instagramHandle: "@alankritievents",
  // ...
};
```
The site automatically injects these values into navigation, hero, contact cards, phone links, email links, and WhatsApp triggers!

### Method 2: Direct HTML Editing (`index.html`)
You can also open `index.html` directly and replace any text or markup as you prefer.

---

## 📋 Checklist of Placeholders to Replace Before Publishing

Your core business identity and direct contact channels are now fully configured:

| Detail | Value / Setting | Status |
| :--- | :--- | :--- |
| **Business Name** | **Jaya Media** | ✅ Configured |
| **Service Area** | **India & Worldwide Destinations** | ✅ Configured |
| **Studio Address** | **H.NO, 1-146/3, Balaji Enclave, Mothinagar, Borabanda, Hyderabad, Telangana 500114** | ✅ Configured |
| **Phone Number** | **+91 9948705116** (Click-to-call: `tel:+919948705116`) | ✅ Configured |
| **WhatsApp Chat** | **+91 9948705116** (`https://wa.me/919948705116`) | ✅ Configured |
| **Inquiry Email** | **jayamediaservice@gmail.com** (`mailto:jayamediaservice@gmail.com`) | ✅ Configured |
| **Instagram Profile** | **[@jayamedia07](https://www.instagram.com/jayamedia07/)** | ✅ Configured |
| **Portfolio Images** | 7 real client projects added across Weddings, Corporate Summits, Brand Launches, and Diamond Expo Pavilions | ✅ Active Real Work |
| **Hero Background** | 3-slide auto-rotating showcase with middle side arrows & centered controls | ✅ Active Real Work |
| **Team / BTS Photo** | Replace sample photo with a portrait of you or your team | 📸 Optional |
| **Testimonials** | Replace sample reviews with genuine client quotes and permissions | ✍️ Optional |

---

## 📸 How to Update Portfolio Items & Images

In `index.html`, each portfolio item is an `<article class="portfolio-card">`:

```html
<article class="portfolio-card" data-category="wedding">
  <div class="portfolio-card-media">
    <span class="portfolio-sample-badge">Sample Project</span>
    <span class="portfolio-type-pill">Luxury Wedding</span>
    <img 
      src="images/your-wedding-photo.jpg" 
      alt="Description of your event" 
      class="portfolio-card-img" 
      loading="lazy"
    >
  </div>
  <div class="portfolio-card-content">
    <div class="portfolio-location">
      <span>Udaipur / Your Location</span>
    </div>
    <h3 class="portfolio-title">Your Event Title</h3>
    <p class="portfolio-desc">Brief 1-2 sentence description of the setup and styling.</p>
    <div class="portfolio-card-footer">
      <button class="portfolio-view-btn">View Details &rarr;</button>
    </div>
  </div>
</article>
```

- To change categories, adjust `data-category` (`wedding`, `corporate`, or `private`).
- When ready to publish real work, remove the `<span class="portfolio-sample-badge">Sample Project</span>` tag and the sample notice pill in the section header.

---

## ✉️ How the Contact Form Works

1. **In-Page Submission (No External Redirects):**
   - The client completes the enquiry form on the website.
   - On clicking **"Send Enquiry"**, the form validates all required fields (**Full Name**, **Email Address**, and **Phone Number**).
   - The enquiry is dispatched in the background via asynchronous `fetch` to `jayamediaservice@gmail.com`.
   - The website stays right on the same page — it **does not open any mail app** and **does not redirect to any third-party page**.
2. **Instant Green Font Confirmation:**
   - Immediately upon submission, an elegant confirmation block appears in **green font**:
     ```
     ✓ Send Successfully!
     Thank you, [Client Name]. Your celebration enquiry has been sent to Jaya Media...
     ```
   - The submit button transitions to a green **✓ Sent Successfully!** state.
   - Form fields reset smoothly, allowing the client to continue browsing the portfolio.
3. **Form Activation Note (First Submission):**
   - When the first enquiry is submitted, FormSubmit sends a one-time activation email to `jayamediaservice@gmail.com`. Simply click "Activate Form" once to start receiving all incoming submissions directly in your inbox.

---

## 🎨 Color Palette & Styling Customization

All colors, fonts, and spacings are organized at the top of `css/style.css` in `:root`:

```css
:root {
  --color-primary: #181614;       /* Deep rich espresso */
  --color-gold: #c5a059;          /* Antique gold accent */
  --color-bg-light: #faf8f5;      /* Warm ivory background */
  --color-bg-cream: #f4efe7;      /* Warm stone secondary background */
  --color-text-main: #24211e;     /* Primary text */
  --color-text-muted: #6b6660;    /* Secondary text */
}
```
You can change any hex code in this section to adapt the website to your brand guidelines in seconds.

---

## 🌐 Free Hosting & Deployment Options

This website requires no server and can be hosted for free on:
- **Netlify:** Drag and drop the `JAYA MEDIA` folder onto [Netlify Drop](https://app.netlify.com/drop).
- **GitHub Pages:** Push this folder to a GitHub repository and enable GitHub Pages in Settings.
- **Vercel:** Run `vercel` or link your repository on [Vercel](https://vercel.com).
- **Traditional Hosting (cPanel / Hostinger / GoDaddy):** Upload all files (`index.html`, `css/`, `js/`) to `public_html`.

