# Saad Zaib | Senior Full-Stack Engineer Portfolio

Welcome to the source code for my personal portfolio! This repository houses the code for my professional website, showcasing my experience in **Laravel**, **React/Next.js**, and **AI-driven Automation (n8n)**.

## 🚀 Tech Stack

This project is built with modern web technologies focusing on performance, SEO, and rich aesthetics:

- **Framework:** [Next.js 15 (App Router)](https://nextjs.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Content:** MDX (`next-mdx-remote`) for dynamic blog and case study rendering
- **Email API:** [Resend](https://resend.com/)

## ✨ Key Features

- **Dynamic Case Studies:** Projects are dynamically loaded using a custom data schema, showcasing technical features, development timelines, and real-world ROI.
- **Interactive Micro-Animations:** Clean, subtle hover effects and full-screen image modals for high-resolution review screenshots.
- **Custom Workflow Visuals:** Unique "Node and Line" timeline component mimicking n8n workflow structures to display professional experience.
- **Server-Side SEO:** Fully optimized for search engines utilizing Next.js server components and proper metadata structures.

## 🛠️ Running Locally

If you'd like to run this project on your local machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/sz-dev97/portfolio.git
   ```

2. **Install dependencies:**
   ```bash
   cd portfolio
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root directory and add your Resend API key for the contact form to work:
   ```env
   RESEND_API_KEY=your_api_key_here
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   *The site will be available at `http://localhost:3000`.*

---
*Designed and built by Saad Zaib.*
