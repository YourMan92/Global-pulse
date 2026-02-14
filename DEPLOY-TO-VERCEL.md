# ▲ Deploy to Vercel - 3 Minutes

## Prerequisites
✅ Code uploaded to GitHub (if not, see HOW-TO-UPLOAD.md)

## Steps

### 1. Go to Vercel
https://vercel.com

### 2. Sign Up/Login
- Click "Sign Up"
- Continue with GitHub
- Authorize Vercel

### 3. Create New Project
- Click "Add New..." → "Project"
- Click "Import" next to your `global-pulse` repo
- (If you don't see it, click "Adjust GitHub App Permissions")

### 4. Configure (Auto-Detected!)
- Framework Preset: **Vite** ✅ (auto-detected)
- Build Command: `npm run build` ✅
- Output Directory: `dist` ✅
- All good? Click "Deploy"!

### 5. Wait for Deploy
- Vercel builds your app (1-2 minutes)
- Shows confetti when done! 🎊

### 6. Get Your URL
- Copy your URL: `https://your-app.vercel.app`
- Click "Visit" to test

### 7. Test It!
- Visit your URL
- Create an account
- Send a message
- It works! 🎉

## 💰 Cost
- **100% FREE** for personal projects
- Unlimited deployments
- Perfect for starting out!

## 🔧 Settings (Optional)

### Custom Domain
- Project Settings → Domains
- Add your domain
- Vercel handles SSL automatically

### Environment Variables
- Project Settings → Environment Variables
- Add any API keys here
- Not needed for basic setup

## 📊 Monitoring
- Click "Analytics" to see traffic
- Click "Deployments" to see history
- Built-in performance monitoring

## ❌ Problems?

### Build Failed?
- Click the failed deployment
- Read the build logs
- Check for errors in package.json

### App Won't Load?
- Check browser console (F12)
- Look for errors
- Try incognito mode

### Functions Timing Out?
- Upgrade to Pro if needed ($20/month)
- Or use Railway instead (see DEPLOY-TO-RAILWAY.md)

## 🔄 Auto-Deploy
Every time you push to GitHub:
- Vercel automatically rebuilds
- New version goes live
- No manual deployment needed!

## ✅ You're Live!
Your global chat is now live on Vercel! 🌍

Share your URL and watch your community grow!

---

**Pro Tip:** Vercel is faster but Railway has better logs for debugging.
