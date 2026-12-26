# ed305-iot-frontend

[![CI](https://github.com/lnfu/ed305-iot-frontend/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/lnfu/ed305-iot-frontend/actions/workflows/ci.yml)
[![Release](https://github.com/lnfu/ed305-iot-frontend/actions/workflows/release.yml/badge.svg?branch=main)](https://github.com/lnfu/ed305-iot-frontend/actions/workflows/release.yml)
[![SvelteKit](https://img.shields.io/badge/SvelteKit-FF3E00?logo=svelte&logoColor=white)](https://svelte.dev/docs/kit)

Web app for the ED305 IoT system.

<img src=".github/screenshot.webp" width="600" alt="Main screen in light and dark mode, and the More screen">

## Requirements

- [Node.js](https://nodejs.org/) 26
- [pnpm](https://pnpm.io/installation) 10

## Set up

```sh
pnpm install
```

## Run

```sh
pnpm dev
```

The development server sends `/api` to `http://localhost:8000`.

To test, change and release the code, refer to [Development](docs/development.md).
