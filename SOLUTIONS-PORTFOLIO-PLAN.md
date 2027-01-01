# Bhavesh Chainani · Customer-facing solutions portfolio

**30 December 2026 · Enhancement plan for Afterglow**

This brief supersedes the FDE-first positioning in `PORTFOLIO-PLAN.md`. Keep the current visual identity. The next release should make a visitor remember one thing about Bhavesh.

> He can sit with a customer, help them decide what is worth building, explain the trade-offs and work with their engineers through production deployment.

AI gives that story technical depth. The customer’s decision gives it a purpose.

## 1 · Which roles to lead with

The following order is a recommendation based on the work Bhavesh wants to do. Use it to choose examples and application links. Keep one coherent homepage.

| Priority | Target | What the portfolio should prove | What to check in the job description |
| --- | --- | --- | --- |
| Primary | Solutions Engineer | Can lead discovery, identify a buyer’s concern, give a tailored demo and agree on a pilot. | Look for customer workshops, executive presentations, technical evaluations and partnering with sales. Verify how much commercial ownership the role expects. |
| Primary | Solutions Architect | Can compare viable options, explain constraints in business terms and guide implementation. | Look for advisory work, design reviews, prototypes, integration and adoption. Ask how time splits between customer work and infrastructure implementation. |
| Selective | Forward Deployed Engineer | Can work directly with users, iterate on a workflow and help a customer team take ownership. | Favour roles with discovery, enablement and rollout. Check whether most of the job is building production features, on-call support or model optimisation. |
| Selective | GTM Engineer | Can build a technical demo, improve a handoff or give a commercial team tools it reuses. | Check who the user is. Some roles focus on prospect demos, others on CRM, outbound automation or revenue operations. Pursue the work that fits. |

## 2 · What the independent review changed

| Reader | What they need to see | Design decision |
| --- | --- | --- |
| First-time visitor | A specific example of whom Bhavesh helps | Keep the luminous sculpture and bold typography. Open on a returning caller whose history changes the next question. |
| Recruiter | Role fit, location and a quick way to reach him | Align the headline, browser title and social preview. Put Singapore, LinkedIn and contact within easy reach. Link to Experience from the header and keep official job titles and dates visible. |
| Hiring manager | How he makes and explains decisions | Show why a suggestion changed, then offer the Operations and Engineering explanations. |
| Technical interviewer | Evidence of hands-on work | Put the demo first, then offer expandable architecture notes, tools and source links. |

## 3 · First screen and navigation

> **AI Solutions Engineering & Architecture**  
> **From first call to production.**  
> I lead discovery with enterprise customers, design the architecture and work with their teams to build and deploy AI systems on Azure and AWS.

“Try the call demo” leads directly to `#call-assistant`. “Assemble a watch” leads to `#meridian`. “Scroll to explore” leads to `#about`. The header follows the page order with About, Experience and Projects. The pilot brief remains at `#pilot-brief` within the call project. Keep the project name visible at the mobile demo landing point. Keep contact in the mobile menu even on screens too narrow for the contact button.

## 4 · Two projects, two things visitors can do

Keep the Afterglow artwork and the hero’s primary call demo link. Change the secondary action to **Assemble a watch**. Give Projects a two-item jump menu so both examples are easy to reach on a phone. Keep the printable pilot accessible as an expandable section at the end of the call story. A reader scrolling past the call should see the watch immediately.

Lead each section with one first-person sentence about what Bhavesh built, then let visitors try it. Put **How I built it** and **View source** together below each interaction. Keep employers out of the stories.

## 5 · Voice Intelligence Assistant

**Suggested headline**

> What would you ask Sarah next?

**Ownership copy**

> I built a real-time assistant for staff handling advice calls. It follows who said what, brings in the caller’s previous cases and suggests what to ask next. After the call, it drafts a case note and follow-up for staff to review.

### The interaction

Open at the interesting part of a fictional return call. Keep the caller’s sentence fixed while the visitor reveals what the team already knows. The sample dialogue below adapts the repository’s presenter scenario. It illustrates the portfolio replay, with no live microphone or model.

