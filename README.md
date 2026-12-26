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

Do this after a release of `ed305-iot-server` that changes the API. You must have the [GitHub CLI](https://cli.github.com/) and access to `ed305-iot-server`.

Write the new tag in the `api` script in `package.json`. Then run:

```sh
pnpm run api
```

## Release

Merge the release pull request. The workflow publishes the image `ghcr.io/lnfu/ed305-iot-frontend` with the version as the tag. `ed305-iot-deploy` deploys it.
