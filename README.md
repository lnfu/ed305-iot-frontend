# ed305-iot-frontend

Web app for the ED305 IoT system.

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

## Test

```sh
pnpm test
```

## Update the API types

Do this after a change in `../docs/contracts/openapi.json`.

```sh
pnpm run api
```
