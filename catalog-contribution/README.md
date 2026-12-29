# Catalog Contribution Guide

When ready to submit `edits-axi` to the shared [axi.md](https://axi.md/) catalog:

1. Fork `kunchenguid/axi` and clone the repo.
2. Add the entry from [`catalog-entry.yaml`](catalog-entry.yaml) to the community section of `catalog.yaml`.
3. Run `pnpm run docs:gen` to regenerate `README.md` and `docs/index.html`.
4. Commit only `catalog.yaml`, `README.md`, and `docs/index.html`.
5. Follow the current PR gate described in `kunchenguid/axi/CONTRIBUTING.md`.
