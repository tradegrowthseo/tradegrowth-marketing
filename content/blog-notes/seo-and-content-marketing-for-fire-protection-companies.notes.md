<!--
Not rendered by the site. Nothing imports this file — it exists purely so the
draftNotes block from content/blog-drafts/seo-and-content-marketing-for-fire-protection-companies.mdx
survives publication, verbatim, for whoever next edits this post.
-->

# Notes: SEO and Content Marketing for Fire Protection Companies

```yaml
targetQuery: "seo services for fire protection companies"
secondaryQueries:
  - "seo services for fire protection industry"
  - "fire protection industry seo services"
  - "content marketing for fire protection companies"
  - "fire protection industry content marketing services"
dataRationale: "GSC (1 Sep–5 Dec 2026): roughly 700 combined impressions across this cluster at position 65–75 — 'seo services for fire protection companies' 141 impressions; '...industry' 130; 'fire protection industry seo services' 93; 'content marketing for fire protection companies' 125; 'fire protection industry content marketing services' 146. The supporting page, /sectors/fire-engineers/, has 712 impressions at position 68.2 with 1 click, and GA4 shows it among the site's deepest-engagement pages (roughly 669 seconds average across a handful of sessions in the last 90 days). Positions in the 65–75 range mean this is a content-gap bet, not a near-term ranking opportunity, and sample sizes (a handful of GA4 sessions) are small on a new site with 92 total sessions. Treated honestly as filling a real content gap identified by GSC impressions, not as a claim the page will rank."
claudeSideSources:
  - "lib/sectors.ts (fire-engineers entry) — winsWork, buyerChecks, siteShows, bodies (Institution of Fire Engineers, Approved Documents), track/trackNote; used to keep this post consistent with, not duplicating, /sectors/fire-engineers/"
  - "public/llms.txt — confirms TradeGrowth's published sector list and positioning statements, used to avoid overstating a service (e.g. installer-specific work) not currently on the published sector list"
  - "_vault/Findings/Regulated client content.md — restructure, never rewrite, regulated/technical content; applied to how the Building Safety Act and Fire Safety Order are described (framed generally, not as legal advice, with gov.uk linked for the primary source)"
  - "_vault/Findings/Findings.md — Show the clause before correcting an engineer (care with technical/regulatory claims); Low volume B2B is a different job (fire engineering consultancy side)"
  - "C:\\dev\\tradegrowth seo\\CLAUDE.md — never promise rankings; quote totals not query sums"
  - "skills: seo-keyword-page-checks (demand gate, AI filter), on-page-seo, write-blog-post, seo-aeo-principles §5–6 (low-volume B2B, AEO/mentions), local-seo-guardrails (used only to confirm the installer side is a legitimate local-SEO case, not to write any location-page content here)"
  - "content/blog-drafts/*.mdx (existing drafts) — matched frontmatter schema and style; no topic overlap found"
  - "C:\\Users\\redfe\\AppData\\Local\\Temp\\tg-brief\\data-summary-2026-12-06.md — the GSC/GA4 figures cited above"
internalLinks:
  - "/sectors/fire-engineers/ (the fire engineers sector page — consultancy-side detail, the page this post supports)"
  - "/services/#seo-aeo (the SEO and AI-search visibility service)"
  - "/pricing/ (the published price list)"
  - "/audit/ (free Referral Check, for fire engineering consultancies)"
  - "/results/ (published visibility results for a comparable technical consultancy, EV Design)"
externalLinks:
  - "GOV.UK — Approved Documents (Building Regulations, Part B and related fire guidance) — https://www.gov.uk/government/collections/approved-documents"
  - "BAFE — https://www.bafe.org.uk/"
  - "Fire Industry Association — https://www.fia.uk.com/"
jsonLdTypes:
  - "Article (author: Brad Redfern, founder, TradeGrowth Marketing)"
  - "FAQPage"
  - "BreadcrumbList"
verifyItems:
  - "[VERIFY] Confirm the BAFE, FIA and GOV.UK URLs still resolve before publishing — checked by reasoning against known, stable organisation domains, not by live fetch, in this drafting session. Only homepage-level links are used deliberately, since deeper paths on these sites could not be verified in this session."
  - "[VERIFY] The Regulatory Reform (Fire Safety) Order 2005 is referenced by name and year only, with no clause-level claim about what it requires, per the 'show the clause before correcting an engineer' finding — have a fire safety professional confirm the framing before this goes live, since TradeGrowth has no fire protection installer client to check it against."
  - "[VERIFY] TradeGrowth's published sector list (lib/sectors.ts, llms.txt) covers fire engineers (consultants) only, with no dedicated page for fire protection installers/maintenance firms. This post is written to serve both search audiences honestly without implying a dedicated installer offering exists — confirm this framing is what Brad wants before publishing, or scope a dedicated installer sector page first."
  - "[VERIFY] Positions for this entire query cluster sit at 65–75, well outside a near-term ranking range. Confirm with Brad that this is being published as a content-gap bet consistent with the demand gate, not as an implied promise to the reader that ranking will follow."
```

## Publishing note (added when this post was built out)

The draft's closing "Frequently asked questions" MDX section duplicated the
`faqs` frontmatter verbatim, so it was removed from the published body — the
post page renders the FAQ accordion (and its FAQPage schema) directly from
frontmatter via the `FAQ` component instead. No wording, claim or link was
changed; this is a de-duplication only. Still open: all four `[VERIFY]`
items above were not re-checked against a live fetch in this build session,
and in particular the second and third items are judgement calls for Brad,
not technical blockers — see the main reply for the full list of what's
still open across all three posts.
