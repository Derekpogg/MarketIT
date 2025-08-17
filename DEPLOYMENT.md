# 🚀 Market IT Website Deployment Guide

## 📋 Prerequisites

1. **GitHub Account** - [Create one here](https://github.com)
2. **Git installed** on your computer
3. **Netlify Account** - [Create one here](https://netlify.com)

## 🔧 Step 1: Set Up Git Repository

### Install Git (if not already installed)
- **Windows**: Download from [git-scm.com](https://git-scm.com)
- **Mac**: `brew install git`
- **Linux**: `sudo apt-get install git`

### Initialize Git Repository
```bash
cd website-project
git init
git add .
git commit -m "Initial commit: Market IT website"
```

### Create GitHub Repository
1. Go to [github.com](https://github.com)
2. Click "New repository"
3. Name it: `market-it-website`
4. Make it **Public** (for free hosting)
5. Don't initialize with README (we already have one)

### Connect and Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/market-it-website.git
git branch -M main
git push -u origin main
```

## 🌐 Step 2: Deploy to Netlify

### Option A: Drag & Drop (Quick)
1. Go to [netlify.com](https://netlify.com)
2. Sign up/Login
3. Drag your `website-project` folder to the deploy area
4. Your site will be live in seconds!

### Option B: Git Integration (Recommended)
1. In Netlify, click "New site from Git"
2. Choose GitHub
3. Select your `market-it-website` repository
4. Deploy settings:
   - **Build command**: Leave empty
   - **Publish directory**: `.` (root)
5. Click "Deploy site"

## 🔗 Step 3: Custom Domain (Optional)

1. In Netlify dashboard, go to "Domain settings"
2. Click "Add custom domain"
3. Enter your domain (e.g., `marketit.com`)
4. Follow DNS configuration instructions

## 📱 Step 4: Test Everything

1. **Test the contact form** on your live site
2. **Check mobile responsiveness**
3. **Verify all links work**
4. **Test Formspree integration**

## 🔄 Step 5: Future Updates

### To update your website:
```bash
git add .
git commit -m "Update: [describe changes]"
git push origin main
```
Netlify will automatically redeploy!

## 🎯 What You Get

- ✅ **Professional hosting** with global CDN
- ✅ **Automatic deployments** from Git
- ✅ **Custom domain support**
- ✅ **SSL certificate** (automatic)
- ✅ **Analytics** and performance insights
- ✅ **Form handling** with Formspree

## 🆘 Troubleshooting

### Form not working?
- Check Formspree redirect settings
- Verify form ID is correct

### Site not loading?
- Check Netlify build logs
- Verify file paths are correct

### Need help?
- Check Netlify documentation
- Contact Netlify support

---

**Your Market IT website will be live at:**
`https://your-site-name.netlify.app`

**Custom domain (if set up):**
`https://yourdomain.com`