| Moment | What appears | Visitor action |
| --- | --- | --- |
| 1 · First impression | Sarah says “I’ve just lost my job. What should I do?” The first question is “When was your last day?” A small label indicates that staff have matched her contact details. | **Show Sarah’s history** |
| 2 · The question changes | Reveal one open pay complaint and an overdue request for an HR email and payslips. Highlight the new suggestion “Last time we spoke, you were waiting for HR. Did they reply before you lost your job?” Attach a clickable **Based on case 03522** reference. | **Next turn** |
| 3 · A new connection | Sarah says “They let me go two weeks after I complained. I have the letter.” Suggest “Can we confirm the dates on your complaint and the letter?” Highlight the two facts that prompted the question. Avoid making a legal determination. | **Review follow-up** |
| 4 · Close the loop | Show a draft case update, the caller’s task to send the documents, the team’s task to review them and a proposed callback date. Let the visitor adjust the date and see the message change. | **Preview next call** shows the prior commitment in the caller card. **Replay** resets the example. |

**Visual direction.** Use a compact dark call console. Keep the transcript in place, bring the relevant record alongside it and update one prominent “Suggested next question” card. Briefly highlight the phrases that changed. On small screens stack the quote, case reference and recommendation above the action. Keep **With history / Without history** reversible at the second moment. Label the comparison as an illustration. The actual app retrieves records automatically.

**Two audiences.** Keep Operations and Engineering under “Why this changed.” For Operations, explain how the open task saves Sarah from repeating the story. For Engineering, explain how the app looks up spoken contact details, combines the record, transcript and service guide, and can regenerate the suggestion if a different match arrives. Show one concrete trade-off between showing an early prompt and waiting for context.

**Pilot brief.** Ask whether the assistant helps staff follow through on prior commitments. Compare the same fictional calls with and without assistance. Measure time to the first relevant question, missed outstanding actions and corrections to the wrap-up. Stop on a wrong-record disclosure. Only widen the trial if staff catch more outstanding actions without additional corrections. Keep identity handling as a pilot safeguard. The repository demo uses a phone or email match and does not implement a separate identity challenge. Present all measures as proposed.

