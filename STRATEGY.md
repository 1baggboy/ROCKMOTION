# ROCKMOTIONS PHOTOS - DIGITAL STRATEGY & DEPLOYMENT GUIDE

## 🚀 DEPLOYMENT GUIDE

### Step 1: Push Code to GitHub
1. Initialize a git repository: `git init`
2. Add all files: `git add .`
3. Commit changes: `git commit -m "Initial commit"`
4. Create a new repository on GitHub.
5. Add remote origin: `git remote add origin <your-repo-url>`
6. Push to GitHub: `git push -u origin main`

### Step 2: Connect to Vercel
1. Go to [Vercel.com](https://vercel.com) and sign up/log in.
2. Click "Add New..." > "Project".
3. Import your GitHub repository.
4. Vercel will automatically detect Vite. Leave the default build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click "Deploy".

### Step 3: Connect Custom Domain
1. In your Vercel project dashboard, go to "Settings" > "Domains".
2. Enter your custom domain (e.g., `rockmotions.com`).
3. Follow the instructions to configure your DNS records (A record or CNAME) with your domain registrar (Namecheap, GoDaddy, etc.).
4. Vercel automatically provisions an SSL certificate (HTTPS) for your domain.

---

## 🔍 SEO SYSTEM

### On-Page SEO Implemented
- **Meta Tags:** Included in `index.html` with relevant keywords.
- **Semantic HTML:** Used `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` for better structure.
- **Image Optimization:** All images have descriptive `alt` tags.
- **Responsive Design:** Mobile-first approach ensures Google's mobile-first indexing favors the site.

### Target Keywords
- Photographer in Egbeda Lagos
- Wedding photographer Lagos
- Event videographer Lagos
- Premium photography studio Lagos
- Best wedding videographer in Nigeria

### Next Steps for SEO
1. **Google My Business:** Claim and verify "Rockmotions Photos" on Google. Ensure the address (64 Idimu Road, Egbeda) and phone number match exactly.
2. **Schema Markup:** Add LocalBusiness schema to the `<head>` of your site to help search engines understand your business details.

---

## 📈 GROWTH STRATEGY

### 1. Instagram Content Plan
- **Mondays:** "Behind the Scenes" (Reels showing the studio setup or editing process).
- **Wednesdays:** "Client Spotlight" (Carousel posts of recent weddings/events with testimonials).
- **Fridays:** "Cinematic Teasers" (Short, high-quality video snippets of recent work).
- **Sundays:** "Photography Tips" or "What to wear to your shoot" (Value-driven content).

### 2. TikTok Strategy
- Focus on trending audio with quick transitions of before/after edits.
- "Day in the life of a Lagos Wedding Photographer".
- Show the chaos of an event vs. the beautiful final shot.

### 3. Referral System
- Offer a 10% discount on future studio sessions for clients who refer a wedding booking.
- Provide clients with a beautifully designed digital "Referral Card" they can share on WhatsApp.

### 4. Google Review Strategy
- Set up an automated WhatsApp message 3 days after delivering the final gallery:
  *"Hi [Name], we hope you loved your photos! If you have 60 seconds, we'd be incredibly grateful if you could leave us a quick review on Google: [Link]. It helps us capture more beautiful moments for people like you!"*

---

## 💬 WHATSAPP AUTOMATION SCRIPT

Set up these auto-replies in WhatsApp Business:

**1. Welcome Message (Sent when someone messages you for the first time):**
"Hello! Welcome to Rockmotions Photos 📸✨. Thank you for reaching out. Please let us know how we can help you today, or reply with:
1 - For Wedding Packages
2 - For Event Coverage
3 - For Studio Bookings
4 - To speak with a team member"

**2. Booking Confirmation (Manual or via API):**
"Hi [Name], your booking for [Service] on [Date] is confirmed! 🎉 We're excited to work with you. Please find our payment details below to secure your date: [Bank Details]. Let us know once the transfer is made."

**3. Pricing Inquiry Reply:**
"Thank you for your interest in our [Service]! Our packages start at [Price]. You can view our full pricing guide and what's included here: [Link to Website Booking Page]. Would you like to schedule a quick call to discuss your specific needs?"
