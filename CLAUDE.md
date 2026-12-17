# CLAUDE.md

Agent context for working on the `spii-3a-capabilities-interoperability` repository.

## What this repo is

The feedback and issue tracker for SPII deliverable 3A, Practical Interoperability Guidelines. It holds
no application code: its content is community feedback issues, this tracker's own configuration,
and these context files. The deliverable's actual content and status live in the reference-model
source document and on the [spii-overview](https://github.com/surf-ori/spii-overview) page, not
here.

## Issue template

`.github/ISSUE_TEMPLATE/feedback.yml` collects name, organisation, role, and "representing
infrastructure" alongside the feedback itself, so the origin of each issue stays traceable. See
`AGENTS.md` for how to process incoming issues.

## Way of working

See the "Way of working" section on
[spii-overview](https://surf-ori.github.io/spii-overview/#way-of-working) for the full process: a
curator triages each issue and records the outcome (accepted, rejected, or already covered)
directly on the issue with a short rationale before closing it. Curators are not yet assigned for
this deliverable. Until one is, leave issues open for a human curator rather than closing them on
your own judgement.

## AI-generated content

If an agent drafts a closing comment or decision on an issue here, that comment is
public-interest text about a policy deliverable. Follow the `eu-ai-act-transparency-label-for-ai-generated-content` skill:
say plainly in the comment that it was drafted with AI assistance, mirroring the disclosure
already on the spii-overview page.

## Conventions

- English throughout.
- No application code here. Besides `.github/` configuration and these context files, the repo
  holds the draft guidelines: `guidelines/draft.md` is the source text, `guidelines/index.html`
  renders it with a copy of marked v12.0.2 (`guidelines/marked.min.js`, MIT). Edit the Markdown, not the page. Before Part A the page builds an *At a glance* checklist from every recommendation's *What to do* (`glance()` in `guidelines/index.html`), so it follows the Markdown by itself. `guidelines/linkmap.js` (no dependencies) gives every part, section and recommendation an anchor (`g1-2` for G1.2; headings keep their slug ids), turns references such as G1.2, F3, IR2, Part B or "section 7" into internal links, marks links internal (§, blue) or external (↗), and draws the link map: the side card in `index.html` (Map button next to Feedback, off by default on small screens, follows the reader's place) and the embeddable `guidelines/map.html` (`?embed=1`). So write references in the draft as plain text in those forms; they are linked automatically. `explore/index.html` is an interactive explainer of the draft with a guided tour; it loads the wheel (`spii-wheel.js`) from the SPII design system, `explore/tour.js` from the SPII 2A site, and the 2A taxonomy, so keep its tool and contract examples in step with the draft. The draft was written
  with AI assistance; keep the status note at its top until the working group adopts a version.

## Look and navigation

`index.html` loads the [SPII design system](https://surf-ori.github.io/spii-design-system/) (`spii.css`, `spii-nav.js`): the shared top bar with the menu to the other SPII sites and the theme choice, the floating Feedback button (it opens `.github/ISSUE_TEMPLATE/feedback.yml` with the text in the `feedback` field), the favicon and this deliverable's hexagon and accent colour (`data-accent` on `<html>`). The page's own dark tokens apply under `:root[data-theme="dark"]` and, for "system", under the dark-mode media query. Without the design system the page keeps working in the SPII green.
