# areciocodes

Portfolio site of Arecio Canton, built with [React](https://react.dev) and [Vite](https://vite.dev).

Requires Node 22.12 or newer.

| Command | What it does |
| --- | --- |
| `npm install` | Installs the dependencies |
| `npm run dev` | Starts a local copy at http://localhost:3000 |
| `npm run build` | Builds the site into the `build` folder |
| `npm run preview` | Serves the built site locally |
| `npm test` | Checks the search, image alt text and link names |

## Changing what the site shows

Projects, skills, services and links all live in `src/data.js`. Each entry can have
`keywords`, which are extra words that find it in the search without being shown.
