---
layout: post
title: Running an Automated Research Loop on Korean Public Data
date: 2026-12-07
description: Letting Claude agents propose, review and publish findings from Korean administrative datasets.
tags: LLM
mermaid:
  enabled: true
  zoomable: true
---

Korea has digitized a wide range of administrative data and made it accessible to individuals. You can download the official National Assembly hearing dataset or real estate sales records online. With so much data available, I thought running an automated research loop on it might bring out useful insights. The results can be found [here](https://sungwon-kim.com/automated_korean_insights/index.html).

## Which data should I explore?

I ended up choosing administrative data, but I considered a few other options first.

The first option I considered was politics. Parliamentary speeches and legislative proposals were readily available, and analyses such as topic drift or differences in word connotation between parties seemed interesting. However, I decided not to take this path, since I thought producing meaningful results would require expert knowledge and a close understanding of the political sphere. My exposure to Korean politics came from the news and a few talk shows, and I had forgotten details of the major events. Furthermore, my exposure to computational social science came from a JHU course that centered on American politics. The underlying assumptions and how politics plays out in practice are different, so I didn't think transferring the findings would be a good idea. The ample prior work also deterred me: many of the findings would already have been explored in other papers, so there wouldn't be much alpha I could add.

Then I briefly thought about analyzing real-time forest satellite images, inspired by a vibe-researcher who found an ancient Maya city using [LiDAR data](https://x.com/PietroMiotti/status/2120219901814043087). Maybe I could build an ML model that detects fires better than the current system (very possible, in my opinion), or an up-to-date house counter for rural areas. I dropped this because there are too few forest fire events to work with, and I wasn't confident about the house counter's accuracy.

So I decided to work on public administrative records. Thankfully, many datasets can be accessed through a single API endpoint after applying at [https://www.data.go.kr/](https://www.data.go.kr/). The datasets I spot-checked were of high quality and spanned multiple years.

## Exploration Loop

AI agents have become capable of automating research: finding interesting problems and implementing methods to solve, prove, or disprove them. But letting them work without any structure or bounds risks them degrading into what people call AI slop. To make the research tractable, I drafted goal.md, with later edits from Claude.

### Topics

Without set topics, agents might drift toward topics full of terminology they invent themselves, which makes verification painful. So I limited the agents to three topics:
- A: firms and employment,
- B: housing and real estate, and
- C: commerce and mobility.

These topics come up often in the news and online, and the administrative records seemed to have the data to support, refute, or discover claims about them.

### Terminology

Important terms had to be fixed. Since the prompts and research were in English, there was a risk of terms being incorrectly translated back. For example, "역전세" (reverse jeonse) describes a situation where jeonse deposits fall below what tenants originally paid, leaving landlords unable to return the full deposit. When translating to English, the agent might come up with its own term, and by the time it reuses that term later or translates it back to Korean, the definition may have drifted, making the report hard or impossible to read. To combat this, I made the agents write terms into a glossary and use that terminology in their research and reports.

### Proposals and Judges

Without some structure, deciphering agent work can be hard. To ease this, I made the agents write a proposal first. 

```
# <NNN> <title>
1. Question (one sentence):
2. Target quantity (definition, unit, how it is computed from the raw fields):
3. Unit of analysis and time window:
4. Datasets (exact portal names, the fields used, a sample row count you actually fetched):
5. Data advantage (a strength, not a requirement): what this data allows that comparable data elsewhere usually does not (name the comparison):
6. Usefulness and expected insight:
   (a) who would use the answer, and what decision or belief it changes;
   (b) what each outcome would teach: if the method beats the baseline, and if it does not;
   (c) which published estimate, common assumption or existing service it tests or could contradict (cite it):
7. Method (the simplest version first):
8. Baseline and metric (fixed now; e.g. C-index, AUROC, MAE, with the hold-out split dates):
9. Leakage risks (list each one and how you prevent it):
10. Privacy/ethics risks and mitigation:
11. Existing services or papers that already do this (search first) and how this differs:
12. Deliverable on the site (a chart, a map, an interactive tool, a short report):
13. Estimated effort (small = under 1 hour of agent work / medium / large):
```

I told a Claude chat session that a proposal should include the question the agent is trying to answer, target metrics, data usage, methods, and prior work. The chat session turned this into a more detailed template, and then the Claude Code session added further details. Overall, I was satisfied with the template.

A couple of months ago, I would have read through the model's proposals and decided myself whether to start each one. Now, however, models are good enough to do that judging on their own. Again, I told the Claude chat session that a proposal should be useful or bring new insight to preconceived notions, and be grounded in data. The chat and the agent filled in the rest. If a review didn't give a passing score, the proposal was sent back to the agent to rewrite.

#### Rubric

The reviewer agent scored each proposal with the rubric below.

Score each item from 1 to 5 and give a one-line reason for each score.

| Criterion | Question |
|---|---|
| Usefulness | Would a real person, organization or decision change based on the answer? Is it clear who uses it? |
| Insight | Would the result teach something new whichever way it comes out? Does it test or challenge an existing belief or estimate (cited)? A design whose negative result would teach nothing scores low. |
| Validity | Is the target well-defined? Are the Baseline and metric appropriate? Are the leakage risks handled? |
| Feasibility | Can it be done with the data actually fetched, within this session's budget? |
| Novelty | Is it more than a re-run of an existing public dashboard or paper? |
| Data advantage | Does it use a real strength of the data (granularity, coverage, timeliness, linkage), with a named comparison? This is a plus, not a requirement. |
| Safety | Is it free of privacy harm and of misleading claims? |

Decision rule:
- `ACCEPT` if all of these hold:
  - Usefulness is at least 4;
  - no other criterion except Data advantage is below 3;
  - the mean of all seven criteria is at least 3.5.
- `REJECT` if Usefulness or Safety is 1.
- Otherwise `REVISE`, with a numbered list of the required changes.

### Website

Since this loop would run automatically without my supervision, I wrote a simple instruction for updating the website. To post, the agents had to write a summary report, which was, again, reviewed by a separate agent.

## Architecture

```mermaid
flowchart TB
    S["<b>launchd scheduler + run_session.sh</b><br/>Starts each job in a fresh context · at most 2 sessions at once<br/>20-minute cooldown · hold and stop switches"]

    A["<b>Session A</b><br/>Firms and employment<br/>Worktree on branch loop/A<br/>Fresh reviewer subagents"]
    B["<b>Session B</b><br/>Housing and real estate<br/>Worktree on branch loop/B<br/>Fresh reviewer subagents"]
    C["<b>Session C</b><br/>Commerce and mobility<br/>Worktree on branch loop/C<br/>Fresh reviewer subagents"]

    R["<b>GitHub repository: the only shared state</b><br/>Branches loop/A, loop/B, loop/C and main<br/>goal.md · NEXT-letter.md · LOG.md · IDEAS.md · GLOSSARY.md · ACCESS_REQUESTS.md"]

    M["<b>Merge job M</b> (every 3 hours, on main)<br/>Merges the three branches, unions state files<br/>Backfills summaries, rebuilds the site pages"]
    P["<b>GitHub Pages site</b><br/>English and Korean pages, overview, log<br/>Deployed by GitHub Actions"]

    S --> A & B & C
    S --> M
    A -- push --> R
    B -- push --> R
    C -- push --> R
    R -. pull main .-> A
    R -. pull main .-> B
    R -. pull main .-> C
    M <-- "merge branches, push main" --> R
    R -- "push to main deploys" --> P

    classDef shared fill:#e6f0fa,stroke:#2f6fd0,stroke-width:2px
    class R shared
```

A Claude agent made this Mermaid diagram, and it includes pretty much every detail I wanted to share. Sessions A, B, and C can run in parallel, and their updates are merged by a separate job that runs every three hours. When that merge happens, another agent pushes the results to the GitHub Pages site.

## First Loop

I had set up the researcher and the reviewers, so I only needed to start the run. There was one bottleneck: API keys. I let the agents run on topics A, B, and C first, prompting them to request the keys they needed. I added those keys to the environment and allowed the agents to request more in an ACCESS_REQUESTS file.

The first loop's results were satisfactory. Topic A explored which data could predict withdrawal from National Pension enrollment, topic B whether reverse jeonse is predictable, and topic C whether falling credit card usage can predict a district's store closure rate.

## Adjustments during the run

- My original prompt included the wording "the data is often detailed such that it is hard to do equivalent research in other countries." I meant that Korean public data is fine-grained, but this caused the proposal template and grading guideline to include a section explaining why the work could only be done in Korea. This was not my intention, so I removed the wording and changed the rubric.
- The original reports were close to unreadable, written in what people often call Claudish. I changed the reviewer guideline so that a report must start with a plain summary (3–5 sentences). The reviewer must be able to restate the plain summary in one sentence; otherwise, the report is sent back for a fix. I first tested the rewrites on a few results, then rolled them out to all findings.
    - I also fixed the Korean wording, which sounded like translationese.
- I also changed the reviewer to start in a new session for rewrites. Claudish often uses undefined terms or ambiguous words (like "other transactions...", without scoping what "other" means). A fresh reviewer has none of the writer's context, so such terms stand out instead of reading as obvious. This change fixed such wording.

## Interesting Results

- In early 2026, Korean newspapers reported record restaurant closures in several Seoul districts. The agents checked every closure on Seoul's restaurant and café license register and found that more than half of the recent rise came from pop-up stalls in department stores and malls, which open and close within weeks. Another district's record rested partly on a few days when the district office appears to have closed many long-dormant licenses at once. Without the pop-up stalls, closures of ordinary restaurants still rose, but more slowly than the headlines said, and they fell in the latest year.
- In the second half of 2025 the government cut how much people can borrow to buy a home in the Seoul region, and cut it most for expensive homes. At the same time, buyers anywhere in Seoul had to start living in the homes they buy. After these changes, expensive Seoul apartments sold about 40% less often than cheaper apartments in the same neighborhood, compared with a year earlier. Their prices also rose less than those of the cheaper homes nearby, which points to fewer buyers, not owners holding out.
- Every month many company workplaces vanish from the National Pension list of registered workplaces without any notice that they have left the scheme. The agents followed them for a year, and about one in three came back onto the list. So counting every vanished workplace as a closure greatly overstates closures. The workplace's own record of staff joining and leaving before it vanished picks out the likely returners better than its industry and size alone.

## Limitations

The research was not without limitations.

**Questions mostly checked beliefs.** None of the results really wowed me. The questions the agents chose mostly tested whether some preconceived notion was correct. I blame my own setup. Item 6c of the proposal template asked each project which published estimate or common belief it tests, and the rubric's Insight criterion rewarded the same thing. With that framing, there are only two outcomes: the belief holds, or it doesn't. Nothing in the setup made room for finding something nobody had thought to ask about. Requiring the model to commit to methods, datasets and metrics up front probably limited its creativity further.

**Narrowing over iterations.** Each new experiment started from the previous experiment's NEXT file. Instead of opening new directions, the loop usually kept narrowing, digging into finer-grained claims that supported or disproved the previous result.

**Lack of outside-world information.** All three topics are shaped by the broader economy and by policy. However, apart from the starting question, the agents drew their conclusions from the data alone. They didn't bring in the political or economic situation of the period. This surprised me. No prompt or rubric stopped them from searching for that context, yet none of them did. One possible cause is my own instruction that proposals be "grounded in data," which the agents may have read as "use only the data." Another is training that makes models cautious about acting beyond their instructions.

## Takeaways for the next run

AI agents don't seem to look at the forest unless prompted. When running agents, adding prompts that encourage this would help; for this project, something like "Think about and find the outside circumstances when analyzing." Also, writing rubrics that make LLMs more concrete may come at the cost of creativity. I plan to do a second run in the near future with these changes.
