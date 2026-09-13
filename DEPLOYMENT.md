# Netlify Deployment Guide for Ajeet Yadav Portfolio

Your portfolio is fully configured and ready to be deployed on **Netlify** with [netlify.toml](file:///c:/Users/ajeet.yadav/OneDrive%20-%20In2IT%20Technologies%20Pvt%20Ltd/Desktop/MyPortfolio/netlify.toml).

---

## 🚀 Method 1: Instant Drag & Drop (Fastest — 15 Seconds, Free)

1. Open your browser and go to: **[https://app.netlify.com/drop](https://app.netlify.com/drop)**
2. Sign in to your Netlify account (or create a free account with GitHub/Google).
3. Open your File Explorer and locate your portfolio folder:
   ```
   C:\Users\ajeet.yadav\OneDrive - In2IT Technologies Pvt Ltd\Desktop\MyPortfolio
   ```
4. **Drag and drop** the `MyPortfolio` folder directly onto the Netlify Drop webpage.
5. Within 10 seconds, Netlify will deploy your site and provide a live URL (e.g., `https://random-name.netlify.app`).
6. **Change Site Name (Optional)**:
   - In your Netlify dashboard, click **Site configuration** -> **Change site name**.
   - Change it to something professional like `ajeet-yadav-qa` so your URL becomes:
     `https://ajeet-yadav-qa.netlify.app`

---

## 🔗 Method 2: Connect via GitHub (Automatic Continuous Deployment)

If you want the site to automatically update whenever you commit changes:

1. Create a new repository on [GitHub](https://github.com/new) named `MyPortfolio` or `qa-portfolio`.
2. In your terminal inside `MyPortfolio`, run:
   ```bash
   git remote add origin https://github.com/<your-github-username>/MyPortfolio.git
   git branch -M main
   git push -u origin main
   ```
3. Go to [https://app.netlify.com](https://app.netlify.com) -> click **"Add new site"** -> **"Import an existing project"**.
4. Select **GitHub** and choose your repository.
5. Netlify will automatically detect [netlify.toml](file:///c:/Users/ajeet.yadav/OneDrive%20-%20In2IT%20Technologies%20Pvt%20Ltd/Desktop/MyPortfolio/netlify.toml). Click **"Deploy site"**!

---

## 💻 Method 3: Using Netlify CLI (Terminal)

1. Install Netlify CLI globally:
   ```bash
   npm install -g netlify-cli
   ```
2. Log in to your Netlify account:
   ```bash
   netlify login
   ```
3. Deploy to production:
   ```bash
   netlify deploy --prod --dir=.
   ```

---

## ⚙️ Configuration Details
- **Publish Directory**: `.` (Root)
- **Configuration File**: `netlify.toml`
- **Security Headers**: X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy.
- **Cache Optimization**: 1-year immutable caching for static assets (`/assets/*`), instant revalidation for HTML.
