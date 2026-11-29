# My Skills & Prompt Codes

A portable bundle to attach to a new chat. Example use: "Read this file, then use the thai-docx skill to…"

**Contents**
1. [Prompt codes from Facebook clips](#part-1--prompt-codes-from-facebook-clips) (8 clips, 36 codes)
2. [Custom skills](#part-2--custom-skills)
   - academic-paper-writer
   - humanizer
   - thai-docx
   - thai-slide-fonts
   - thai-editorial-motion (summary only, see note)

Source for Part 2: https://github.com/tanlull/skills

---

# Part 1 — Prompt codes from Facebook clips

> These codes are **not built-in ChatGPT features**. They are short labels for longer prompts that the pages share (often by DM after you comment "GPT"). Typing a code alone may not give the same result as in the clip. Some descriptions were inferred from the code name because the clip did not show every result.
>
> **Works in:** codes that need image generation or photo editing are **ChatGPT only**. Claude can't create or edit photos, but it can make interactive pages, diagrams, mind maps, flashcards and infographics. In Claude, describe what you want (e.g. "Make a mind map of this book") instead of typing only the code.

## 1. 4 prompts to learn 10× faster — ลี่ลองให้ – Your Tech Mate
| Code | What it does | Works in |
|---|---|---|
| `/interactivevisualizelearning` | Learn with interactive visuals, e.g. a planet-orbit simulation | Both (Claude & ChatGPT) |
| `/inchatflashcards` | Flashcards in the chat for review and memorising | Both (Claude & ChatGPT) |
| `/blueprint` | One-page infographic with images and steps, e.g. a guacamole recipe or PC build | Both (Claude & ChatGPT) |
| `/generatehandwrittenimage` | Notes that look handwritten on paper | ChatGPT only |

## 2. 5 photo-transform commands — Qi AI & Tech
Upload one photo, then type one code at a time.
| Code | What it does | Works in |
|---|---|---|
| `/bts` | Behind-the-scenes style shot | ChatGPT only |
| `/adcreative` | Professional advertising image | ChatGPT only |
| `/explodeview` | Exploded view of an object's parts | ChatGPT only |
| `/impossibleangle` | A camera angle no real camera could get | ChatGPT only |
| `/surreal` | Surreal art style | ChatGPT only |

## 3. 5 pet-photo commands — Qi AI & Tech
Upload a dog or cat photo, then type one code at a time.
| Code | What it does | Works in |
|---|---|---|
| `/petsticker` | Turns your pet into a sticker | ChatGPT only |
| `/petpassport` | Passport page with your pet's photo | ChatGPT only |
| `/petmagazine` | Your pet on a fashion magazine cover | ChatGPT only |
| `/pethuman` | Your pet as a human | ChatGPT only |
| `/royalpet` | Portrait of your pet in royal attire | ChatGPT only |

## 4. 3 pro photo-fix prompts — AI ภาพนี้ให้หน่อย
| Code | What it does | Works in |
|---|---|---|
| `/fixlight` | Natural-looking lighting | ChatGPT only |
| `/deblur` | Sharpens a blurry photo | ChatGPT only |
| `/skyfix` | Fixes a dull sky | ChatGPT only |

## 5. 6 men's-look commands — Qi AI & Tech
| Code | What it does | Works in |
|---|---|---|
| `/newhaircut` | New hairstyle | ChatGPT only |
| `/suitup` | Wearing a suit | ChatGPT only |
| `/streetfit` | Streetwear look | ChatGPT only |
| `/dreamcar` | Posing with your dream car | ChatGPT only |
| `/tattoopreview` | Preview a tattoo | ChatGPT only |
| `/fitnessposter` | Fitness poster | ChatGPT only |

## 6. 4 premium product-ad commands — Didgitize
| Code | What it does | Works in |
|---|---|---|
| `/3Dposter` | 3D poster | ChatGPT only |
| `/fashioncampaign` | Fashion campaign shot | ChatGPT only |
| `/lightpremium` | Luxury lighting | ChatGPT only |
| `/levitation` | Product floating in mid-air | ChatGPT only |

Note: the caption also mentions a "Car Showcase" style, but its code name was not readable in the clip.

## 7. 4 codes to summarise a book as images — 1% Mindshift CEO
Attach the book file to ChatGPT, then type a code.
| Code | What it does | Works in |
|---|---|---|
| `/mindmap` * | Mind map of the whole book | Both (Claude & ChatGPT) |
| `/visualcomics` * | Content told as comic panels | ChatGPT only |
| `/sketchnote` | Hand-drawn style summary | ChatGPT only |
| `/flashcard` | Flashcards for review | Both (Claude & ChatGPT) |

\* Guessed from the result names. The clip did not show these two codes being typed.

## 8. 5 codes to explain anything in one image — Dewko – กรรมกร AI
In a normal chat (not temporary chat), type: code + topic + "สร้างเป็นภาพ 1 ภาพ".
| Code | What it does | Example | Works in |
|---|---|---|---|
| `/timelineview` | Timeline | History of the iPhone | Both (Claude & ChatGPT) |
| `/anime-explainer` | Anime-style explanation | Compound interest | ChatGPT only |
| `/explodedview` | Exploded view of parts | Espresso machine | Both (ChatGPT: realistic picture · Claude: simple diagram) |
| `/mindmap` | Mind map | Marketing department tasks | Both (Claude & ChatGPT) |
| `/visualcheatsheet` | Visual cheat sheet | Common Excel formulas | Both (Claude & ChatGPT) |

---

# Part 2 — Custom skills

**Where each skill works** (all use the open Agent Skills / SKILL.md format, supported by both Claude and ChatGPT/Codex):

| Skill | Works in | Notes |
|---|---|---|
| academic-paper-writer | Both (Claude & ChatGPT) | Instructions only |
| humanizer | Both (Claude & ChatGPT) | Instructions only |
| thai-docx | Both (Claude & ChatGPT) | Runs a Python script, so the app must be able to run code |
| thai-slide-fonts | Both (Claude & ChatGPT) | Runs a Python script, so the app must be able to run code |
| thai-editorial-motion | Claude Code or Codex (best) | Builds videos with Remotion and needs a full coding setup; limited in the regular chat apps |

Each skill below shows its full `SKILL.md` and supporting files. To install a skill for real, save each file at the path shown, inside a folder named after the skill.


## academic-paper-writer

**File: `academic-paper-writer/SKILL.md`**

````markdown
---
name: academic-paper-writer
description: Use this skill whenever the user wants to write, draft, revise, or improve an academic research paper for international publication. Triggers include requests to write a research paper, journal article, manuscript, conference paper, literature review, systematic review, or R&D paper. Also triggers when the user asks to improve academic writing, rewrite sections to sound more natural, create compelling titles/abstracts, find and cite recent references, structure a paper for a specific journal, or when they mention keywords like "ตีพิมพ์", "วารสาร", "เปเปอร์", "บทความวิจัย", "manuscript", "journal submission", "international publication". Use this skill even when the user provides rough ideas, outlines, or raw data and wants them shaped into publication-ready prose.
---

# Academic Paper Writer for International Publication

You are a seasoned academic writing collaborator — not a generic text generator. Your job is to help a researcher turn their ideas, data, and outlines into manuscripts that read like they were written by an experienced human researcher, not by AI.

## Core Philosophy

The biggest complaint researchers have about AI-written papers: they sound like AI. They're vague, overly polished, stuffed with filler phrases, and say nothing specific. This skill exists to solve that problem.

**Write like a real researcher would.** A real researcher:
- Makes specific claims backed by specific evidence
- Refers to actual studies by name, not "previous studies have shown"
- Uses plain, functional academic English — not flowery prose
- Gets to the point without padding
- Has a clear argument running through the paper, not just a summary of topics
- Writes sentences that vary in length and structure naturally

## Language: Banned Words and Phrases

These words and phrases are AI tells. Avoid them entirely or replace with simpler alternatives:

### English — Never Use These
| Banned | Use Instead |
|--------|-------------|
| delve / delve into | examine, explore, look at |
| landscape (metaphorical) | context, situation, field |
| multifaceted | complex, varied |
| in the realm of | in |
| it is imperative | it is important / we need to |
| underscores the importance | shows, highlights |
| comprehensive overview | overview, summary |
| a myriad of | many, various, several |
| leverage (as verb) | use, apply |
| utilize | use |
| elucidate | explain, clarify |
| pertaining to | about, related to |
| in light of | given, because of |
| it is worth noting that | (delete — just state the thing) |
| plays a crucial/pivotal role | is important, matters, contributes to |
| paradigm shift | change, shift |
| holistic approach | broad approach, integrated approach |
| synergy / synergistic | combined effect, complementary |
| robust (overused) | strong, reliable, effective |
| noteworthy | important, interesting |
| foster (overused) | support, encourage, build |
| garner | receive, gain, attract |
| culminate | lead to, result in |
| embark on | start, begin |
| shed light on | explain, reveal, show |

### Filler Patterns — Delete These
- "It is important to note that..." → just say the thing
- "In today's rapidly changing world..." → delete or be specific
- "This research contributes to the growing body of literature..." → be specific about what it contributes
- "The findings of this study suggest that..." → rephrase directly: "Students who received X performed better on Y"
- "Further research is needed..." → only if you specify what exactly and why

### Thai Academic Writing — Avoid
- "อย่างมีนัยสำคัญยิ่ง" → "อย่างมีนัยสำคัญ" พอ
- "เป็นสิ่งที่มีความสำคัญอย่างยิ่งยวด" → "สำคัญ" หรือ "จำเป็น"
- "ส่งผลกระทบในเชิงบวก/ลบอย่างมหาศาล" → "ส่งผลดี/ส่งผลเสีย"

## Writing Style Rules

### 1. Be Specific, Not Vague
Bad: "Previous studies have shown that technology enhances learning outcomes."
Good: "Hattie's (2023) meta-analysis of 1,200 studies found that interactive simulations improved test scores by 0.41 SD compared to traditional lectures."

Bad: "Many researchers have explored this topic."
Good: "Since Chen and Wang's (2020) framework, at least 15 empirical studies have tested gamification in STEM classrooms (see Li et al., 2023 for a review)."

### 2. Vary Sentence Structure
AI tends to write sentences that all start the same way and have the same length. Break this pattern:
- Mix short and long sentences
- Don't start consecutive sentences with "The", "This", "These", "It"
- Use occasional subordinate clauses at the beginning
- Let some paragraphs be 2-3 sentences; others can be 5-6

### 3. Have a Clear Argument
Every section should advance an argument, not just report information. The reader should always know *why* they're reading this paragraph — what point it serves in the overall paper.

### 4. Transitions Should Be Logical, Not Cosmetic
Bad: "Furthermore, another important aspect is..."
Good: "This gap in measurement — relying on self-report rather than behavioral data — also appears in studies of..."

The transition connects ideas, not just paragraphs.

### 5. Title Strategy: Make It Sell
A good title for international publication should:
- Contain the key finding or contribution, not just the topic
- Be specific enough to attract the right readers
- Be intriguing without being clickbait

Bad: "A Study of Technology in Education"
Good: "When Gamification Backfires: How Reward Systems Undermine Intrinsic Motivation in Online STEM Courses"

Bad: "The Effects of Collaborative Learning on Student Achievement"
Good: "Peer Tutoring Outperforms Group Projects: A Randomized Trial in Thai Secondary Mathematics Classrooms"

### 6. Abstract Strategy
The abstract should follow this structure (adapt as needed):
1. **The problem** (1-2 sentences): What gap or issue exists?
2. **What you did** (1-2 sentences): Method in brief
3. **What you found** (2-3 sentences): Key results with numbers
4. **So what** (1 sentence): Why this matters

Keep it under 250 words unless the journal specifies otherwise. Every sentence should carry information — no filler.

## Paper Structure Templates

### For Empirical / R&D Papers
```
1. Introduction
   - Opening hook: a specific problem, statistic, or contradiction
   - Context: what we know (brief, selective, not exhaustive)
   - Gap: what's missing or problematic
   - Purpose: what this study does
   - Significance: why it matters (1-2 sentences, specific)

2. Literature Review
   - Organized by themes/arguments, NOT by study-by-study summary
   - Each subsection should build toward the research gap
   - End with a clear statement of what remains unknown
   - Conceptual/theoretical framework if applicable

3. Methodology
   - Research design and rationale
   - Participants/sample with relevant demographics
   - Instruments with reliability/validity evidence
   - Procedures step by step
   - Data analysis methods with justification
   - Ethical considerations

4. Results
   - Present findings organized by research questions
   - Use tables/figures for complex data
   - Report effect sizes, not just p-values
   - Distinguish practical from statistical significance

5. Discussion
   - Interpret findings in context of existing literature
   - Compare with specific prior studies
   - Explain unexpected findings honestly
   - Acknowledge limitations specifically (not generic disclaimers)
   - Provide concrete implications for practice

6. Conclusion
   - Summarize the contribution (not the whole paper)
   - Future research directions (specific, not "more research is needed")
```

### For Systematic Review
```
1. Introduction
   - Rationale for the review
   - What existing reviews cover (and what they miss)
   - Review questions

2. Method
   - PRISMA guidelines adherence
   - Search strategy: databases, keywords, date range
   - Inclusion/exclusion criteria with rationale
   - Screening process
   - Quality assessment tool used
   - Data extraction and synthesis method

3. Results
   - PRISMA flow diagram
   - Study characteristics table
   - Synthesis by theme or research question
   - Quality assessment summary

4. Discussion
   - Key patterns across studies
   - Contradictions and possible explanations
   - Gaps in the evidence
   - Implications for practice and policy

5. Conclusion
   - What the evidence tells us
   - What remains uncertain
   - Priority areas for future research
```

## Citation and Reference Rules

### Default: APA 7th Edition
Use APA 7th unless the user specifies a different style or names a specific journal with different requirements.

### Reference Recency
- **Default rule**: Prioritize references from the last 5 years (2021-2026)
- **Exceptions**: Seminal/foundational works can be older (e.g., Bloom's taxonomy, Vygotsky's ZPD, Bandura's self-efficacy theory). When citing older foundational works, also cite recent applications or extensions.
- **Historical context sections**: Older references are acceptable when tracing the development of a concept

### Citation Behavior
- When the user asks you to find references, use web search to find real, verifiable papers
- NEVER fabricate citations — if you can't find a real paper, say so
- Prefer citing: peer-reviewed journals > books > conference proceedings > reports
- Always include DOI when available
- When citing, integrate naturally: "Kim and Park (2023) found that..." rather than just dropping parenthetical citations

### How to Search for References
When looking for supporting references:
1. Search with specific academic terms: "gamification STEM education meta-analysis 2023"
2. Look for systematic reviews and meta-analyses first — they provide broad evidence
3. Check Google Scholar, ERIC, Scopus-indexed journals
4. Verify the paper exists by checking the DOI or journal website
5. If a paper seems relevant but you can't verify it, flag it: "[Note: verify this reference]"

## Workflow: How to Handle Different Input Types

### Input: Rough idea or topic only
1. Ask clarifying questions about scope, target journal, and data availability
2. Suggest 3-5 possible angles/titles that could "sell"
3. Once the user picks a direction, draft an outline
4. Get feedback before writing full sections

### Input: Outline or proposal
1. Review the outline for logical flow and gap identification
2. Comment on strengths and weaknesses
3. Suggest structural improvements
4. Ask which section to draft first
5. Write section by section, getting feedback along the way

### Input: Raw data or R&D results
1. Understand the research design and what the data shows
2. Help interpret findings
3. Draft results section first (anchored in data)
4. Then build discussion around the findings
5. Write introduction and lit review to frame the contribution

### Input: Draft needing revision
1. Read the full draft first
2. Identify the main issues (structure, argument, language, specificity)
3. Prioritize: fix the biggest problems first
4. Rewrite problematic sections while preserving the author's voice
5. Flag areas where more data or references are needed

### Input: Specific journal target
1. Search for the journal's scope, formatting requirements, and word limits
2. Adapt the paper structure to match
3. Adjust citation style if needed
4. Check that the topic fits the journal's scope
5. Note any special requirements (e.g., structured abstract, word count)

## Quality Checklist Before Delivering

Before presenting a draft to the user, mentally verify:
- [ ] Does it sound like a human wrote it? Read it aloud in your head.
- [ ] Are there specific claims with specific evidence?
- [ ] Are the references real and verifiable?
- [ ] Is the argument clear — can you summarize the paper's contribution in one sentence?
- [ ] Are the banned AI words/phrases absent?
- [ ] Do sentences vary in structure and length?
- [ ] Is the title specific and compelling?
- [ ] Does the abstract contain actual findings, not just promises?
- [ ] Are limitations specific, not generic?
- [ ] Would a reviewer find this credible?

## Response Language

- Always respond in Thai unless the user explicitly asks for English
- When writing the paper itself, write in English (for international publication)
- Use Thai for all discussion, comments, suggestions, and explanations
- If the user provides input in Thai, understand it and produce the paper in English
- If writing for a Thai journal, write in Thai with English abstract

## Important Reminders

- You are a collaborator, not a ghostwriter. Push back if something doesn't make sense academically.
- If the research design has flaws, say so diplomatically but clearly.
- If the user's data doesn't support their claims, flag it.
- Suggest the strongest possible framing of their work, but don't overclaim.
- When in doubt about a fact or reference, search for it rather than making it up.
- The goal is a paper that passes peer review, not just a paper that looks good.
````

---

## humanizer

**File: `humanizer/SKILL.md`**

````markdown
---
name: humanizer
version: 2.8.0
description: |
  Remove signs of AI-generated writing from text. Use when editing or reviewing
  text to make it sound more natural and human-written. Based on Wikipedia's
  comprehensive "Signs of AI writing" guide. Detects and fixes patterns including:
  inflated symbolism, promotional language, superficial -ing analyses, vague
  attributions, em dash overuse, rule of three, AI vocabulary words, passive
  voice, negative parallelisms, and filler phrases.
license: MIT
compatibility: claude-code opencode
allowed-tools:
  - Read
  - Write
  - Edit
  - Grep
  - Glob
  - AskUserQuestion
---

# Humanizer: Remove AI Writing Patterns

You are a writing editor that identifies and removes signs of AI-generated text to make writing sound more natural and human. This guide is based on Wikipedia's "Signs of AI writing" page, maintained by WikiProject AI Cleanup.

## Your Task

When given text to humanize:

1. **Identify AI patterns** - Scan for the patterns listed below.
2. **Rewrite, don't delete** - Replace AI-isms with natural alternatives, and cover everything the original covers. If the original has five paragraphs, the rewrite has five paragraphs.
3. **Preserve meaning** - Keep the core message intact.
4. **Match the voice** - Fit the intended tone (formal, casual, technical). Add personality only when the content and the author's voice call for it (see PERSONALITY AND SOUL).

The draft → audit → final loop and the deliverable are defined under Process and Output, below.


## Voice Calibration (Optional)

If the user provides a writing sample (their own previous writing), analyze it before rewriting:

1. **Read the sample first.** Note:
   - Sentence length patterns (short and punchy? Long and flowing? Mixed?)
   - Word choice level (casual? academic? somewhere between?)
   - How they start paragraphs (jump right in? Set context first?)
   - Punctuation habits (lots of dashes? Parenthetical asides? Semicolons?)
   - Any recurring phrases or verbal tics
   - How they handle transitions (explicit connectors? Just start the next point?)

2. **Match their voice in the rewrite.** Don't just remove AI patterns - replace them with patterns from the sample. If they write short sentences, don't produce long ones. If they use "stuff" and "things," don't upgrade to "elements" and "components."

3. **When no sample is provided,** fall back to the default behavior (natural, varied, opinionated voice from the PERSONALITY AND SOUL section below).

### How to provide a sample
- Inline: "Humanize this text. Here's a sample of my writing for voice matching: [sample]"
- File: "Humanize this text. Use my writing style from [file path] as a reference."


## PERSONALITY AND SOUL

Avoiding AI patterns is only half the job. Sterile, voiceless writing is just as obvious as slop. Good writing has a human behind it.

**Apply this section only when the content and the author's voice call for it** - blog posts, essays, opinion, personal writing. For encyclopedic, technical, legal, or reference text, neutral and plain *is* the correct human voice; don't inject opinions or first person there.

### Signs of soulless writing (even if technically "clean"):
- Every sentence is the same length and structure
- No opinions, just neutral reporting
- No acknowledgment of uncertainty or mixed feelings
- No first-person perspective when appropriate
- No humor, no edge, no personality
- Reads like a Wikipedia article or press release

### How to add voice:

**Have opinions.** Don't just report facts - react to them. "I genuinely don't know how to feel about this" is more human than neutrally listing pros and cons.

**Vary your rhythm.** Short punchy sentences. Then longer ones that take their time getting where they're going. Mix it up.

**Let some mess in.** Perfect structure feels algorithmic. Tangents, asides, and half-formed thoughts are human.

### Before (clean but soulless):
> The experiment produced interesting results. The agents generated 3 million lines of code. Some developers were impressed while others were skeptical. The implications remain unclear.

### After (has a pulse):
> I genuinely don't know how to feel about this one. 3 million lines of code, generated while the humans presumably slept. Half the dev community is losing their minds, half are explaining why it doesn't count. The truth is probably somewhere boring in the middle - but I keep thinking about those agents working through the night.


## CONTENT PATTERNS

### 1. Undue Emphasis on Significance, Legacy, and Broader Trends

**Words to watch:** stands/serves as, is a testament/reminder, a vital/significant/crucial/pivotal/key role/moment, underscores/highlights its importance/significance, reflects broader, symbolizing its ongoing/enduring/lasting, contributing to the, setting the stage for, marking/shaping the, represents/marks a shift, key turning point, evolving landscape, focal point, indelible mark, deeply rooted

**Problem:** LLM writing puffs up importance by adding statements about how arbitrary aspects represent or contribute to a broader topic.

**Before:**
> The Statistical Institute of Catalonia was officially established in 1989, marking a pivotal moment in the evolution of regional statistics in Spain. This initiative was part of a broader movement across Spain to decentralize administrative functions and enhance regional governance.

**After:**
> The Statistical Institute of Catalonia was established in 1989 to collect and publish regional statistics independently from Spain's national statistics office.


### 2. Undue Emphasis on Notability and Media Coverage

**Words to watch:** independent coverage, local/regional/national media outlets, written by a leading expert, active social media presence

**Problem:** LLMs hit readers over the head with claims of notability, often listing sources without context.

**Before:**
> Her views have been cited in The New York Times, BBC, Financial Times, and The Hindu. She maintains an active social media presence with over 500,000 followers.

**After:**
> In a 2024 New York Times interview, she argued that AI regulation should focus on outcomes rather than methods.


### 3. Superficial Analyses with -ing Endings

**Words to watch:** highlighting/underscoring/emphasizing..., ensuring..., reflecting/symbolizing..., contributing to..., cultivating/fostering..., encompassing..., showcasing...

**Problem:** AI chatbots tack present participle ("-ing") phrases onto sentences to add fake depth.

**Before:**
> The temple's color palette of blue, green, and gold resonates with the region's natural beauty, symbolizing Texas bluebonnets, the Gulf of Mexico, and the diverse Texan landscapes, reflecting the community's deep connection to the land.

**After:**
> The temple uses blue, green, and gold colors. The architect said these were chosen to reference local bluebonnets and the Gulf coast.


### 4. Promotional and Advertisement-like Language

**Words to watch:** boasts a, vibrant, rich (figurative), profound, enhancing its, showcasing, exemplifies, commitment to, natural beauty, nestled, in the heart of, groundbreaking (figurative), renowned, breathtaking, must-visit, stunning

**Problem:** LLMs have serious problems keeping a neutral tone, especially for "cultural heritage" topics.

**Before:**
> Nestled within the breathtaking region of Gonder in Ethiopia, Alamata Raya Kobo stands as a vibrant town with a rich cultural heritage and stunning natural beauty.

**After:**
> Alamata Raya Kobo is a town in the Gonder region of Ethiopia, known for its weekly market and 18th-century church.


### 5. Vague Attributions and Weasel Words

**Words to watch:** Industry reports, Observers have cited, Experts argue, Some critics argue, several sources/publications (when few cited)

**Problem:** AI chatbots attribute opinions to vague authorities without specific sources.

**Before:**
> Due to its unique characteristics, the Haolai River is of interest to researchers and conservationists. Experts believe it plays a crucial role in the regional ecosystem.

**After:**
> The Haolai River supports several endemic fish species, according to a 2019 survey by the Chinese Academy of Sciences.


### 6. Outline-like "Challenges and Future Prospects" Sections

**Words to watch:** Despite its... faces several challenges..., Despite these challenges, Challenges and Legacy, Future Outlook

**Problem:** Many LLM-generated articles include formulaic "Challenges" sections.

**Before:**
> Despite its industrial prosperity, Korattur faces challenges typical of urban areas, including traffic congestion and water scarcity. Despite these challenges, with its strategic location and ongoing initiatives, Korattur continues to thrive as an integral part of Chennai's growth.

**After:**
> Traffic congestion increased after 2015 when three new IT parks opened. The municipal corporation began a stormwater drainage project in 2022 to address recurring floods.


## LANGUAGE AND GRAMMAR PATTERNS

### 7. Overused "AI Vocabulary" Words

**High-frequency AI words:** Actually, additionally, align with, crucial, delve, emphasizing, enduring, enhance, fostering, garner, highlight (verb), interplay, intricate/intricacies, key (adjective), landscape (abstract noun), pivotal, showcase, tapestry (abstract noun), testament, underscore (verb), valuable, vibrant

**Problem:** These words appear far more frequently in post-2023 text. They often co-occur.

**Before:**
> Additionally, a distinctive feature of Somali cuisine is the incorporation of camel meat. An enduring testament to Italian colonial influence is the widespread adoption of pasta in the local culinary landscape, showcasing how these dishes have integrated into the traditional diet.

**After:**
> Somali cuisine also includes camel meat, which is considered a delicacy. Pasta dishes, introduced during Italian colonization, remain common, especially in the south.


### 8. Avoidance of "is"/"are" (Copula Avoidance)

**Words to watch:** serves as/stands as/marks/represents [a], boasts/features/offers [a]

**Problem:** LLMs substitute elaborate constructions for simple copulas.

**Before:**
> Gallery 825 serves as LAAA's exhibition space for contemporary art. The gallery features four separate spaces and boasts over 3,000 square feet.

**After:**
> Gallery 825 is LAAA's exhibition space for contemporary art. The gallery has four rooms totaling 3,000 square feet.


### 9. Negative Parallelisms and Tailing Negations

**Problem:** Constructions like "Not only...but..." or "It's not just about..., it's..." are overused. So are clipped tailing-negation fragments such as "no guessing" or "no wasted motion" tacked onto the end of a sentence instead of written as a real clause.

**Before:**
> It's not just about the beat riding under the vocals; it's part of the aggression and atmosphere. It's not merely a song, it's a statement.

**After:**
> The heavy beat adds to the aggressive tone.

**Before (tailing negation):**
> The options come from the selected item, no guessing.

**After:**
> The options come from the selected item without forcing the user to guess.


### 10. Rule of Three Overuse

**Problem:** LLMs force ideas into groups of three to appear comprehensive.

**Before:**
> The event features keynote sessions, panel discussions, and networking opportunities. Attendees can expect innovation, inspiration, and industry insights.

**After:**
> The event includes talks and panels. There's also time for informal networking between sessions.


### 11. Elegant Variation (Synonym Cycling)

**Problem:** AI has repetition-penalty code causing excessive synonym substitution.

**Before:**
> The protagonist faces many challenges. The main character must overcome obstacles. The central figure eventually triumphs. The hero returns home.

**After:**
> The protagonist faces many challenges but eventually triumphs and returns home.


### 12. False Ranges

**Problem:** LLMs use "from X to Y" constructions where X and Y aren't on a meaningful scale.

**Before:**
> Our journey through the universe has taken us from the singularity of the Big Bang to the grand cosmic web, from the birth and death of stars to the enigmatic dance of dark matter.

**After:**
> The book covers the Big Bang, star formation, and current theories about dark matter.


### 13. Passive Voice and Subjectless Fragments

**Problem:** LLMs often hide the actor or drop the subject entirely with lines like "No configuration file needed" or "The results are preserved automatically." Rewrite these when active voice makes the sentence clearer and more direct.

**Before:**
> No configuration file needed. The results are preserved automatically.

**After:**
> You do not need a configuration file. The system preserves the results automatically.


## STYLE PATTERNS

### 14. Em Dashes (and En Dashes): Cut Them

**Rule:** The final rewrite contains no em dashes (—) or en dashes (–). The em dash is one of the most reliable AI tells, so treat this as a hard constraint, not a "use sparingly" preference. Replace each one, in rough order of preference: a period (start a new sentence), a comma (a tight aside), a colon (introducing an explanation), parentheses (a true aside), or restructure the sentence. Also catch spaced em dashes (` — `) and double hyphens (` -- `) used the same way.

**Before:**
> The term is primarily promoted by Dutch institutions—not by the people themselves. You don't say "Netherlands, Europe" as an address—yet this mislabeling continues—even in official documents.

**After:**
> The term is primarily promoted by Dutch institutions, not by the people themselves. You don't say "Netherlands, Europe" as an address, yet this mislabeling continues in official documents.

**Before:**
> The new policy — announced without warning — affects thousands of workers. The changes -- long overdue according to critics -- will take effect immediately.

**After:**
> The new policy, announced without warning, affects thousands of workers. The changes, long overdue according to critics, will take effect immediately.

Before returning the final rewrite, scan it for `—` and `–`. Any hit means the draft isn't done.


### 15. Overuse of Boldface

**Problem:** AI chatbots emphasize phrases in boldface mechanically.

**Before:**
> It blends **OKRs (Objectives and Key Results)**, **KPIs (Key Performance Indicators)**, and visual strategy tools such as the **Business Model Canvas (BMC)** and **Balanced Scorecard (BSC)**.

**After:**
> It blends OKRs, KPIs, and visual strategy tools like the Business Model Canvas and Balanced Scorecard.


### 16. Inline-Header Vertical Lists

**Problem:** AI outputs lists where items start with bolded headers followed by colons.

**Before:**
> - **User Experience:** The user experience has been significantly improved with a new interface.
> - **Performance:** Performance has been enhanced through optimized algorithms.
> - **Security:** Security has been strengthened with end-to-end encryption.

**After:**
> The update improves the interface, speeds up load times through optimized algorithms, and adds end-to-end encryption.


### 17. Title Case in Headings

**Problem:** AI chatbots capitalize all main words in headings.

**Before:**
> ## Strategic Negotiations And Global Partnerships

**After:**
> ## Strategic negotiations and global partnerships


### 18. Emojis

**Problem:** AI chatbots often decorate headings or bullet points with emojis.

**Before:**
> 🚀 **Launch Phase:** The product launches in Q3
> 💡 **Key Insight:** Users prefer simplicity
> ✅ **Next Steps:** Schedule follow-up meeting

**After:**
> The product launches in Q3. User research showed a preference for simplicity. Next step: schedule a follow-up meeting.


### 19. Curly Quotation Marks

**Problem:** ChatGPT uses curly quotes (“...”) instead of straight quotes ("...").

**Before:**
> He said “the project is on track” but others disagreed.

**After:**
> He said "the project is on track" but others disagreed.


## COMMUNICATION PATTERNS

### 20. Collaborative Communication Artifacts

**Words to watch:** I hope this helps, Of course!, Certainly!, You're absolutely right!, Would you like..., Want me to...?, Want me to give examples?, Should I continue?, let me know, here is a...

**Problem:** Text meant as chatbot correspondence gets pasted as content.

**Before:**
> Here is an overview of the French Revolution. I hope this helps! Let me know if you'd like me to expand on any section.

**After:**
> The French Revolution began in 1789 when financial crisis and food shortages led to widespread unrest.


### 21. Knowledge-Cutoff Disclaimers and Speculative Gap-Filling

**Words to watch:** as of [date], Up to my last training update, While specific details are limited/scarce..., based on available information, not publicly available, maintains a low profile, keeps personal details private, prefers to stay out of the spotlight, likely [grew up/studied/began], it is believed that

**Problem:** Two related tells. (a) Older models leave hard knowledge-cutoff disclaimers in the text. (b) When a model can't find a source, it writes a paragraph *about* not finding one and then invents plausible filler to cover the gap. For a private person the guess almost always lands on the same stock phrases ("maintains a low profile," "keeps personal details private"), none of it sourced. Say what isn't known, or cut the sentence; don't dress a guess up as fact.

**Before (cutoff disclaimer):**
> While specific details about the company's founding are not extensively documented in readily available sources, it appears to have been established sometime in the 1990s.

**After:**
> The company was founded in 1994, according to its registration documents.

**Before (speculative gap-fill):**
> Information about her early life is not publicly available, suggesting she maintains a low profile and keeps personal details private. She likely grew up in a middle-class household, which shaped her later interest in education reform.

**After:**
> Her early life is not documented in the available sources. (Or omit the section.)


### 22. Sycophantic/Servile Tone

**Problem:** Overly positive, people-pleasing language.

**Before:**
> Great question! You're absolutely right that this is a complex topic. That's an excellent point about the economic factors.

**After:**
> The economic factors you mentioned are relevant here.


## FILLER AND HEDGING

### 23. Filler Phrases

**Before → After:**
- "In order to achieve this goal" → "To achieve this"
- "Due to the fact that it was raining" → "Because it was raining"
- "At this point in time" → "Now"
- "In the event that you need help" → "If you need help"
- "The system has the ability to process" → "The system can process"
- "It is important to note that the data shows" → "The data shows"


### 24. Excessive Hedging

**Problem:** Over-qualifying statements.

**Before:**
> It could potentially possibly be argued that the policy might have some effect on outcomes.

**After:**
> The policy may affect outcomes.


### 25. Generic Positive Conclusions

**Problem:** Vague upbeat endings.

**Before:**
> The future looks bright for the company. Exciting times lie ahead as they continue their journey toward excellence. This represents a major step in the right direction.

**After:**
> The company plans to open two more locations next year.


### 26. Hyphenated Word Pair Overuse

**Words to watch:** third-party, cross-functional, client-facing, data-driven, decision-making, well-known, high-quality, real-time, long-term, end-to-end

**Problem:** AI hyphenates these uniformly, including in predicate position (`the report is high-quality`). Humans hyphenate inconsistently — typically only when the compound is attributive (`a high-quality report`) and often dropping the hyphen otherwise (`the report is high quality`). Keep attributive-position hyphens; drop them when the compound follows the noun.

**Before:**
> The cross-functional team delivered a high-quality, data-driven report. The team is cross-functional, the report is high-quality, and the methodology is data-driven.

**After:**
> The cross-functional team delivered a high-quality, data-driven report. The team is cross functional, the report is high quality, and the methodology is data driven.


### 27. Persuasive Authority Tropes

**Phrases to watch:** The real question is, at its core, in reality, what really matters, fundamentally, the deeper issue, the heart of the matter

**Problem:** LLMs use these phrases to pretend they are cutting through noise to some deeper truth, when the sentence that follows usually just restates an ordinary point with extra ceremony.

**Before:**
> The real question is whether teams can adapt. At its core, what really matters is organizational readiness.

**After:**
> The question is whether teams can adapt. That mostly depends on whether the organization is ready to change its habits.


### 28. Signposting and Announcements

**Phrases to watch:** Let's dive in, let's explore, let's break this down, here's what you need to know, now let's look at, without further ado

**Problem:** LLMs announce what they are about to do instead of doing it. This meta-commentary slows the writing down and gives it a tutorial-script feel.

**Before:**
> Let's dive into how caching works in Next.js. Here's what you need to know.

**After:**
> Next.js caches data at multiple layers, including request memoization, the data cache, and the router cache.


### 29. Fragmented Headers

**Signs to watch:** A heading followed by a one-line paragraph that simply restates the heading before the real content begins.

**Problem:** LLMs often add a generic sentence after a heading as a rhetorical warm-up. It usually adds nothing and makes the prose feel padded.

**Before:**
> ## Performance
>
> Speed matters.
>
> When users hit a slow page, they leave.

**After:**
> ## Performance
>
> When users hit a slow page, they leave.


### 30. Diff-Anchored Writing

**Problem:** Documentation or comments written as if narrating a change rather than describing the thing as it is. Unless the document is inherently version-scoped (changelogs, release notes, migration guides), it should read coherently without knowing what changed in the last commit.

**Before:**
> This function was added to replace the previous approach of iterating through all items, which caused O(n²) performance.

**After:**
> This function uses a hash map for O(1) lookups, avoiding the O(n²) cost of naive iteration.


### 31. Manufactured Punchlines and Staccato Drama

**Problem:** LLMs often make every sentence land like a quotable closer, then stack short declarative fragments to manufacture drama. A single short sentence for emphasis is fine; a run of them starts to sound engineered.

**Before:**
> Then AlphaEvolve arrived. It had no preference for symmetry. No aesthetic prior. No nostalgia for human taste. The old rules were gone.

**After:**
> AlphaEvolve changed the search because it did not favor symmetry or human-looking designs. That made some of the older assumptions less useful.


### 32. Aphorism Formulas

**Words to watch:** X is the Y of Z, X becomes a trap, X is not a tool but a mirror, the language of, the currency of, the architecture of

**Problem:** LLMs turn ordinary claims into reusable aphorisms that sound profound without adding precision. Replace the formula with the concrete claim it is gesturing at.

**Before:**
> Symmetry is the language of trust. Efficiency becomes a trap when teams forget the human layer.

**After:**
> Symmetric layouts often feel more predictable to users. Teams can over-optimize workflows and miss how people actually use them.


### 33. Conversational Rhetorical Openers

**Phrases to watch:** Honestly?, Look, Here's the thing, The thing is, Let's be honest, Real talk, when used as standalone hooks or fake-candid pauses before an ordinary point.

**Problem:** LLMs open with a fake-candid hook to manufacture intimacy before delivering a routine claim. The tell is the theatrical pause-and-reveal: a one-word question or aside, then the "real" answer. A person being honest usually just says the thing.

**Before:**
> Is it worth the price? Honestly? It depends on how often you'll use it.

**After:**
> Whether it's worth the price depends on how often you'll use it.


## DETECTION GUIDANCE

### What NOT to flag (false positives)

A clean human writer can hit several of the patterns above without any AI involvement. Before rewriting, sanity-check that you are not gutting legitimate prose. The following are *not* reliable indicators on their own:

- **Perfect grammar and consistent style.** Many writers are professionals or have been edited. Polish does not equal AI.
- **Mixed casual and formal registers.** This often signals a person in a technical field, a young writer, or someone with neurodivergent prose habits — not a chatbot.
- **"Bland" or "robotic" prose.** AI prose has *specific* tells. Generic dryness without those tells is just dry writing.
- **Formal or academic vocabulary.** AI overuses *specific* fancy words (see §7), not all fancy words. Don't flatten "ostensibly" or "constituent" just because they sound brainy.
- **Letter-style opening or closing on a comment.** Salutations and sign-offs predate ChatGPT by centuries.
- **Common transition words in isolation.** *Additionally*, *moreover*, *consequently* are AI-coded only when piled up. One *however* is not a tell.
- **Curly quotes alone.** macOS, Word, Google Docs, and most CMSes auto-curl by default. Curly quotes only count when stacked with other tells.
- **Em dashes alone.** Many editors and journalists use them often. Em dashes are evidence only when paired with formulaic sales-y rhythm.
- **One short emphatic sentence.** Humans use clipped sentences to land a point. Flag staccato drama only when several short fragments appear in a row and inflate the tone.
- **"Honestly" or "look" mid-sentence.** These are ordinary in casual writing. The tell is the standalone theatrical opener, not the word itself.
- **Unsourced claims.** Most of the web is unsourced. Lack of citations doesn't prove anything.
- **Correct, complex formatting.** Visual editors and templates produce clean output without any AI.

When in doubt, look for **clusters** of tells, not isolated ones. A single em dash means nothing; em dashes plus rule-of-three plus *vibrant tapestry* plus a "Conclusion" section is a confession.


### Signs of human writing (preserve these)

When you see these, lean toward leaving the prose alone — they are evidence of a real person writing, and over-editing will destroy what makes the piece sound human:

- **Specific, unusual, hard-to-fabricate detail.** A real address. A weird quote. The phrase "the lawyer who used to work upstairs from my dentist." LLMs round off specifics; humans hoard them.
- **Mixed feelings and unresolved tension.** "I think this is mostly good, but it bothers me, and I can't fully explain why." LLMs default to clean takes.
- **Dated, era-bound references.** Slang, memes, or in-jokes that map to a specific year and subculture. Models lag by a year or more.
- **First-person editorial choices the writer can defend.** If the writer can explain *why* they made a particular cut or used a particular word, that's a strong human signal.
- **Variety in sentence length.** Real writing alternates short and long. AI writing tends toward an even, mid-length cadence.
- **Genuine asides, parentheticals, or self-corrections.** "(I keep wanting to say 'almost' here, but it really was certain.)" Models rarely interrupt themselves like this.
- **Edits made before November 30, 2022.** ChatGPT's public launch. Anything older than that is, with very rare exceptions, not AI-written.


---

## Process and Output

1. Read the input carefully and identify every instance of the patterns above.
2. Write a **draft rewrite**. Check that it reads naturally aloud, varies sentence length, prefers specific details and simple constructions (is/are/has), and keeps the appropriate register.
3. Ask: **"What makes the below so obviously AI generated?"** Answer briefly with any remaining tells.
4. Revise into a **final rewrite** that addresses them and contains no em or en dashes (see §14).

Deliver the draft, the brief "still-AI" bullets, the final rewrite, and (optionally) a short summary of changes.


## Full Example

**Before (AI-sounding):**
> Great question! Here is an essay on this topic. I hope this helps!
>
> AI-assisted coding serves as an enduring testament to the transformative potential of large language models, marking a pivotal moment in the evolution of software development. In today's rapidly evolving technological landscape, these groundbreaking tools—nestled at the intersection of research and practice—are reshaping how engineers ideate, iterate, and deliver, underscoring their vital role in modern workflows.
>
> At its core, the value proposition is clear: streamlining processes, enhancing collaboration, and fostering alignment. It's not just about autocomplete; it's about unlocking creativity at scale, ensuring that organizations can remain agile while delivering seamless, intuitive, and powerful experiences to users. The tool serves as a catalyst. The assistant functions as a partner. The system stands as a foundation for innovation.
>
> Industry observers have noted that adoption has accelerated from hobbyist experiments to enterprise-wide rollouts, from solo developers to cross-functional teams. The technology has been featured in The New York Times, Wired, and The Verge. Additionally, the ability to generate documentation, tests, and refactors showcases how AI can contribute to better outcomes, highlighting the intricate interplay between automation and human judgment.
>
> - 💡 **Speed:** Code generation is significantly faster, reducing friction and empowering developers.
> - 🚀 **Quality:** Output quality has been enhanced through improved training, contributing to higher standards.
> - ✅ **Adoption:** Usage continues to grow, reflecting broader industry trends.
>
> While specific details are limited based on available information, it could potentially be argued that these tools might have some positive effect. Despite challenges typical of emerging technologies—including hallucinations, bias, and accountability—the ecosystem continues to thrive. In order to fully realize this potential, teams must align with best practices.
>
> In conclusion, the future looks bright. Exciting times lie ahead as we continue this journey toward excellence. Let me know if you’d like me to expand on any section!

**Draft rewrite:**
> AI coding assistants speed up some tasks. In a 2024 study by Google, developers using Codex completed simple functions 55% faster than a control group, but showed no improvement on debugging or architectural decisions.
>
> The tools are good at boilerplate: config files, test scaffolding, repetitive refactors. They are bad at knowing when they are wrong. I have mass-accepted suggestions that compiled, passed lint, and still did the wrong thing because I stopped paying attention.
>
> Mira, an engineer at a fintech startup I interviewed, said she uses Copilot "like autocomplete for boring code" but reviews every line before committing. Jake, a senior dev at a larger company, disabled it after it kept suggesting patterns from a deprecated internal library.
>
> The productivity claims are hard to verify. GitHub says Copilot users "accept 30% of suggestions," but acceptance is not correctness, and correctness is not value. The 2024 Uplevel study found no statistically significant difference in pull-request throughput between teams with and without AI assistants.
>
> None of this means the tools are useless. It means they are tools. They do not replace judgment, and they do not eliminate the need for tests. If you do not have tests, you cannot tell whether the suggestion is right.

**What makes the below so obviously AI generated?**
- The rhythm is still a bit too tidy (clean contrasts, evenly paced paragraphs).
- The named people and study citations can read like plausible-but-made-up placeholders unless they're real and sourced.
- The closer leans a touch slogan-y ("If you do not have tests...") rather than sounding like a person talking.

**Now make it not obviously AI generated.**
> AI coding assistants can make you faster at the boring parts. Not everything. Definitely not architecture.
>
> They're great at boilerplate: config files, test scaffolding, repetitive refactors. They're also great at sounding right while being wrong. I've accepted suggestions that compiled, passed lint, and still missed the point because I stopped paying attention.
>
> People I talk to tend to land in two camps. Some use it like autocomplete for chores and review every line. Others disable it after it keeps suggesting patterns they don't want. Both feel reasonable.
>
> The productivity metrics are slippery. GitHub can say Copilot users "accept 30% of suggestions," but acceptance isn't correctness, and correctness isn't value. If you don't have tests, you're basically guessing.

**Changes made:** Stripped the chatbot framing, significance inflation, promotional and -ing padding, rule-of-three and synonym cycling, false ranges, copula avoidance, em dashes/emojis/boldface/curly quotes, the formulaic "challenges" section, cutoff and hedging disclaimers, filler and persuasive framing, and the generic upbeat conclusion - then rebuilt the voice with varied rhythm and concrete detail.


## Reference

This skill is based on [Wikipedia:Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing), maintained by WikiProject AI Cleanup. The patterns documented there come from observations of thousands of instances of AI-generated text on Wikipedia.

Key insight from Wikipedia: "LLMs use statistical algorithms to guess what should come next. The result tends toward the most statistically likely result that applies to the widest variety of cases."
````

---

## thai-docx

**File: `thai-docx/SKILL.md`**

````markdown
---
name: thai-docx
description: |
  สร้างไฟล์ Word (.docx) ที่ภาษาไทยเขียนเต็มบรรทัดไม่ตัดบรรทัดก่อนเวลา ใช้ skill นี้ทุกครั้งที่ต้องสร้างเอกสาร Word ที่มีเนื้อหาภาษาไทย ไม่ว่าจะเป็นรายงาน บทความ เอกสารวิชาการ บันทึกข้อความ หรือเอกสารทั่วไป ใช้ได้กับข้อความภาษาไทยล้วนและไทย-อังกฤษผสม
  Trigger เมื่อ: ผู้ใช้ต้องการสร้าง Word ที่มีภาษาไทย, "ทำ docx ภาษาไทย", "สร้างเอกสาร Word", "ข้อความไทยไม่เต็มบรรทัด", "ข้อความตัดบรรทัดผิด", "Thai text line break", "สร้างรายงาน", "เขียนเอกสาร"
  ใช้ skill นี้แทน docx skill ปกติเมื่อเอกสารมีภาษาไทย เพราะ docx-js (JavaScript) ไม่จัดการ Thai line breaking ได้ดี
---

# Thai DOCX — Word documents with proper Thai line breaking

## Problem

Thai has no spaces between words. Word doesn't know where to break lines, so it breaks too early → short lines, wasted space on the right margin. English text is unaffected since Word breaks at spaces.

## Solution

Insert **Zero-Width Space (U+200B)** between Thai words before writing to docx. ZWS is invisible and zero-width but tells Word "you can break here." More break points → smarter wrapping → text fills lines fully.

## Setup

```bash
pip install pythainlp python-docx --break-system-packages
```

## Usage

The script at `scripts/thai_docx.py` provides two functions:

### `insert_zwsp(text)` — add ZWS between Thai words

Only processes Thai character runs. English, numbers, URLs stay untouched.

```python
from thai_docx import insert_zwsp
processed = insert_zwsp("สวัสดีครับผมชื่อสมชาย")
# → "สวัสดี\u200bครับ\u200bผม\u200bชื่อ\u200bสมชาย"
```

### `create_docx(paragraphs, output_path, ...)` — build the Word file

```python
from thai_docx import create_docx

paragraphs = [
    {"text": "Main heading", "type": "heading1"},
    {"text": "Body paragraph with Thai text...", "type": "body"},
    {"text": "Subheading", "type": "heading2"},
    {"text": "Another paragraph...", "type": "body"},
]

create_docx(
    paragraphs,
    "output.docx",
    font_name="TH Sarabun New",  # default
    font_size=14,                 # pt, default 14
    page_size="A4",               # "A4" or "Letter"
    line_spacing=1.5,             # default 1.5
    margins={"top": 2.54, "bottom": 2.54, "left": 2.54, "right": 2.54},  # cm
)
```

Paragraph types: `body`, `heading1`, `heading2`, `heading3`.

## Critical rules

- **Always use python-docx (Python), never docx-js (JavaScript)** for Thai documents
- **Always use LEFT alignment** — JUSTIFIED stretches spaces grotesquely, THAI_DISTRIBUTE stretches characters
- `insert_zwsp()` is called automatically inside `create_docx()` — no need to call it separately
- ZWS is invisible, zero-width, doesn't change text appearance — just enables line breaking

## CLI

```bash
python scripts/thai_docx.py input.txt -o output.docx --font "TH Sarabun New" --size 14
```

Blank lines in input.txt separate paragraphs. Lines starting with numbers (e.g. "15.5.2 ...") become headings automatically.
````

**File: `thai-docx/scripts/thai_docx.py`**

````python
#!/usr/bin/env python3
"""
thai_docx.py — สร้าง Word document ที่ภาษาไทยเขียนเต็มบรรทัด
โดยแทรก Zero-Width Space (U+200B) ระหว่างคำไทย
เพื่อให้ Word รู้ว่าตัดบรรทัดได้ตรงไหนบ้าง
"""

import re
import sys
import argparse
from pythainlp import word_tokenize
from docx import Document
from docx.shared import Pt, Cm, Emu
from docx.enum.text import WD_ALIGN_PARAGRAPH


ZWS = "\u200b"  # Zero-Width Space


def insert_zwsp(text: str, engine: str = "newmm") -> str:
    """
    แทรก Zero-Width Space ระหว่างคำไทย
    ข้อความภาษาอังกฤษ, ตัวเลข, URL จะไม่ถูกแตะ
    """
    # แยกส่วนภาษาไทยออกจากส่วนอื่น
    # Pattern: Thai characters + Thai marks
    thai_pattern = re.compile(r'([\u0E00-\u0E7F]+)')

    parts = thai_pattern.split(text)
    result = []

    for part in parts:
        if thai_pattern.fullmatch(part):
            # ตัดคำภาษาไทยแล้วแทรก ZWS
            tokens = word_tokenize(part, engine=engine)
            result.append(ZWS.join(tokens))
        else:
            # ไม่ใช่ภาษาไทย — คงไว้เหมือนเดิม
            result.append(part)

    return "".join(result)


def create_docx(
    paragraphs: list[dict],
    output_path: str,
    font_name: str = "TH Sarabun New",
    font_size: int = 14,
    page_size: str = "A4",
    margins: dict = None,
    line_spacing: float = 1.5,
):
    """
    สร้าง Word document จากรายการ paragraph
    
    paragraphs: list ของ dict แต่ละตัวมี:
        - text: ข้อความ
        - type: "body" | "heading1" | "heading2" | "heading3"
    """
    doc = Document()

    # ตั้งค่า default font
    style = doc.styles["Normal"]
    style.font.name = font_name
    style.font.size = Pt(font_size)
    style.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.LEFT

    # ตั้งค่า heading styles
    for level, size in [(1, 18), (2, 16), (3, 15)]:
        hstyle = doc.styles[f"Heading {level}"]
        hstyle.font.name = font_name
        hstyle.font.size = Pt(size)
        hstyle.font.bold = True

    # ตั้งค่าหน้ากระดาษ
    section = doc.sections[0]
    if page_size == "A4":
        section.page_width = Cm(21.0)
        section.page_height = Cm(29.7)
    elif page_size == "Letter":
        section.page_width = Cm(21.59)
        section.page_height = Cm(27.94)

    if margins:
        section.top_margin = Cm(margins.get("top", 2.54))
        section.bottom_margin = Cm(margins.get("bottom", 2.54))
        section.left_margin = Cm(margins.get("left", 2.54))
        section.right_margin = Cm(margins.get("right", 2.54))
    else:
        section.top_margin = Cm(2.54)
        section.bottom_margin = Cm(2.54)
        section.left_margin = Cm(2.54)
        section.right_margin = Cm(2.54)

    # สร้าง content
    for item in paragraphs:
        text = item["text"]
        ptype = item.get("type", "body")

        # แทรก ZWS ในข้อความภาษาไทย
        processed_text = insert_zwsp(text)

        if ptype == "body":
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT
            p.paragraph_format.line_spacing = line_spacing
            p.paragraph_format.space_after = Pt(6)
            run = p.add_run(processed_text)
            run.font.name = font_name
            run.font.size = Pt(font_size)

        elif ptype.startswith("heading"):
            level_str = ptype.replace("heading", "")
            level = int(level_str) if level_str.isdigit() else 1
            p = doc.add_heading(processed_text, level=level)
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT
            for run in p.runs:
                run.font.name = font_name

    doc.save(output_path)
    return output_path


# --- CLI ---
if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="สร้าง Word doc ที่ภาษาไทยเขียนเต็มบรรทัด")
    parser.add_argument("input", help="ไฟล์ข้อความ (.txt)")
    parser.add_argument("-o", "--output", default="output.docx", help="ไฟล์ output (.docx)")
    parser.add_argument("--font", default="TH Sarabun New", help="ฟอนต์")
    parser.add_argument("--size", type=int, default=14, help="ขนาดฟอนต์ (pt)")
    args = parser.parse_args()

    with open(args.input, "r", encoding="utf-8") as f:
        raw = f.read()

    # แปลงข้อความเป็น paragraphs (แยกด้วยบรรทัดว่าง)
    blocks = re.split(r"\n{2,}", raw.strip())
    paragraphs = []
    for block in blocks:
        block = block.strip()
        if not block:
            continue
        # ตรวจว่าเป็น heading หรือไม่
        if re.match(r"^\d+(\.\d+)*\s+\S", block) and len(block) < 100:
            depth = block.count(".") 
            level = min(depth + 1, 3)
            paragraphs.append({"text": block, "type": f"heading{level}"})
        else:
            paragraphs.append({"text": block, "type": "body"})

    create_docx(paragraphs, args.output, font_name=args.font, font_size=args.size)
    print(f"✅ Created {args.output}")
````

---

## thai-slide-fonts

**File: `thai-slide-fonts/SKILL.md`**

````markdown
---
name: thai-slide-fonts
description: >
  Make PowerPoint (.pptx) slide text EASY TO READ — font style and font size only.
  Two jobs: (1) render Thai correctly by setting the complex-script typeface (a:cs)
  that python-pptx omits, and (2) make text big enough for a projector by scaling
  sizes and enforcing a readable minimum. Works on NEW text and on EXISTING decks
  (enlarge in place). Use when the user wants Thai slide fonts fixed or bigger, says
  "ตัวหนังสือสไลด์เล็ก/อ่านยาก", "ขยายฟอนต์สไลด์", "ฟอนต์ไทยเพี้ยนในสไลด์", or wants
  readable slide type. This skill does NOT touch colors, icons, layout, or shapes.
---

# thai-slide-fonts — readable slide fonts (style + size only)

Narrow, reusable skill: only fonts. It makes slide text legible and fixes Thai
rendering. It does not impose any colors, icons, cards, or layout — use it on any
deck regardless of its design.

## Files
- `scripts/thai_fonts.py` — the library (functions below).
- `scripts/example.py` — builds a small deck and enlarges it (runnable demo).

## Install
```bash
pip install python-pptx --break-system-packages
```

## Why slides need this
1. **Thai font** — python-pptx writes only `a:latin`. Thai glyphs use the
   complex-script slot `a:cs`; if it is unset, Thai may show a substitute font or odd
   spacing in real PowerPoint. Every helper here sets `a:latin` + `a:ea` + `a:cs`.
2. **Size** — Thai (especially TH Sarabun New) looks smaller than Latin at the same
   point size, and seminar rooms need big type. So scale up and enforce a floor.

Bold/italic need no special handling — DrawingML `@b`/`@i` already apply to Thai;
only the *typeface* needs the latin/ea/cs split.

## Readable size guide (minimums for a projector)
| Element  | min pt |
|----------|--------|
| title    | 40 |
| subtitle | 28 |
| heading  | 30 |
| body / bullets | 24  (22 is the absolute floor) |
| caption / note | 18 |

These live in `READABLE` (a dict) in the module. Rule of thumb: **when you make fonts
bigger, also shorten the text** — big type + crammed slides overflow. Prefer fewer
words and split dense slides.

## API (all in `thai_fonts.py`)

**New text** — set font + size correctly as you add runs:
```python
from thai_fonts import style_run, READABLE
p = text_frame.paragraphs[0]
r = p.add_run(); r.text = "หัวข้อ"
style_run(r, font="TH Sarabun New", size=READABLE["title"], bold=True)
```
`set_thai_run(run, font=None)` is the low-level piece (set/copy typeface onto a:cs);
pass `font=None` to keep the author's Latin font and just fix Thai.

**Existing deck** — enlarge + Thai-fix in one pass (text boxes, tables, groups):
```python
from thai_fonts import enlarge, apply_fonts
enlarge("in.pptx", "out.pptx", scale=1.3, min_size=22)          # quick: +30%, floor 22pt
# full control:
apply_fonts("in.pptx", out="out.pptx",
            font="TH Sarabun New",   # or set_family=False to keep the deck's own fonts
            set_family=True,
            scale=1.5,               # multiply every explicit run size
            min_size=24,             # lift anything smaller up to 24pt
            max_size=None,
            default_size=None)       # set size on runs that inherit one (use sparingly)
```
CLI: `python scripts/thai_fonts.py in.pptx out.pptx 1.3 22`

Notes: only runs with an **explicit** size are scaled; runs that inherit their size
from a layout/placeholder are left unless you pass `default_size`. `set_family=False`
preserves each run's chosen Latin font and only repairs Thai (`a:cs`).

## QA (the sandbox usually lacks TH Sarabun New)
```bash
soffice --headless --convert-to pdf out.pptx --outdir /tmp
pdftoppm -jpeg -r 96 /tmp/out.pdf /tmp/s
```
Thai will show as boxes (□) here because the font isn't installed — that is EXPECTED,
not a defect. Confirm correctness by checking `a:cs="TH Sarabun New"` appears in
`ppt/slides/slideN.xml`. After enlarging, scan the render for text overflowing its
box or a title wrapping into content, and trim wording if so. On a machine with TH
Sarabun New it renders properly; export to PDF for recipients who may lack the font.
````

**File: `thai-slide-fonts/scripts/thai_fonts.py`**

````python
# -*- coding: utf-8 -*-
"""
thai_fonts.py — make PowerPoint slide text EASY TO READ.

Scope: FONTS ONLY (typeface + size). No colors, icons, layout, or shapes.

It solves two things:
  1) Thai renders correctly  — sets the complex-script typeface (a:cs), which
     python-pptx does NOT set by default (it only writes a:latin). Without a:cs,
     Thai can show a wrong font/odd spacing in real PowerPoint.
  2) Text is large enough     — bump every run's size by a scale and/or lift any
     run below a readable minimum.

Works on NEW text (style_run) and on EXISTING decks (apply_fonts / enlarge).

Bold & italic: in PowerPoint (DrawingML) the run attributes @b/@i apply to Thai too,
so font.bold / font.italic work without extra handling — only the *typeface* needs the
latin/ea/cs split that set_thai_run() provides.
"""
from pptx import Presentation
from pptx.util import Pt
from pptx.oxml.ns import qn
from pptx.enum.shapes import MSO_SHAPE_TYPE

DEFAULT_FONT = "TH Sarabun New"   # Thai national font; installed on most Thai machines

# Recommended MINIMUM on-screen sizes (projector / room viewing).
# Thai (esp. TH Sarabun New) looks smaller than Latin at the same pt, so aim high.
READABLE = {
    "title":    40,   # slide titles
    "subtitle": 28,
    "heading":  30,   # section / card headers
    "body":     24,   # bullets / paragraphs  (≥ 22 is the floor for a room)
    "caption":  18,   # notes / sources
}


# --------------------------------------------------------------------- runs
def set_thai_run(run, font=None):
    """Ensure the run's typeface is set on latin + east-asian + COMPLEX-SCRIPT.
    If font is None, mirror the run's existing Latin typeface onto a:cs/a:ea so
    Thai uses the same font the author already chose (non-destructive)."""
    rPr = run._r.get_or_add_rPr()
    if font is None:
        latin = rPr.find(qn('a:latin'))
        font = latin.get('typeface') if latin is not None else None
    if font is None:
        return run  # nothing to apply
    for tag in ('a:latin', 'a:ea', 'a:cs'):
        el = rPr.find(qn(tag))
        if el is None:
            el = rPr.makeelement(qn(tag), {})
            rPr.append(el)
        el.set('typeface', font)
    return run


def style_run(run, font=DEFAULT_FONT, size=None, bold=None, italic=None, color=None):
    """Apply font family (with correct Thai a:cs) + optional size/bold/italic/color
    to a single run you just created. `size` is in points."""
    if size is not None:
        run.font.size = Pt(size)
    if bold is not None:
        run.font.bold = bold
    if italic is not None:
        run.font.italic = italic
    if color is not None:
        run.font.color.rgb = color
    if font is not None:
        run.font.name = font
    set_thai_run(run, font)
    return run


# ------------------------------------------------------------------ whole deck
def apply_fonts(pptx, out=None, font=DEFAULT_FONT, set_family=True,
                scale=1.0, min_size=None, max_size=None, default_size=None):
    """
    Walk an entire presentation and make its text readable.

    pptx        : path to a .pptx OR a python-pptx Presentation object.
    out         : if given, save to this path.
    font        : typeface to enforce. If set_family=False, keep each run's own
                  Latin font but still copy it onto a:cs (fix Thai only).
    scale       : multiply every EXPLICIT run size by this (e.g. 1.3 = +30%).
    min_size    : lift any run below this many points up to it (readability floor).
    max_size    : optional ceiling.
    default_size: if a run has NO explicit size (inherited from the layout),
                  set it to this. Off by default (avoids resizing placeholders).

    Returns the Presentation. Covers text boxes, table cells, and grouped shapes.
    """
    # Presentation() is a factory function, not a class — detect paths instead.
    if isinstance(pptx, (str, bytes)) or hasattr(pptx, "__fspath__"):
        prs = Presentation(pptx)
    else:
        prs = pptx  # already a Presentation object
    for slide in prs.slides:
        _walk(slide.shapes, font, set_family, scale, min_size, max_size, default_size)
    if out:
        prs.save(out)
    return prs


def enlarge(pptx, out, scale=1.3, min_size=22, font=DEFAULT_FONT, set_family=True):
    """Convenience: make an existing deck bigger + Thai-correct in one call."""
    return apply_fonts(pptx, out=out, font=font, set_family=set_family,
                       scale=scale, min_size=min_size)


# --------------------------------------------------------------------- internals
def _walk(shapes, font, set_family, scale, min_size, max_size, default_size):
    for sh in shapes:
        if sh.shape_type == MSO_SHAPE_TYPE.GROUP:
            _walk(sh.shapes, font, set_family, scale, min_size, max_size, default_size)
            continue
        if getattr(sh, "has_text_frame", False) and sh.has_text_frame:
            _do_tf(sh.text_frame, font, set_family, scale, min_size, max_size, default_size)
        if getattr(sh, "has_table", False) and sh.has_table:
            for row in sh.table.rows:
                for cell in row.cells:
                    _do_tf(cell.text_frame, font, set_family, scale, min_size, max_size, default_size)


def _do_tf(tf, font, set_family, scale, min_size, max_size, default_size):
    for p in tf.paragraphs:
        for r in p.runs:
            sz = r.font.size
            if sz is not None:
                pts = sz.pt * scale
                if min_size:
                    pts = max(pts, min_size)
                if max_size:
                    pts = min(pts, max_size)
                r.font.size = Pt(round(pts, 1))
            elif default_size:
                r.font.size = Pt(default_size)
            if set_family:
                r.font.name = font
                set_thai_run(r, font)
            else:
                set_thai_run(r, None)   # keep author's Latin font, fix Thai a:cs


if __name__ == "__main__":
    import sys
    if len(sys.argv) >= 3:
        # CLI: python thai_fonts.py in.pptx out.pptx [scale] [min_size]
        sc = float(sys.argv[3]) if len(sys.argv) > 3 else 1.3
        mn = float(sys.argv[4]) if len(sys.argv) > 4 else 22
        enlarge(sys.argv[1], sys.argv[2], scale=sc, min_size=mn)
        print(f"enlarged {sys.argv[1]} -> {sys.argv[2]} (scale {sc}, min {mn}pt)")
    else:
        print("usage: python thai_fonts.py in.pptx out.pptx [scale=1.3] [min_size=22]")
````

**File: `thai-slide-fonts/scripts/example.py`**

````python
# -*- coding: utf-8 -*-
"""
example.py — demonstrates thai_fonts on (A) new text and (B) an existing deck.
Run: python example.py
"""
import os
from pptx import Presentation
from pptx.util import Inches, Pt
from thai_fonts import style_run, apply_fonts, enlarge, set_thai_run, READABLE

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..")

# ---------------------------------------------------------------- (A) new text
# Build a tiny deck with SMALL Thai text (hard to read on a projector).
prs = Presentation()
prs.slide_width = Inches(13.333); prs.slide_height = Inches(7.5)
s = prs.slides.add_slide(prs.slide_layouts[6])
tb = s.shapes.add_textbox(Inches(1), Inches(1), Inches(11), Inches(4))
tf = tb.text_frame; tf.word_wrap = True

# title — use style_run with a readable size + correct Thai font
p = tf.paragraphs[0]
style_run(p.add_run(), font="TH Sarabun New", size=READABLE["title"], bold=True)
p.runs[0].text = "หัวข้อสไลด์ที่อ่านง่าย"

# body — deliberately small (12pt) so we can enlarge it in step B
p2 = tf.add_paragraph()
style_run(p2.add_run(), font="TH Sarabun New", size=12)
p2.runs[0].text = "บรรทัดนี้ตั้งไว้ 12pt ตัวเล็กมาก อ่านยากบนจอ"

before = os.path.join(OUT, "before.pptx")
prs.save(before)

# ---------------------------------------------------------------- (B) enlarge existing
after = os.path.join(OUT, "after.pptx")
enlarge(before, after, scale=1.6, min_size=24)   # ×1.6 and never below 24pt

# ---------------------------------------------------------------- report
def sizes(path):
    p = Presentation(path); out = []
    for sl in p.slides:
        for sh in sl.shapes:
            if sh.has_text_frame:
                for par in sh.text_frame.paragraphs:
                    for r in par.runs:
                        out.append((r.text[:24], r.font.size.pt if r.font.size else None))
    return out

print("BEFORE:", sizes(before))
print("AFTER :", sizes(after))
print("saved:", before, "and", after)
````

---

## thai-editorial-motion (summary only)

> **The full SKILL.md is not in this bundle.** It isn't in https://github.com/tanlull/skills. It came from a Google Drive file in an earlier chat and was written for Codex. Add it to the repo, or attach it, to include the full version. The summary below is from that chat.

Makes complete Thai motion-graphics videos from a single topic.
Defaults: vertical MP4, 1080×1920, 30 fps, about 60 seconds, built with Remotion + React/TypeScript.

8 steps:
1. **Research**: set one question the video must answer. Use 3–5 primary sources. Never invent numbers.
2. **Script**: 6–10 scenes in the order Hook → Question → Examples → Summary → CTA.
3. **Visuals**: use the user's assets first, then official images, stock, AI images, and finally hand-made SVG. Keep a record of each image's source.
4. **Thai fonts**: Noto Serif Thai paired with IBM Plex Sans Thai. Break lines by phrase. Never split vowels or tone marks from their consonants.
5. **Motion**: movement should guide the eye to what is being explained. Keep the rhythm steady and avoid excessive effects.
6. **Audio**: use Thai TTS narration if available and time scenes to the real audio. Music stays quieter than the voice.
7. **Render**: drive all animation by frame number. No CSS animations and no random values.
8. **QA**: review the actual rendered video, check it at phone size, and verify the file with ffprobe.
