# Deployment Guide (Hostinger)

This guide walks you through deploying your Next.js portfolio on Hostinger. Since this is a standard Next.js (Node.js) application, Hostinger's VPS or advanced shared hosting with Node.js support is required.

## 1. Push to GitHub

Before deploying, ensure your code is hosted on GitHub.

1. Go to [GitHub](https://github.com) and create a new private repository (e.g., `saad-portfolio`).
2. Run these commands in your local terminal:
   ```bash
   git add .
   git commit -m "Initial commit for deployment"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/saad-portfolio.git
   git push -u origin main
   ```

## 2. Prepare Hostinger Environment

You have two main paths on Hostinger. 

### Option A: Cloud / VPS (Recommended for Next.js App Router)
1. Provision an Ubuntu VPS on Hostinger.
2. SSH into your server.
3. Install Node.js, npm, and PM2 (a process manager).
4. Clone your repository.
5. Set up a reverse proxy using Nginx to point your domain (saadzaib.com) to the local Node.js port (e.g., 3000).

### Option B: Node.js Hosting (If available on your plan)
Hostinger offers specific Node.js hosting interfaces on some plans:
1. Log into your Hostinger hPanel.
2. Navigate to your website dashboard.
3. Look for the **Node.js** section.
4. Connect your GitHub repository directly from the hPanel interface.

## 3. Configure Environment Variables

Next.js requires environment variables to function correctly in production (specifically your Resend API key for the contact form).

On your Hostinger server or through the hPanel, create a `.env.local` file in your project root with the following:

```env
RESEND_API_KEY=re_your_live_api_key_here
```

## 4. Build and Start the Application

Once your code is on the server and environment variables are set:

1. Install dependencies:
   ```bash
   npm install
   ```
2. Build the Next.js production bundle:
   ```bash
   npm run build
   ```
3. Start the application (using PM2 is highly recommended to keep it running):
   ```bash
   pm2 start npm --name "saad-portfolio" -- run start
   ```

## 5. Domain & SSL

1. Ensure your domain (`saadzaib.com`) is pointing to your Hostinger server's IP address.
2. Install an SSL certificate (Hostinger provides free Let's Encrypt certificates via their hPanel, or use `certbot` if on a VPS).
3. Verify your site is accessible securely via `https://saadzaib.com`.
