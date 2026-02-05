# Deployment Guide

How to deploy your educational module to the web.

## Option 1: Firebase Hosting (Recommended)

Firebase provides free hosting with HTTPS and integrates with the progress tracking.

### Setup

1. **Create Firebase Project**
   - Go to https://console.firebase.google.com
   - Click "Create a project"
   - Follow the setup wizard

2. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   firebase login
   ```

3. **Initialize Firebase**
   ```bash
   firebase init
   ```
   - Select "Hosting"
   - Choose your project
   - Set public directory to `dist`
   - Configure as single-page app: Yes

4. **Configure Environment**

   Create `.env` file:
   ```
   VITE_FIREBASE_API_KEY=your-api-key
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   VITE_FIREBASE_APP_ID=your-app-id
   ```

5. **Deploy**
   ```bash
   npm run build
   firebase deploy
   ```

Your site will be live at `https://your-project.web.app`

### Enable Firestore (for progress tracking)

1. In Firebase Console, go to Firestore Database
2. Click "Create database"
3. Start in test mode (or set up rules)
4. Choose a location

## Option 2: Vercel

Vercel offers easy deployment with automatic builds.

### Setup

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push
   ```

2. **Connect to Vercel**
   - Go to https://vercel.com
   - Import your GitHub repository
   - Vercel auto-detects Vite configuration

3. **Add Environment Variables**
   - In Vercel dashboard, go to Settings > Environment Variables
   - Add your Firebase config variables

4. **Deploy**
   - Push to main branch to trigger deploy
   - Or click "Deploy" in Vercel dashboard

## Option 3: GitHub Pages

Free hosting directly from your repository.

### Setup

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.js**
   ```javascript
   export default defineConfig({
     base: '/your-repo-name/',
     // ... other config
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

Your site will be at `https://username.github.io/your-repo-name/`

## Demo Mode vs Firebase Mode

The template supports two modes:

### Demo Mode (No Firebase)
- Progress saved to browser localStorage
- No login required
- Good for testing and demos
- Set `VITE_DEMO_MODE=true` in `.env`

### Firebase Mode
- Progress saved to Firestore
- Student/teacher login
- Class management
- Set Firebase config in `.env`

## Custom Domain

### Firebase
1. In Firebase Console, go to Hosting
2. Click "Add custom domain"
3. Follow verification steps

### Vercel
1. In Project Settings, go to Domains
2. Add your domain
3. Update DNS records as instructed

## Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### Firebase Deploy Fails
```bash
# Re-authenticate
firebase logout
firebase login
firebase deploy
```

### Environment Variables Not Loading
- Ensure `.env` file is in project root
- Restart dev server after changing `.env`
- Variables must start with `VITE_`

## Production Checklist

- [ ] All exercises tested
- [ ] Solution code verified
- [ ] Environment variables set
- [ ] Firebase rules configured (if using)
- [ ] Custom domain configured (optional)
- [ ] Analytics enabled (optional)
