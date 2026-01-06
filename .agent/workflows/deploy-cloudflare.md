---
description: How to deploy the Business Idea Guesser to Cloudflare Pages
---

# Cloudflare Pages Deployment

There are two ways to deploy your project. The **Git** method is recommended for automatic updates.

## Option 1: Git Integration (Recommended)

1. **Initialize Git & Push to GitHub**:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit"
   # Create a repo on github.com and then:
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

2. **Connect to Cloudflare**:
   - Go to the [Cloudflare Dashboard](https://dash.cloudflare.com/).
   - Navigate to **Workers & Pages** > **Create Application** > **Pages** > **Connect to Git**.
   - Select your repository.

3. **Configure Build Settings**:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Build Output Directory**: `dist`
   - **Node.js Version**: Ensure it's 18 or higher (Cloudflare usually handles this).

4. **Deploy**: Click **Save and Deploy**.

---

## Option 2: CLI Deployment (Fastest, No Git)

If you don't want to use GitHub, you can deploy directly from your terminal using `wrangler`.

1. **Install Wrangler**:
   ```powershell
   npm install -g wrangler
   ```

2. **Build the Project**:
   ```powershell
   npm run build
   ```

3. **Deploy**:
   ```powershell
   npx wrangler pages deploy dist
   ```
   - Follow the prompts to log in and create a new project.
