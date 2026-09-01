# Ossan Studio

The landing page for [ossanstudio.com](https://ossanstudio.com), hosted on Railway.

## Local preview

The site has no build step or runtime dependencies. From the repository root:

```sh
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

## Deployment

Railway is the sole production host. The connected Railway service deploys pushes to `main`, and custom-domain settings are managed in Railway.

## Assets

The landing page uses original Ossan Yokai artwork and an in-development game capture. Do not add licensed Asset Store source files to this public repository.
