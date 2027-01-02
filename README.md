# Diyoga, LLC Development Showcase

This is a [Next.js](https://nextjs.org) project that serves as a showcase for my software development work and open source projects. It is hosted on [GitHub Pages](https://newenay.github.io/diyoga/).

## About

This website showcases my software development projects, including:

- **Frontend projects** - React, Next.js, and web-based applications
- **Backend projects** - Java, Gradle-based solutions, and server-side applications

## Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment

This project uses **GitHub Actions Pages** for deployment. When you push to the `main` branch:

1. GitHub Actions builds the project
2. The `./out` directory is uploaded as an artifact
3. GitHub automatically deploys to **https://newenay.github.io/diyoga/**

### Local Testing

To test the build locally:

```bash
npm run build
```

The static output will be in the `./out` directory.

## Project Structure

- `/app` - Next.js App Router pages and components
- `/public` - Static assets (images, JSON data)
- `/public/products.json` - Project data for the showcase
- `.github/workflows/` - GitHub Actions workflow for Pages deployment

## Navigation

- **Home** - Landing page with project overview
- **About & Contact** - Learn about me and get in touch
- **My Projects** - Browse my projects by category (Frontend/Backend)

## Current Projects

1. **y-over-react** - A modern React library (Deployed)
2. **java-gradle-ui** - Java-based UI framework (In Development)
3. **diyoga** - This showcase website (Deployed)

## Tech Stack

- **Framework**: Next.js 16
- **Styling**: Tailwind CSS 4
- **Deployment**: GitHub Pages (via GitHub Actions)
- **Language**: TypeScript

## License

This project is part of my software development portfolio.
