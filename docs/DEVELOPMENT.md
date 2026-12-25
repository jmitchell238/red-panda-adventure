# Development

## Running locally

```text
npm install
npm run dev
```

Open http://localhost:5173/red-panda-adventure/

## Tests

```text
npm test
npm run typecheck
npm run build
```

## Versioning

`GAME_VERSION` lives in `public/js/config.js` as `MAJOR.MINOR.PATCH` with a three-digit patch.

## Hosting

GitHub Actions builds on push to `main` and deploys `dist` to GitHub Pages. Arcade Hub is not updated from this repo.
