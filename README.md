# Ossan Studio

The landing page for [ossanstudio.com](https://ossanstudio.com), hosted on GitHub Pages.

## Local preview

The site has no build step or runtime dependencies. From the repository root:

```sh
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

## Deployment

Every push to `main` deploys the static site through `.github/workflows/deploy-pages.yml`.

The GitHub Pages custom domain is `ossanstudio.com`. Configure these DNS records with the domain provider:

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `chrismasterton.github.io` |

Remove any conflicting parking or forwarding records. DNS propagation and HTTPS certificate issuance can take time after the records change.

## Assets

The landing page uses original Ossan Yokai artwork and an in-development game capture. Do not add licensed Asset Store source files to this public repository.
