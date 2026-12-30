# Fida P. — Portfolio rebuild

A static, content-driven portfolio for data science, applied AI and a future direction in forward deployed engineering.

## Run locally

Requires Node.js 20+; no package install needed.

```sh
npm run build
npm test
npm run preview
```

Open http://localhost:8080. The generated `site/` directory is the publishable output, and is committed here for review. The main branch remains unchanged.

## Add or update work

1. Copy `templates/project.json` into `content/projects/`.
2. Edit the content, include evidence links, and keep `draft: true` until reviewed.
3. Set `draft: false` (or remove it) when ready to publish.
4. Run build and tests; commit content and regenerated site together.

For certificates, experience, research, education, contributions, articles or demonstrations, copy `templates/entry.json` to `content/entries/` and choose the collection. Empty collections are hidden. Draft entries are omitted from generated pages but remain visible as source in a public repository.

Use `content/profile.json` for the home page. The generator builds navigation and each case study automatically; slugs must be unique. No CMS, backend or external package required. See [requirements](docs/portfolio-requirements.md) and the [portfolio product blueprint](docs/portfolio-blueprint.md), and [design and content operations](docs/design-and-content.md).

## Release
This development branch is for review. Publish the `site/` directory to an approved static host only after the content and design are approved. No deployment is configured by this commit.
