# Next.js with Prod Pipeline to GitHub Pages

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Dev Servers

First, run the server(s):

```bash
# development
npm run dev
# or production (builds to 'diyoga' static out folder)
npm run deploy
npx serve@latest
```

> [!NOTE]
> Prod/Dev redirects to ~~static subfolder `/diyoga` to mimic a project with~~ GitHub Pages ( ie: https://newenay.github.io/diyoga )

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Production
The production pipeline compiles the `main` branch using `Node JS`, then pushes the artifacts to github pages.  

Loosely based on this template: https://github.com/nextjs/deploy-github-pages, it has been updated and modified to test pull requests.
