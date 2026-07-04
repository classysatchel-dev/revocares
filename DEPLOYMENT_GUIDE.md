# Netlify Deployment Guide for OceanStack

This guide will help you deploy your Next.js website to Netlify.

## Prerequisites

- A Netlify account (free at https://netlify.com)
- Your actual images saved in the `public/images/` directory (see IMAGE_MAPPING.md)

## Option 1: Deploy via Netlify Web Interface (Recommended)

### Step 1: Prepare Your Files

1. **Replace placeholder images** with your actual images:
   - Navigate to `public/images/` folder
   - Replace all `.jpg` files with your actual images
   - Make sure filenames match exactly (see IMAGE_MAPPING.md)

2. **Verify your package.json** has the correct scripts:
   ```json
   "scripts": {
     "dev": "next dev",
     "build": "next build",
     "start": "next start",
     "lint": "next lint"
   }
   ```

### Step 2: Create a ZIP file or Connect Git

**Option A: Manual Upload (Quick & Easy)**
1. Create a ZIP file of the entire `OceanStack` folder
2. Make sure to exclude:
   - `node_modules/` folder (will be rebuilt on Netlify)
   - `.next/` folder (build artifacts)
   - `.git/` folder if present

**Option B: Git Repository (Recommended for Updates)**
1. Initialize Git if not already done:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
2. Push to GitHub, GitLab, or Bitbucket
3. Connect your repository to Netlify

### Step 3: Deploy on Netlify

1. Log in to https://app.netlify.com
2. Click **"Add new site"** → **"Deploy manually"** (for ZIP) or **"Import from Git"** (for repository)

#### If using ZIP upload:
- Drag and drop your ZIP file
- Netlify will automatically detect Next.js and configure build settings

#### If using Git:
- Select your repository
- Configure build settings:
  - **Build command:** `npm run build`
  - **Publish directory:** `.next`
  - **Install command:** `npm install`

3. Click **"Deploy site"**

### Step 4: Configure Environment (if needed)

If your site requires environment variables:
1. Go to **Site settings** → **Environment variables**
2. Add any required variables

### Step 5: Custom Domain (Optional)

1. Go to **Domain settings**
2. Click **"Add custom domain"**
3. Follow the instructions to configure your DNS

## Option 2: Deploy via Netlify CLI

### Install Netlify CLI

```bash
npm install -g netlify-cli
```

### Login to Netlify

```bash
netlify login
```

### Deploy

```bash
# Navigate to project directory
cd "c:\Users\Fate Gaming Store\Downloads\OceanStack"

# Initialize Netlify (first time only)
netlify init

# Deploy
netlify deploy --prod
```

## Build Configuration

The project includes a `netlify.toml` file with the following configuration:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[build.environment]
  NODE_VERSION = "18"
```

## Troubleshooting

### Build Fails

1. **Check Node version:** Netlify uses Node 18 by default (specified in netlify.toml)
2. **Missing dependencies:** Make sure all dependencies are in `package.json`
3. **Check build logs:** Look for specific error messages in Netlify dashboard

### Images Not Showing

1. **Verify image paths:** Should be `/images/filename.jpg` (not `public/images/`)
2. **Check file names:** Must match exactly (case-sensitive)
3. **Verify images exist:** In `public/images/` directory

### 404 Errors on Page Routes

- Make sure `netlify.toml` includes the redirect rules (already included)
- Next.js routing should work automatically with @netlify/plugin-nextjs

## Post-Deployment Checklist

- [ ] All pages load correctly
- [ ] Images display properly
- [ ] Navigation works
- [ ] Forms function (if applicable)
- [ ] Custom domain configured (if needed)
- [ ] HTTPS enabled (automatic on Netlify)

## Updating Your Site

### Via Git (if using repository):
```bash
git add .
git commit -m "Update content"
git push
```
Netlify will automatically rebuild and deploy.

### Via Manual Upload:
1. Make changes locally
2. Create new ZIP file
3. Drag and drop to Netlify dashboard

## Important Notes

1. **First build may take 3-5 minutes**
2. **Subsequent builds are faster** (usually 1-2 minutes)
3. **Netlify provides a free subdomain** (e.g., your-site-name.netlify.app)
4. **Free tier includes:**
   - 100GB bandwidth/month
   - 300 build minutes/month
   - Automatic HTTPS
   - Continuous deployment from Git

## Support

- Netlify Docs: https://docs.netlify.com
- Next.js Docs: https://nextjs.org/docs
- Project Issues: Check build logs in Netlify dashboard

## Success!

Once deployed, your site will be available at:
- **Netlify subdomain:** `https://your-site-name.netlify.app`
- **Custom domain:** (if configured)

Share the URL to preview your live website!
