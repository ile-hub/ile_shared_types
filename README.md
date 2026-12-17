# @ile-hub/shared-types

Shared TypeScript wire types for `ile-api` and `ile-app`.

Install the release directly from GitHub:

```sh
npm install github:ile-hub/ile_shared_types#v0.1.0
```

## Releasing

1. Change the types in `src/`.
2. Run `npm run build`.
3. Commit both `src/` and the generated `dist/`.
4. Bump the version in `package.json` and `package-lock.json`.
5. Tag the release `vX.Y.Z` and push the tag.

Never retag an existing version.
