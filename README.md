# Pleasure Mokgope portfolio

A responsive, accessible and cloud-ready portfolio built with semantic HTML, maintainable CSS and small vanilla JavaScript modules.

## Run locally

```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080`.

## Structure
- `index.html`: content and semantic structure
- `styles.css`: responsive design system
- `js/app.js`: mobile navigation and credential filtering
- `assets/certificates/`: selected public-facing certificate previews
- `infrastructure/aws/template.yaml`: private S3 + CloudFront architecture
- `infrastructure/azure/main.bicep`: Azure Storage static-site foundation
- `.github/workflows/deploy-aws.yml`: OIDC-based CI/CD example

## Privacy decisions
The source CV contains sensitive identity and residential details. Those details are intentionally excluded. The public site contains only professional contact details, general location, skills, education, experience and selected credentials.

## Before publishing
1. Add LinkedIn and GitHub links when available.
2. Replace concise role summaries with measurable achievements where evidence is available.
3. Confirm permission to display employer names and certificate previews.
4. Add a custom domain, Content-Security-Policy and analytics consent if analytics is introduced.

## Individual certificate files
Every page from the supplied certificate bundle has been split into a separate PDF under `certificates/pdf/`. Certificate previews on the website open the matching PDF in a new browser tab. The former James Ralph project entry has been removed from this portfolio.

## Experience-duty wording
The duty lists are role-aligned summaries researched from current descriptions of field support, AI development and software-development work. They are deliberately written as representative responsibilities, not unverified claims of specific achievements. Before using the portfolio for an application, edit any duty that does not accurately reflect work actually performed.

## Profile photographs
The two user-provided photographs are stored in `assets/profile/`. The formal portrait is the primary hero image, while the graduation portrait is a secondary qualification-focused image. Both are local assets and require no external image host.

## Current-role service management duties
The Field Support Engineer entry now includes ticket handling and BMC Helix ITSM responsibilities: ticket logging, categorisation, prioritisation, assignment, SLA monitoring, escalation, troubleshooting documentation, resolution updates and closure.
