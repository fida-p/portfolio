# Fida P. — Portfolio product blueprint

**Version:** 1.1 · 30 December 2026  
**Status:** Design direction implemented on development branch; release pending owner review  
**Repository:** fida-p/portfolio · portfolio-rebuild  
**Professional title:** Software Developer — Data & Applied AI  
**Long-term direction:** Forward Deployed Engineering, Data Science and Applied AI

## 1. Purpose and positioning

Build a credible, maintainable professional portfolio for a B.Tech CSE student (2027 graduation), designed to support internships, graduate roles and later career growth. The portfolio should demonstrate how Fida understands problems, cleans and interprets information, integrates technology, evaluates results and learns. It is not a claim of employment as an FDE, mastery of every technology or independent production engineering experience.

Target audiences: software, data and applied-AI recruiters; technical interviewers; solutions and FDE teams; potential collaborators. Prioritize clear evidence and an easily scannable homepage, then deeper technical details for those who want them. Target domains: HealthTech, enterprise AI and automation, data intelligence, education and career technology, and domain-agnostic engineering. These are interests, not claims of professional domain expertise.

### Outcomes
- A recruiter can identify the candidate, direction and strongest evidence quickly.
- A technical interviewer can trace a claimed contribution to source, methods, results and limitations.
- Fida can add or revise work without rebuilding the visual layout.
- A consistent professional identity can evolve without changing the public URL or replacing the entire site.

Non-goals: a commercial SaaS platform, mandatory account system, blog for its own sake, fake testimonials, fabricated impact metrics, skill percentages, unnecessary AI chatbot or paid services.

## 2. Current state and scope

The development branch contains a dependency-free static generator, monochrome homepage, three generated case studies, responsive CSS, profile JSON, project and additional-entry templates, and automated checks. Main is preserved. The new portfolio is not deployed. The build, draft exclusion, internal links and extension tests pass in the local environment. Actual desktop/mobile browser layout verification remains pending because the browser executable is unavailable.

The public release is not approved yet. Recommended initial shortlist: AI behavior monitoring, chronic kidney disease classification and Neural NFT Validator. One existing personal planning/product entry has been marked as a draft and omitted from generated public pages, pending explicit approval for any future inclusion. AURA is excluded. No unbuilt projects should appear as completed.

## 3. Information architecture

| Section | Required content | Status |
| --- | --- | --- |
| Home | Name, title, concise intro, selected work, contact pathway | Implemented |
| Work | Project previews, roles, status and detail pages | Implemented in home; separate index optional |
| Case study | Problem, role, implementation, evidence, result, limitations, next step | Implemented |
| Approach | Problem understanding, trustworthy data, validation and iteration | Implemented |
| About | Education, interests, learning approach, career direction | Short approach/profile implemented; deeper content pending |
| Experience and education | Verified positions, dates, responsibilities, institution | Proposed; collect evidence first |
| Competencies | Evidence-linked skills and ongoing learning | Proposed |
| Resume/contact | Approved résumé PDF, approved contact links | GitHub link implemented; other details unapproved |
| Research and experiments | Method, findings, reproduction details | Use case-study format initially; separate index only when warranted |
| Archive | Older or de-emphasized approved projects | Optional later |

Navigation should be short: Work, About/Approach, Resume (after approval), Contact/GitHub. Sections with no real content should not be included merely to fill navigation. Every project detail page should link back to selected work and provide source evidence.

## 4. Homepage and visual specification

Approved direction: original engineering editorial + research with monochrome black, white and neutral grey. Use alternating dark/light sections, strong system sans-serif headings, natural body copy and generous spacing. Figures depict actual contributions or reported results, not invented screenshots. Decorative animations are not required. See [design and content operations](design-and-content.md).

Homepage order:
1. Clear identity: name and Software Developer — Data & Applied AI. Brief student status and FDE direction.
2. Main action: explore work; secondary action: GitHub or approved résumé.
3. Selected project cards with category, title, one-sentence problem, personal responsibility, truthful status, and case-study link.
4. Approach: understand context, prepare trustworthy evidence, test and improve.
5. About and relevant competency evidence (after review).
6. Contact and footer, with only approved public links.

Use legible typography and spacing, actual project screenshots only where accurate and authorized, and charts where they make results easier to understand. Avoid stock decoration, invented dashboards, fake metrics, decorative progress bars, unnecessary labels and repeated text. Do not use images of people or disclose personal information without approval. Ensure responsive layout at 320, 390, 768 and 1440 px; readable tables, keyboard focus, no overflow, sufficient contrast, semantic landmark headings, reduced-motion support and alt text for informative images.

## 5. Project case-study requirements

Every publishable project is a problem-to-evidence narrative, not a generic technology list.