**Evidence.** The [presenter scenario](https://github.com/bhavesh-chainani/realtime-conversation-intelligence/blob/962ebba43c4a11fcb62d1ddb2eccc04caab7fcbf/docs/DEMO_PRESENTER_SCRIPT.md) links an earlier complaint to a new event. The [orchestrator](https://github.com/bhavesh-chainani/realtime-conversation-intelligence/blob/962ebba43c4a11fcb62d1ddb2eccc04caab7fcbf/backend/orchestrator.py) updates guidance as context arrives. The [suggestion panel](https://github.com/bhavesh-chainani/realtime-conversation-intelligence/blob/962ebba43c4a11fcb62d1ddb2eccc04caab7fcbf/frontend/app/components/suggestions-panel.tsx) references cases. The [wrap-up editor](https://github.com/bhavesh-chainani/realtime-conversation-intelligence/blob/962ebba43c4a11fcb62d1ddb2eccc04caab7fcbf/frontend/app/components/wrapup-panel.tsx) and [case store](https://github.com/bhavesh-chainani/realtime-conversation-intelligence/blob/962ebba43c4a11fcb62d1ddb2eccc04caab7fcbf/backend/case_store.py) put staff in control of the saved record. The public replay keeps its example in memory and sends nothing.

## 6 · Meridian Watch Assembler

**Suggested headline**

> Build a watch, one part at a time.

**Ownership copy**

> I built a watch assembler that turns a description into an editable design. You can change the case, dial, hands, bezel, strap and movement, then look for real parts to match your build.

### The interaction

1. **Start with a complete running watch.** Lead with the studio’s Blue hour build on a warmly lit, neutral surface. Use the [actual renders](https://github.com/bhavesh-chainani/watch-assembler/blob/8c192fa262dff7cdaa57c997a942f5e8341a0e0f/docs/watch-preview.png) as the quality reference. Offer three visibly different starting points from the repo, Blue hour, Blackwater and Rosé. Keep the scale and center fixed during changes.
2. **Apply a request.** Offer a one-click sample edit, “Keep the blue dial. Give me a leather strap and show the weekday.” Highlight the switch to cognac leather and NH36, then zoom briefly to the day and date window. Label this as a sample edit. Offer **Compare original** and **Undo**. Don’t imply that free text is being sent to a model.
3. **Let visitors take over.** Show six labelled part controls with two or three visual choices each. Default to Strap so the first manual edit changes the silhouette. Keep the other five choices intact. Let the visitor select NH35, NH36 or NH38 and see date, day and date, or a clean face. Explain the effect beside each model number. Hands follow local time.
4. **Show what goes into the build.** **View my parts** reveals the current six choices, each linked back to its control. Show how the full studio can fit a supplier dial photo, pin variants and assemble a partial parts list. Offer one actual studio capture of that workflow or a source link. Avoid live prices, purchase actions and promises of physical fit.

**Visual direction.** Put the large watch beside a short parts selector. Use close-up thumbnails of the current parts, a subtle highlight on the changed part and one-tap comparison. On phones keep the watch visible above a compact two-row selector. Keep the watch legible with animation disabled.

**Engineering approach.** Adapt the project’s [design and compatibility rules](https://github.com/bhavesh-chainani/watch-assembler/blob/8c192fa262dff7cdaa57c997a942f5e8341a0e0f/lib/design.ts), [canvas renderer](https://github.com/bhavesh-chainani/watch-assembler/blob/8c192fa262dff7cdaa57c997a942f5e8341a0e0f/lib/render.ts) and [template assets](https://github.com/bhavesh-chainani/watch-assembler/blob/8c192fa262dff7cdaa57c997a942f5e8341a0e0f/docs/steel-template.md) for a browser-only preview. Load the renderer as the section approaches the viewport. Start with a static render that stays visible if canvas fails. Keep the full app’s [prompt handling](https://github.com/bhavesh-chainani/watch-assembler/blob/8c192fa262dff7cdaa57c997a942f5e8341a0e0f/lib/prompt.ts), [dial fitting](https://github.com/bhavesh-chainani/watch-assembler/blob/8c192fa262dff7cdaa57c997a942f5e8341a0e0f/lib/dial-fit.ts) and [supplier features](https://github.com/bhavesh-chainani/watch-assembler/blob/8c192fa262dff7cdaa57c997a942f5e8341a0e0f/README.md) in the build notes. No model keys or vendor calls are needed on the portfolio.

## 7 · Delivery order and acceptance checks

| Pass | Work | Check |
| --- | --- | --- |
| 1 · Make both projects obvious | Update Hero, Header and Projects. Preserve #work, #call-assistant, #meridian and #pilot-brief. | Both demos are one click away. Direct links show the project name and first action. The pilot link expands the brief and printing still works. |
| 2 · Show how history changes the call | Update CallReplay and PilotBrief with the fictional case, comparison and editable follow-up. | Toggling context changes the question while keeping the quote. Switching audience preserves the turn. Replay clears the edited date. |
| 3 · Assemble the watch | Replace the fixed SVG in WatchStudio with a lightweight version of the studio renderer and local state. | Every part visibly changes. Calendar rules hold through presets, edits, comparison and undo. The hero loads independently. |
| 4 · Review | Check on narrow phones and desktop with keyboard and reduced motion. Test the static export and source links. | The page stays readable without interaction. No personal data, paid calls or invented results. |

## 8 · Professional experience

Introduce Bhavesh with a portrait, a short account of how he works with customers and engineers, and his education. Then, before the two independent demos, show PwC AI Hub, Johnson & Johnson and BNP Paribas in reverse chronological order. Keep both PwC positions together to show the promotion. Give each employer a single account of responsibility and technical scope.

## 9 · Reader tests

Ask people who have not seen the projects. Use the answers to refine the first screen of each demo.

- **Visitor, 10 seconds** — “What did Bhavesh build?” Look for an assistant that uses a caller’s history and an assembler for an entire watch.
- **Recruiter, 20 seconds** — “What would you ask him to demonstrate to a customer?” Listen for a concrete example of explaining a decision or translating a request into a working feature.
- **Hiring manager, 60 seconds** — “What changed Sarah’s next question? Why did the calendar change? Which parts run in this preview and which belong to the full projects?”
