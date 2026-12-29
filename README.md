# regensa.my.id

My CV as a static site: plain HTML, CSS and JavaScript, with no build step.

- **Preview locally:** `open index.html`
- **Deploy:** merge to `main`. [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
  runs `deploy` on the VM over SSH, the VM pulls this repo, and Caddy serves the files at
  https://regensa.my.id. The Caddy config lives in `fe_credit_scoring_engine` (FE-019).
- **Secrets the workflow needs:** `VM_SSH_KEY`, `VM_KNOWN_HOSTS`, `VM_USER`, `VM_HOST`, the same
  as the other repos.