- **Context:** domain, project type (individual/team/research), date or period if verified, current status.
- **Problem:** real workflow, user or decision; specify what is in and out of scope.
- **My role:** exactly what Fida contributed, distinction from teammates, AI assistance where relevant.
- **Data and inputs:** public/simulated/assumed/authorized data; provenance, size, types, preprocessing, relevant constraints; omit if not applicable.
- **Implementation:** what was built, design choices, trade-offs, integration, and testing. Explain reasoning rather than dumping code.
- **Evidence:** source files, authored commits/PRs, notebooks, reports, reproducibility instructions or authorized demo. Mark unverified demo availability accurately.
- **Results:** observed output, baseline comparisons, metrics and conditions where available. Distinguish repository-reported results from independently rerun tests. For a prototype, state what works without inventing impact.
- **Limitations:** unresolved integration, bias, leakage, missing evidence, data limits, or deployment status as relevant.
- **Next step:** a practical next experiment, validation or recommendation.

Suggested interview summary: problem → my task → key decision → evidence/result → limitation → next step. The case study should let the candidate explain their work without memorizing a script. Avoid exposing confidential datasets, secrets, internal patient data or personal account contents.

### Initial evidence map
| Project | Individual contribution | Evidence and interpretation | Status constraint |
| --- | --- | --- | --- |
| AI behavior monitoring sandbox | Infrastructure/evaluation, Docker lifecycle, structured logs, SQLite, benchmark adapters, metrics and reports | [Merged PR #3](https://github.com/Fid-glitch/ai-behavior-monitoring-sandbox/pull/3); [infra-eval](https://github.com/Fid-glitch/ai-behavior-monitoring-sandbox/tree/main/infra-eval) | Mock/dry-run behavior and placeholder monitor; no claim of personally building team classifier or validated agent safety |
| Chronic kidney disease classification | AI-assisted independent educational study; preprocessing and comparison | [Training](https://github.com/fida-p/kidney-disease-prediction-system/blob/main/src/train.py); [results](https://github.com/fida-p/kidney-disease-prediction-system/blob/main/reports/model_comparison.csv) | Public UCI dataset, small sample, previously examined test partition, no independent clinical validation; not a diagnostic tool |
| Neural NFT Validator | Upload, preview, multipart API request, similarity-score UI and error handling | [Individual commit](https://github.com/Fid-glitch/NeuralNFTValidator/commit/3f27ea810737a300c4d597b2e64a49d1ba81c212) | Feature-branch contribution; merge and deployment not verified; team ML model not claimed |

This evidence map is a release shortlist, not a fresh audit of all repositories. Verify source links and current code/status immediately before publication.

## 6. Professional competency strategy

Use evidence rather than numeric proficiency scores. A claim is publishable if the candidate can explain its use, locate supporting work, and distinguish personally understood or verified code from AI-generated implementation. Other items belong in a learning plan; do not advertise them as skills.

| Competency | Current portfolio evidence | Next practical development |
| --- | --- | --- |
| Data preparation | CKD pipelines | Profile, clean and validate messy operational data; document missingness |
| Analytical interpretation | CKD baseline and cross-validation | SQL analysis, uncertainty, decision-ready reports |
| Software integration | Neural NFT frontend contribution | HTTP API design, payload validation, integration tests |
| Applied AI evaluation | Sandbox evaluator and benchmark adapters | Real-agent traces, reproducible scenarios, failure analysis |
| Reliability | Logs, persistence, Docker lifecycle in sandbox | End-to-end verification, error handling, monitoring |
| Communication | Case studies and evidence links | One-page requirements and stakeholder-oriented findings |
| FDE workflow | Partial experience demonstrated across cases | Gather requirements, deliver a working solution, measure usefulness, iterate |

Learning direction, not public claims: Python/SQL fundamentals, statistics, EDA, API design, Git, debugging, databases, AI evaluation, deployment and stakeholder communication. Use AI as a collaborator: inspect generated changes, test and explain them, check assumptions, review privacy and security, and own the final decisions. The portfolio should not imply AI can replace understanding.

## 7. Technical architecture and content model

Current implementation:
- Node.js 20+ static build, using standard library only.
- JSON content, HTML output, CSS, no runtime API or database.
- Publishable output: site/.
- Existing development branch: portfolio-rebuild. Main remains live/unchanged until approved.
- File paths:
  - content/profile.json — homepage identity, interests and approach.
  - content/projects/*.json — one file per project.
  - templates/project.json — reusable project draft.
  - content/entries/*.json — additional approved records.
  - templates/entry.json — reusable entry draft for experience, education, credentials, research, contributions, articles and demonstrations.
  - scripts/build.mjs — build and validation.
  - scripts/test.mjs — generated-page and local-link checks.
  - src/styles.css — single visual source.
  - site/ — generated output; never hand-edit.
  - docs/ — requirements and decisions.

Required case study fields: slug (unique and URL-safe), order, title, category, kind, status, summary, role, problem, work[], evidence[] (label, HTTPS URL), outcome, limitations, next, tags[]. Optional: draft (true hides it), metrics (title, rows[label/value], note), visual (flow with title, steps and note). Drafts in a public repository are still visible as source files; never put secrets or private work in draft JSON. Additional entries use a common schema (slug, collection, order, title, subtitle, date, summary, details, evidence), generating grouped sections and detail pages only when populated.

Content operations: use stable slugs, review text against evidence, avoid naming unpublished collaborators without consent, keep timestamps factual, and make updates in source files. A static site serves generated HTML and CSS without a database or ongoing API costs. Hosting choice and any custom domain costs must be approved before deployment.

## 8. Add, update and archive workflow

1. Copy templates/project.json to content/projects/<slug>.json.
2. Keep draft: true until content is approved. Add problem, role, method, data source, results, caveats and actual evidence links.
3. Review with owner for factual accuracy, privacy, scope of contribution and whether the piece adds something distinct.
4. Set draft: false or remove the draft flag.
5. Run npm run build, npm test.
6. Run npm run preview; open http://localhost:8080. Check both desktop and mobile, links and navigation.
7. Commit updated JSON and regenerated site together to development branch; review diff before approving release.
8. Deploy via an approved static host only after passing release gate.
9. To unpublish an entry temporarily, set draft: true and rebuild. Preserve Git history. For confidential material, do not rely on draft or deletion to remove historical exposure.
10. Update status/metrics when work changes; archive outdated content only if useful.

Initially this is a Git-first workflow. No admin panel or CMS needed. For editing through GitHub, changes still need a build before publication; automated CI/build deployment is a future step, not configured today. Optional future improvements: schema tests for draft behavior, CI, preview deployments, research collection, and a lightweight resume content model.

## 9. Roadmap and acceptance criteria

| Phase | Deliverable | Acceptance criteria |
| --- | --- | --- |
| 0 — Foundation (completed) | Clean branch, static builder, content template, first cases | Build and internal-link checks pass; main unaffected |
| 1 — Identity and inventory | Owner-approved wording, exact name, education, roles, project shortlist and permitted links | No unsupported experience or skills; personal/public scope agreed |
| 2 — Design and site information architecture | Responsive homepage, work, approach, case pages, approved About/contact | Visual review at 320/390/768/1440; no clipping or broken layout; keyboard navigation |
| 3 — Content and credibility | Reviewed project summaries, detailed evidence, verified education/experience (if supplied), approved resume | Every claim matches evidence and role; no private details; limitations visible |
| 4 — Quality assurance | Build and automated tests, visual/accessibility checks, external links and manual proofreading | No broken navigation; no missing required content; build is reproducible; evidence links accessible as intended |
| 5 — Preview and release | Preview URL, explicit owner approval, deployment/rollback procedure | Owner verifies actual browser preview; host cost approved; main/public target changed only after approval |
| 6 — Career growth | New research/projects, metrics, learning and review cycle | Each addition is evidence-backed and follows same schema; review quarterly or after meaningful work |

Suggested working order: approve identity and project shortlist → gather verified education/experience/resume and contact preferences → refine layout → validate evidence → preview → release. Flag any missing items and keep placeholders out of the live site.

## 10. Future independent project tracks (proposals, not completed work)

1. Data intelligence: messy public or synthetic dataset → data quality report → SQL/Python analysis → decision memo and reproducible pipeline.
2. Enterprise automation: simulated operations workflow → requirements and baseline → exception handling and automated report → validation and measured comparison.
3. HealthTech analytics: public/fully synthetic operations data → operational question → data validation and descriptive findings → limitations and practical recommendation. No patient-identifiable data or clinical claims.
4. Applied AI evaluation: agent workflow with permitted inputs → explicit task success criteria → failure modes, repeatable tests, human review and evaluation report.

Select one at a time. Prefer a small complete problem-to-impact case over several generic demos. Do not publish fictional metrics or label ideas as experience.

## 11. Owner decisions required before release

- Confirm professional display name and heading, and whether to retain an explicit long-term FDE aspiration on home.
- Confirm which repositories may be showcased publicly and which to omit.
- Confirm college name, degree, graduation date, verified internship roles and dates; choose whether academic marks belong on the portfolio.
- Approve public contact details and LinkedIn URL; provide an up-to-date resume if desired.
- Review design and case-study wording, including individual/team/AI-assisted distinction.
- Approve public host/domain and any associated costs; review preview and release separately.

## 12. Definition of done for first public release

- Owner-approved identity and project shortlist.
- Accurate, traceable claims, no unapproved projects or private data.
- Responsive, accessible and consistent visual system; functional links.
- Reproducible build, checks passed, actual browser preview reviewed.
- Clear Git maintenance instructions and a rollback path.
- Explicit owner approval of public release. No paid service or deployment assumption.

Maintain this blueprint as a living document. Revisit it when the career title changes, a new content type is justified, or the portfolio's evidence base expands.
