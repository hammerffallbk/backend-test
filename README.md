# Node Express API

Simple Express API with health and property endpoints.

## Prerequisites

- Node.js (recommended: >= 18 LTS)
- npm

> Note: Jest uses `os.availableParallelism()` which requires Node >= 18. If you cannot upgrade Node you can run tests in single-worker mode (see Run tests below).

## Install

```bash
npm install
```

## Run the server

Start with the npm script:

```bash
npm start
```

Or run the entry directly:

```bash
node src/index.js
```

To change the port:

```bash
PORT=4000 node src/index.js
```

Default endpoints:
- GET /health
- POST /api/properties
- GET /api/properties
- GET /api/properties/:id
- PUT /api/properties/:id
- DELETE /api/properties/:id

Quick test with curl:

```bash
curl http://localhost:3000/health
curl -X POST http://localhost:3000/api/properties -H "Content-Type: application/json" -d '{"title":"House","price":100}'
```

## Run tests

Recommended (if Node >= 18):

```bash
npm test
```

If you see the error:
TypeError: (0 , _os(...).availableParallelism) is not a function

Either upgrade Node to >= 18, or run tests in single-worker mode:

```bash
# run jest in-band (single process)
npx jest --runInBand

# or set worker env var (Linux/macOS)
JEST_WORKERS=1 npm test
```

## Troubleshooting

- Ensure PORT isn't in use.
- For the Jest os.availableParallelism issue, upgrade Node or use the single-worker workarounds above.