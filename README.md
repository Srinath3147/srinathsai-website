# Srinathsai Dachepalli — Portfolio Website

Professional portfolio website at **srinathsai.com**

## 🗂️ File Structure
```
srinathsai-website/
├── index.html              # Main HTML
├── css/style.css           # Complete styling
├── js/script.js            # All interactivity
├── assets/
│   ├── images/             # Project screenshots, profile photo
│   └── resume/resume.pdf   # Your resume PDF
├── CNAME                   # GitHub Pages custom domain
├── .gitignore
└── README.md
```

## 🚀 Deployment to GitHub Pages

### Step 1: Create GitHub Repository
```bash
# Navigate to project folder
cd srinathsai-website

# Initialize Git
git init
git add .
git commit -m "Initial commit: portfolio website"

# Create repo on GitHub named 'srinathsai-website', then:
git remote add origin https://github.com/YOUR_USERNAME/srinathsai-website.git
git branch -M main
git push -u origin main
```

### Step 2: Enable GitHub Pages
1. Go to **Settings → Pages** in your GitHub repo
2. Under **Source**, select **Deploy from a branch**
3. Select **main** branch, root folder `/`
4. Click **Save**

### Step 3: Connect Custom Domain
1. In **Settings → Pages → Custom domain**, enter `srinathsai.com`
2. Check **Enforce HTTPS**

### Step 4: Configure DNS (Google Workspace Admin)
Add these DNS records in your Google Workspace / Google Domains dashboard:

| Type  | Name | Value |
|-------|------|-------|
| A     | @    | 185.199.108.153 |
| A     | @    | 185.199.109.153 |
| A     | @    | 185.199.110.153 |
| A     | @    | 185.199.111.153 |
| CNAME | www  | YOUR_USERNAME.github.io |

DNS propagation may take up to 24-48 hours.

## 🔑 Resume Access
Password: `SRINATH2026` (change in `js/script.js` line with `resumePassword`)

Place your resume PDF at: `assets/resume/resume.pdf`

## ✏️ Customization
- **Colors**: Edit CSS variables in `css/style.css` `:root`
- **Projects**: Edit the `projects` array in `js/script.js`
- **Social links**: Update URLs in `index.html`
- **Profile photo**: Replace the placeholder in the About section

## 📋 Features
- Dark/Light theme toggle
- Particle background animation
- Typing text animation
- Glassmorphism UI design
- Scroll reveal animations
- Animated skill progress bars
- Project cards with detail modals
- Password-protected resume
- Contact form (mailto)
- Fully responsive
- SEO optimized
