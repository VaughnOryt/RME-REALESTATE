# Netlify Deployment Guide

## Required Environment Variables

You **MUST** add these environment variables in your Netlify dashboard:

1. Go to: **Site settings → Environment variables**
2. Add the following variables (get values from your `.env.local` file):

```
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_GEMINI_API_KEY=your_gemini_key
```

## Deployment Steps

1. Push your code to GitHub
2. Connect repository to Netlify
3. Add environment variables (see above)
4. Deploy!

Build command: `npm run build`
Publish directory: `dist`

## Fixed Issues

✅ Tailwind CSS now properly installed (no CDN)
✅ index.css created
✅ netlify.toml configured
⚠️ **YOU MUST** add Firebase environment variables manually
