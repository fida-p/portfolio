# Approved direction and build notes

## Identity
Adaptive software developer; public heading Software Developer — Data & Applied AI.
FDE is a direction, not a current job title. Emphasize problem-first engineering,
analytical reasoning, adaptability and practical value. AI-assisted development,
research and end-to-end delivery are complementary capabilities, not blanket claims.

## Visual system
Original monochrome design inspired by the supplied reference's alternating dark/light
sections and case-study focus. Black #101010, white #ffffff, charcoal and neutral grey.
No ornamental gradients, stock project images, fake client logos, testimonials or
skill percentages. Project figures communicate actual workflows or reported results;
they are explanatory diagrams, not screenshots or proof of production operation.
Provide text alongside all charts so the evidence is readable without visuals.

## First release shortlist
AI behaviour monitoring sandbox, CKD classification, Neural NFT Validator.
Only the candidate's own contribution is described for team projects. Personal
planning/product work is left unpublished; no unapproved projects, fabricated
credentials, testimonials, photos, email, résumé or employer claims are shown.
The public branch still contains source and history, including drafts. Do not use
a draft flag to protect confidential data.

## Content operations
- Projects: copy templates/project.json into content/projects/ and complete the case.
- Other entries: copy templates/entry.json into content/entries/ and select a collection:
  experience, education, credential, research, contribution, article, demonstration.
- Set draft true until reviewed. Published entries require an HTTPS evidence link,
  descriptive fields, unique URL-safe slug and order.
- Build and test. Open the local preview. Commit content and generated output together.
- No blank sections appear. Additional collections appear automatically when populated.
- For profile changes edit content/profile.json. Update evidence-linked competencies
  when changing the project set; the build rejects an unpublished competency target.
- Publish to an approved static host using site/ as output. A release may use CI
  to build and check before deployment. No host or paid service configured.
- Keep the existing main branch unchanged pending preview and approval.

## Release checklist
1. Confirm display name, permissions for any photo, résumé, email and LinkedIn.
2. Re-verify external evidence and current project status.
3. Build and run automated tests.
4. Check at 320, 390, 768 and desktop widths in a real browser; test keyboard, contrast,
   links, focus and mobile navigation.
5. Owner approves the actual preview and deployment destination.
6. Configure automated release of approved main-branch changes; verify the public URL.
