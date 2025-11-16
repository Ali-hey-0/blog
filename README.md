# Artisan AI: Ali Heydari's Personal Blog & Portfolio

A visually stunning, illustrative personal blog and portfolio for a Full-Stack AI developer, built on Cloudflare's edge network.

[cloudflarebutton]

## About The Project

Artisan AI is a visually stunning and highly polished personal blog and portfolio for Ali Heydari, a Full-Stack Developer and AI Enthusiast. The application is designed with an 'Illustrative' artistic style, featuring custom graphics, playful elements, and an expressive, human-centered feel.

The core of the site is a static blog built with React and Vite, showcasing Ali's skills, projects, and AI-focused articles. Dynamic functionality, such as the contact form, is powered by Cloudflare Workers. The entire experience is designed to be a masterpiece of both function and form—visually breathtaking, intuitively designed, and delightfully interactive.

## Key Features

*   **Stunning Visual Design**: A unique 'Illustrative' style with a carefully selected color palette, elegant typography, and custom graphics.
*   **Blazing Fast Performance**: Built as a static site with Vite and deployed on Cloudflare's edge network for optimal speed.
*   **Dynamic Functionality**: Serverless contact form powered by Cloudflare Workers and Hono.
*   **Rich Content Sections**: Includes a Home page, About section, Projects gallery, and a full-featured Blog.
*   **Interactive & Polished UI**: Smooth animations and micro-interactions using Framer Motion for a delightful user experience.
*   **Fully Responsive**: Meticulously crafted to look and work perfectly on all devices, from mobile phones to large desktops.

## Technology Stack

This project is built with a modern, edge-native tech stack:

*   **Framework**: [React](https://react.dev/) with [Vite](https://vitejs.dev/)
*   **Backend**: [Cloudflare Workers](https://workers.cloudflare.com/) with [Hono](https://hono.dev/)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
*   **Animations**: [Framer Motion](https://www.framer.com/motion/)
*   **Forms**: [React Hook Form](https://react-hook-form.com/) with [Zod](https://zod.dev/)
*   **Deployment**: [Cloudflare Pages](https://pages.cloudflare.com/)
*   **Package Manager**: [Bun](https://bun.sh/)

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   [Node.js](https://nodejs.org/) (v18 or later)
*   [Bun](https://bun.sh/)
*   [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/)

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/artisan-ai-blog.git
    cd artisan-ai-blog
    ```

2.  **Install dependencies:**
    ```sh
    bun install
    ```

3.  **Set up local environment variables:**
    Create a `.dev.vars` file in the root of the project and add your Cloudflare AI Gateway credentials. You can get these from your Cloudflare dashboard.
    ```ini
    # .dev.vars
    CF_AI_BASE_URL="https://gateway.ai.cloudflare.com/v1/YOUR_ACCOUNT_ID/YOUR_GATEWAY_ID/openai"
    CF_AI_API_KEY="your-cloudflare-api-key"
    ```

### Running the Development Server

To start the local development server, which includes both the Vite frontend and the Wrangler worker backend:

```sh
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

## Development Scripts

*   `bun dev`: Starts the development server with hot-reloading.
*   `bun build`: Builds the application for production.
*   `bun lint`: Runs the linter to check for code quality issues.
*   `bun deploy`: Builds and deploys the application to Cloudflare.

## Deployment

This project is optimized for one-click deployment on Cloudflare Pages.

### One-Click Deploy

Click the button below to deploy this project to your own Cloudflare account.

[cloudflarebutton]

### Manual Deployment via Git

1.  **Fork the repository** on GitHub.
2.  Log in to the **Cloudflare dashboard** and navigate to **Workers & Pages**.
3.  Click **Create application** > **Pages** > **Connect to Git**.
4.  Select your forked repository.
5.  In the **Set up builds and deployments** section, select **Vite** as the framework preset. This will automatically configure the build settings.
    *   **Build command**: `bun build`
    *   **Build output directory**: `dist`
6.  Navigate to **Settings** > **Environment variables** and add your `CF_AI_BASE_URL` and `CF_AI_API_KEY`.
7.  Click **Save and Deploy**. Your site will be live in minutes.

## License

Distributed under the MIT License. See `LICENSE` for more information.