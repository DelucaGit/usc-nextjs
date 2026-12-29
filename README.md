# Zenith kampsport

A modern web application built with [Next.js](https://nextjs.org/).
Built for a sportcenter with different trainingn activities.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Features

- **Next.js 14.2.4** for server-side rendering and static site generation.
- **Radix UI** components for accessible and customizable UI.
- **React Hook Form** for efficient and flexible form handling.
- **TailwindCSS** with DaisyUI and plugins for utility-first styling and animations.
- **React Icons** and **Lucide React** for rich iconography.
- **Embla Carousel** for responsive and interactive carousels.
- **Resend & React Email** for building, managing asnd sending email templates.
- **Zod** for schema validation.
- **TypeScript** for type-safe development.
- **@Vercel/analytics**.

## Installation

1. Clone the repository:

```bash
   git clone https://github.com/esam95/usc-nextjs.git "Zenith Kampsport"
```

2. Navigate to the project directory:

```bash
   cd "Zenith Kampsport"
```

3. Install dependencies:

```bash
   npm install
```

## Scripts

- Development: Start the development server:

```bash
npm run dev
```

- Production Build: Create an optimized production build:

```bash
npm run build
```

- Start Production Server: Run the production build:

```bash
npm start
```

- Linting: Run ESLint to check for code quality:

```bash
npm run lint
```

- Tests: Build the site and check what Google reads on every page in the sitemap:

```bash
npm test
```

- Email Development: Develop and preview email templates:

```bash
npm run email
```

## Email Templates

This project uses React Emails for creating email templates.
Use the src/app/emails directory to create and manage email templates.

- Start the email development server with:

```bash
npm run email
```
