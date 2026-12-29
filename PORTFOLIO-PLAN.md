# Bhavesh Chainani · AI forward deployed engineering portfolio

**Redesign brief · 29 December 2026 · Singapore**

Keep the draft’s graphite, warm paper and orange engineering drawings. Give the first screen a new job. Let a visitor hear a customer problem in the caller’s own words, see the choice the software makes and understand what Bhavesh built. Follow it immediately with evidence from an enterprise team.

**The sentence a hiring manager should remember**

> Bhavesh works directly with enterprise teams and writes the software. I remember his call assistant because he showed me when it should hold back.

## 1 · What the review found

I compared the [published site](https://bhaveshc.com/) in Chrome with the local `codex_update` source and its existing static export. I also checked the export in 390px and 1024px frames and with scripts blocked. The public and draft versions have different strengths.

| Area | Current experience | Decision |
| --- | --- | --- |
| Identity | The live page pairs a personable portrait with four rotating titles. The draft puts Solutions Architect first, hides the FDE label below 640px and leads with an AI Solutions Architect browser title. | Put the full target role beside your name at every width. Use the exact employer title in Experience. Keep the portrait, cropped naturally and without the glowing frame. |
| First impression | Much of the live opening screen is empty. The draft has a distinct visual voice, but the largest graphic illustrates a familiar consulting process. | Use the space to show a specific decision in the call assistant. Preserve the grid only around technical figures. |
| Seniority | The live page repeats discovery, architecture and adoption through the hero, About and Skills. The draft places four personal projects ahead of your work history and hides employer descriptions behind hover on desktop. | Put professional evidence directly below the opening. Show the PwC promotion and a concrete contribution for each employer without interaction. |
| Evidence | The portfolio names credible systems and tools but gives little detail on constraints, personal ownership, evaluation or what users did differently. | Write one enterprise case and one public engineering walkthrough. Give each a shareable URL and a visible project stage. |
| Reader effort | The live page has moving skill lists. The draft has 28 skill labels and five diagrams with similar visual weight. At 1024px, navigation wraps and the current job title breaks across three lines. | Replace the skills section with short, linked examples. Show one featured interaction. Reserve detailed diagrams for deeper reading. |
| Contact | Both versions offer email and social links. Neither provides a résumé. The closing paragraph lists four jobs and ends on shipping a demo. | Add a selectable-text PDF and a direct email link near the top. End with the role you want and the kind of customer problem you want to own. |

**Hiring benchmark.** [OpenAI’s Singapore FDE description](https://openai.com/careers/forward-deployed-engineer-singapore-singapore/) connects technical delivery with adoption, evaluation and feedback to the product team. Use that as one relevant benchmark. Each case should answer who used the system, what you personally changed, how you tested it and what happened after delivery.

## 2 · The proposed first screen

**Bhavesh Chainani**  
AI Forward Deployed Engineer · Singapore

> **I build AI with the teams who use it.**
>
> At PwC’s AI Hub, I work with enterprise clients to decide what to build, design the system and stay hands-on through rollout. Previously, I led delivery of a recommendation platform at Johnson & Johnson.

**Primary action** — Explore the call assistant  
**Secondary actions** — Résumé (PDF) · Email me

Put the first interaction next to the introduction. Give the visitor a compact, complete answer before they click. The heading is positioning for the job search. Retain “Data Scientist, Manager” in the PwC entry. If public job-seeking visibility is a concern, the stable role line and email link work without an availability badge.

**Desktop.** Use a 1,200px content width, a 44/56 split, a 60–72px headline and 18px body text. Use Inter Tight for text, Instrument Serif for a single phrase and JetBrains Mono for technical annotations. Keep the name and navigation on one line. Start the first enterprise story within view on a typical laptop by removing the full-height hero and shrinking section padding.

**Phone.** Place name, role, location, short introduction, résumé and email above the demonstration. Start the first example within the initial 844px on a 390px-wide screen. Put technical details behind a labeled disclosure. Use an ordered list for the flow, 16–18px body text and at least 44px touch targets. Centre the portrait in the short biography lower down.

**Visual rhythm.** Lead with a product interaction, then an editorial case summary, a compact career history and one surprising product image. Use orange for one action or changed state at a time. Keep diagrams still until requested. Cut the rotating titles, floating portrait, skill marquee, pulsing availability badge, repeated italic endings and automatic diagram narration.

## 3 · The memorable interaction

**“When should a call assistant stay quiet?”**  
Independent build · Synthetic replay · No microphone or sign-in

Adapt the [call assistant’s documented workflow](https://github.com/bhavesh-chainani/realtime-conversation-intelligence#how-it-works) into three selectable turns. Use fictional text and records. The following is proposed demo copy.

| Caller | What staff see | What to reveal on inspection |
| --- | --- | --- |
| “I’m Sam Lee. I called last week.” | Possible match. Ask for the email or phone number on file. Keep case details hidden. | A name can match more than one record. Explain the cost of pulling up the wrong file. |
| “I used sam@example.com.” | Record matched. A synthetic case shows a promised callback. Suggest that staff check whether it happened. | Highlight the exact case note that supports the suggestion. Separate finding a record from authenticating a person. |
| “Nobody called me back.” | Draft a follow-up for the operator to review. | Show what would be saved and what still needs human approval. Use no real write operation. |

The surprising moment is the first one. The system has a plausible lead, yet the operator sees a request for clarification. The next turn makes the reason obvious. Let the user move backward and inspect the source. Keep the first turn visible if scripts fail.

**Correct the diagram before publishing.** In `lib/content.ts` the draft draws AssemblyAI → Nemotron → FastAPI as sequential stages. The current repository describes a backend relay feeding transcription and speaker attribution in parallel. Draw the split and join, then show the caller lookup, assistance and staff review. Verify each edge against a pinned commit. Replace “Live” on animated diagrams with “Architecture” or “Replay.” Avoid implying a running service or a client deployment.

**Make the deep dive credible.** Include one failure, one design alternative, a screenshot with synthetic records and a short evaluation. Suggested tests include duplicate names, a misheard email, no matching case and an interrupted speaker. Record wrong-record suggestions as a count over a stated number of trials. Measure median and p95 elapsed time from a finalised turn to the first useful suggestion, with hardware, test count and definition of “useful.” Separate scripted examples from measured results. If tests have not run, label this as an evaluation plan.

## 4 · What earns space on the homepage

| Order | Section | Content and route |
| --- | --- | --- |
| 1 | Introduction and call replay | Role, location, current team, résumé and contact. “How it works” opens `/work/call-assistant/`. |
| 2 | Enterprise work | One substantial story and one shorter example. Lead with PwC if a specific example can be shared. Otherwise start with the J&J recommendation platform. Use `/work/recommendations/` when there is enough approved detail. |
| 3 | Experience | PwC Assistant Manager → Manager, J&J and BNP Paribas. Show one contribution per employer. Mention Singapore once. Keep education compact and verify degree status. |
| 4 | Independent builds | Feature [Meridian Watch Studio](https://github.com/bhavesh-chainani/watch-assembler) with a before/after image. Show how a generated dial stays editable and how the selected movement constrains the calendar. Keep the data pipeline as a small link if there is a reliability lesson to tell. |
| 5 | About and contact | Portrait, a short personal note, Georgia Tech and NUS, GitHub, LinkedIn, résumé and copyable email. Remove duplicate credentials elsewhere. |

Move topic modelling and the restaurant-menu LangChain exercise to GitHub. A watch that stays mechanically consistent as a user changes its design shows product judgment and gives people something personal to ask about. Use a local image comparison or recording of Meridian. No public model endpoint is needed.

**Closing copy**

> I’m based in Singapore and looking for AI forward deployed engineering roles. If you’re building software alongside customers, I’d love to hear about the workflow you’re trying to change.

## 5 · Capture the enterprise evidence before polishing the page

Start with an account of a single decision a real team faced. Keep a private evidence sheet with the source of each fact and what may be disclosed. Describe only approved, non-identifying details. Change the level of detail when needed and preserve the distinction between pilot and production.

| Starting point from the portfolio | Details to recover | Useful evidence if available |
| --- | --- | --- |
| PwC AI Hub · client discovery and delivery on Azure and AWS | Which workflow did you observe? What changed after the first workshop? What did you code or review yourself? Which deployment constraint altered the design? | Approved rollout stage, time to first use, repeat usage over a defined period, or a reusable component another team adopted. |
| Johnson & Johnson · recommendation platform across product lines | Who acted on the recommendations? Which baseline did you compare with? What did another product line need you to change? | Scope of rollout, user feedback that changed ranking, or a documented comparison to the previous workflow. |
| BNP Paribas · fraud analytics and safety monitoring | Pick one system. Which errors mattered most, and who reviewed them? | A threshold decision, review workload or approved description of a false-positive trade-off. |

**Case-study structure** — Start with the result and stage. Describe the old workflow in two sentences. Separate “I built” from “the team delivered.” Show one architecture figure, one rejected option and one failure. Close with evidence of adoption and what a later iteration changed. Aim for a 60-word summary and a 400–600-word case.

If numbers are confidential, use an approved change in behaviour, a handover artifact or an example of how a team reused the work. Never manufacture percentages, customer endorsements or model performance. If there is no public case yet, publish the truthful employer summaries and link only to the independent walkthrough.

## 6 · Implementation architecture

Retain the Next.js App Router, TypeScript, Tailwind and static GitHub Pages export. A replay can run from local fixtures, so the portfolio needs no model API, database or secrets.

| Area | Implementation |
| --- | --- |
| Content | Split `lib/content.ts` into profile, experience and individual case files. Model each case with a slug, type, stage, audience, personal contribution, constraints, decision, evidence and optional links. Keep confidential drafts out of the public build and repository. |
| Routing | Compose the homepage in `app/page.tsx`. Generate `app/work/[slug]/page.tsx` with static params and per-case metadata. Give each case a canonical URL, preview image, return link and contact action. Use ordinary anchors for sections. |
| Resilience | The exported hero text is translated below a clipped container and `Reveal.tsx` starts content at zero opacity. A script-blocked preview showed a grid and header with an empty hero. Emit visible content first. Limit client code to replay controls, theme, mobile menu and copy action. |
| Diagrams | Reuse `lib/diagram.ts` selectively. Provide a text equivalent, visible focus and native controls. Avoid 30+ tab stops across drawings. Pause motion offscreen and announce only user-selected changes. Keep the system legible with reduced motion enabled. |
| Accessibility | The light theme’s orange on paper measures about 2.62 to 1 and the darker orange 4.35 to 1. Use graphite for body copy and try #A6370B for accent text on #EEEBE4, about 5.56 to 1. Keep bright orange for fills with dark text. Check both themes against [WCAG contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). |
| Discoverability | Set the title to “Bhavesh Chainani \| AI Forward Deployed Engineer in Singapore.” Provide a 1200 × 630 share image, canonical URLs, sitemap and descriptive link labels. Match the résumé and GitHub profile to the same story. |
| Delivery | Consolidate `.github/workflows/deploy.yml` and `nextjs.yml`. Both deploy Pages from main with different Node versions. Keep one tested build and deploy path, preserve CNAME and remove the catch-all success fallback from the deploy script. Serve the exported directory for testing. Update the stale README. |

## 7 · Suggested ten-day sequence

This is an effort estimate for one person. External review of case details can run independently.

| When | Deliverable | Acceptance check |
| --- | --- | --- |
| Days 1–2 | Fix role, title, navigation, contact and employer visibility. Gather the résumé and evidence. | Someone reading only the first screen can name your role, current team and how to contact you. |
| Days 3–4 | Write the enterprise summary and both case outlines. Verify project stages and diagrams. | A reviewer can point to a contribution you personally made, a constraint and an outcome. |
| Days 5–6 | Build the responsive homepage and static case routes. Add the synthetic replay. | A visitor can see why the suggestion changes and inspect the supporting note without setup. |
| Days 7–8 | Run the call-assistant evaluation if the environment is available. Add a failure example and Meridian comparison. | Every number has a method and source. Independent builds are unmistakable. |
| Days 9–10 | Consolidate deployment, test accessibility and run a small reader test. | The checklist below passes on the static export. Publish only after reviewing the final content. |

**If applications go out this week**, prioritise the fixed role, visible employer evidence, a verified résumé and one static call-assistant example. Add the replay and extended cases after that.

### Release checklist

- [ ] Give three unfamiliar readers ten seconds each. Ask what role Bhavesh wants and what he built. Revise the opening if fewer than two can answer both.
- [ ] Ask an engineer to trace one recommendation back to its evidence and explain a failure mode in under a minute.
- [ ] Check widths of 320, 390, 768, 1024 and 1440px in both themes. Verify keyboard navigation, focus, touch, reduced motion, 200% zoom and blocked scripts.
- [ ] Verify phone and laptop access to the résumé, email, source links, direct case URLs, refresh, Back and the 404 page. Test the shared link preview.
- [ ] Run type checks, lint, a clean static build and link checks. Test the output with one deployment workflow. Target mobile Lighthouse performance of 90+ and accessibility of 95+ as launch goals, with manual checks as well.
- [ ] Track which project interviewers mention in screening calls. Use that feedback to choose the next case study.

*Scope of review — Existing export, source, public site and public project documentation. The proposed replay is illustrative. No model benchmarks, production adoption figures or client approvals were independently verified.*
