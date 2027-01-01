# Personal portfolio context

- This repository is Luis Angel Parada's personal portfolio, hosted at
  https://luisangelparada.com/ and owned on GitHub by `tximpa91`.
- The audience is hiring managers, recruiters and prospective contract clients.
  Present engineering leadership, ownership of complex distributed platforms and
  applied AI transformation as complementary strengths.
- Support both permanent senior leadership roles and contract or interim mandates.
  Luis is based in Switzerland and is interested in Switzerland and remote Europe.
- The career history and profile name Breitling, Gallet and Universal Genève as plain
  text and links. Keep employer and client identities out of the case studies. Do not
  add company branding or publish internal implementation material from other repositories.
- Use the facts in `src/data/` and the user's confirmed corrections. Ask concise
  questions one at a time when a new claim needs evidence; do not request a CV.
- Avoid em dashes in public copy. Preserve the established visual identity.

## Confirmed evidence

- Current role: Global Head of Digital Engineering.
- Leadership scope: five direct managers, 26 people, six countries.
- Platform result: three brands launched with the same engineering team, using a
  shared frontend and backend architecture. The platform spans 40 transactional
  markets.
- AI delivery: an operating L3 software factory spans specialist-agent development,
  testing and independent validation through production releases with human
  approval. L4 implementation is underway, so do not call the factory autonomous.
- Luis's name for it is "software factory" (confirmed 29 December 2026). Do not call
  it AI-DLC; use that term only for the AWS methodology linked as a reference.
- The AI product-discovery reference architecture is independent and conceptual;
  it was not commissioned or deployed for an employer or client.
- Beyond Pricing and the concurrent Cogniflare engagement ended in April 2024.
- Cloudflare (confirmed by Luis on 22 December 2026): hands-on work with DNS, TLS,
  zones, redirect rules, WAF, Snippets, Workers, Queues, Containers, AI Gateway and
  Zero Trust. He proposed and led the Akamai-to-Cloudflare migration, completed in
  three months with no downtime. Do not say Zero Trust is fully rolled out.
- Cloud agents: running for security findings in code, payments health, platform
  health and security on edge traffic. Do not say they block attacks or change rules.
- Breitling migration saving: about USD 800,000 a year. Platform traffic: 550 million to
  1 billion requests a month. Both are on Luis's public LinkedIn profile.
- Only Breitling and Gallet sell online in the 40 markets. Do not say Universal Genève does.
- Talk: Cloudflare Immerse Zurich, 17 November 2026.
- The AI assistant on breitling.com is in production. Keep it separate from the
  conceptual product-discovery architecture.
- Education (confirmed by Luis on 22 November 2026): M.Sc. Software Engineering and
  B.Sc. Computer Science.
- Career Finder and this site's MCP server are his own products on Cloudflare Workers.
  Career Finder is free with open sign-up (since December 2026), no longer invite-only.
- Swiss Cyber Incident Map (https://swiss-cyber.luisangelparada.com) is his own public
  project on Cloudflare Workers and D1 (since January 2027). New entries need his approval.
- pq-triage (https://github.com/tximpa91/pq-triage) is his own open-source Rust tool and
  agent skill (v0.2.0, January 2027, MIT). It reads Python, JavaScript, TypeScript and Go.
  It does not read Java or Rust yet, and a clean result is not proof of safety.
- Do not invent other savings, performance gains, delivery percentages or endorsements.

## Architecture and important files

- React and Vite, with pre-rendered HTML for public routes.
- `src/seo.js`: route metadata and JSON-LD.
- `src/data/profile.js`: shared identity, engagement copy and review dates.
- `src/data/portfolio.js`: career facts and case-study content.
- `src/data/aiTransformation.js`: AI transformation experience and maturity lens.
- `scripts/prerender.mjs`: static HTML generation and dateModified validation.
- `public/sitemap.xml`: canonical indexable pages. `/card` is intentionally noindex.
- `worker/index.js`: Cloudflare Worker serving static assets.
- `worker/mcp.js`: public read-only MCP server at `/mcp`. It must only return
  content that is already public on the site.
- `README.md`: local, deployment and infrastructure workflow.

## Build and verification

- Use Docker for application builds, execution and deployment tooling. A cloud
  environment must have a working Docker daemon, not just the Docker CLI. Report
  a missing daemon rather than silently switching to a native build workflow.
- Build: `docker build --platform linux/amd64 -t portfolio:check .`
- Preview: `docker run --rm -p 127.0.0.1:8080:8080 portfolio:check`
- Deployment toolchain:
  `docker build --platform linux/amd64 -f Dockerfile.deploy -t portfolio-deploy:check .`
- The Docker build runs the client, SSR and pre-render steps. Follow the checks in
  `.github/workflows/ci.yml` when validating a release.
- For SEO changes, verify the returned HTML contains the correct page content,
  unique metadata, canonical URL and parseable JSON-LD. Keep dateModified values
  in ISO 8601 with a timezone and use real content modification dates.
- Verify affected layouts and navigation on desktop and mobile when browser tools
  are available. State any checks that the cloud environment cannot perform.

## Publishing and cloud continuation

- Production runs on the existing Cloudflare Worker
  `luis-angel-parada-ai-delivery`. The domain already exists; a content release
  does not require a new domain, hosting provider or Terraform redesign.
- Deploy only when the user requests publication for the changes being made.
  GitHub pushes do not automatically deploy production.
- Use the personal Cloudflare account owning `luisangelparada.com`. Do not rely on
  a workstation's default work-account login.
- Supply credentials through approved environment secrets or a personal vault.
  Never commit credentials, copy them into handoff prompts or reuse local browser
  sessions as a cloud authentication mechanism.
- The SEO and portfolio copy in this handoff was deployed and checked on the live
  site on 19 October 2026. Subsequent cloud work should preserve that baseline.
- This cloud continuation concerns this repository only. Other repositories,
  print outputs, local logs and unrelated project files are outside its scope.
