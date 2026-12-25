---
name: ui-review
description: Review a web page or screenshot for usability, WCAG accessibility and UI text. Use when the user asks for feedback on a UI, or whether it is accessible.
---

# UI review

One pass over a rendered UI, ending in one ranked list of findings. Review only: the user picks what gets fixed.

Judge against **WCAG 2.2 AA**, and against what this page is for. If the page's purpose or main task isn't clear from the page, repo or conversation, ask before reviewing.

**Screenshot or mockup only?** Skip steps 1 and 2, do step 3 from the image, and list keyboard, screen reader names and measured contrast under "Not checked".

## 1. Run the checks

Serve the page locally if it isn't already running, then:

1. Run `fetch-axe.sh` from this skill's folder. It prints the path of a pinned, hash-checked axe-core. It needs `npm`, and adds nothing to the project.
2. Read `checks.js`, fill in `AXE_PATH` and `PAGE_URL`, and pass it to Playwright's run-code tool. It returns, at phone (390 px) and desktop (1280 px) widths, the axe results and any sideways overflow, plus every keyboard stop in order.

If either can't run here, carry on with the other steps and say so under "Not checked".

A page behind a login or with states (open menu, form error, empty list): get it into each state and run axe there too. Done when every state the main task passes through has been checked.

## 2. Cover what axe can't see

Axe finds only part of the problems, so a clean result is not a pass. Take a screenshot at each width, and settle each of these:

- **Every control is a keyboard stop.** Compare the stops with what looks clickable in the screenshot. A clickable `<div>` appears in neither the stops nor axe's results.
- **Focus is visible at every stop**, in an order that matches the layout. A stop with outline `none` and no box shadow needs a screenshot while focused. `loopedTo` above 0 is a trap.
- **Every input has a visible label.** Axe accepts a placeholder, which disappears on typing.
- **Each `incomplete` item** from axe, decided by eye.
- **Zoom**: at 200% nothing is cut off or overlapping.

## 3. Critique the design

Walk through the main task as a first-time user, then ask:

- **Hierarchy**: what draws the eye first, and is it what the task needs first?
- **Friction**: which steps, choices or fields could go?
- **Consistency**: do things that look alike behave alike, and the reverse? Do sizes, spacing and colours come from a small set?
- **States**: what shows while loading, when empty, and on failure?
- **Text**: a button names its outcome ("Save changes", not "Submit") and keeps that name through the flow. An error says what happened and how to fix it. An empty state says how to start.

## 4. Report

Lead with one or two sentences: does the page do its job, and what matters most. Then one table, worst first:

| # | Severity | Problem | Where | Fix |
|---|---|---|---|---|

- **Blocks**: someone can't complete the task.
- **Hurts**: they can, but slowly or with mistakes.
- **Polish**: noticeable, no effect on the task.

Name the element or selector under Where, and the WCAG criterion with its number where one applies. Merge findings that share a cause and a fix. Keep a matter of taste out of the table, or mark it as taste.

End with **Works well** (only what a redesign should keep) and **Not checked** (always includes a real screen reader). Then offer to fix the findings the user picks, or to file them as tickets.

Close the browser, and delete the screenshots and the `.playwright-mcp` folder if they landed in the repo.
