# Handoff — Skills & Prompt Codes bundle

**Date:** 2026-11-29 (Asia/Bangkok)
**User:** ทัน (tanlull). Writes in Thai and English. Works at NT (some skills are NT-branded).
**Attach with this handoff:** `my-skills-and-prompts.md`

---

## 1. Background

An earlier chat (shared link: https://claude.ai/share/3ebd562a-137c-46aa-983e-062ac04a24e4) covered two things:

1. **Summary images from Facebook Reels.** The user sent Reel links about "secret ChatGPT commands." For each clip, Claude made a one-page infographic artifact (1080×1440, Thai text) and sometimes an image-generation prompt for ChatGPT, Gemini or Midjourney.
2. **Skills work.** Claude summarised the **thai-editorial-motion** skill (from a Google Drive file, written for Codex). It also built a **Skills Portal** artifact (search, examples, download as .skill, SKILL.md or .zip, add/edit/import), and bundled 9 custom skills into `my-skills.md` and `my-skills.zip`.

Those artifacts and files belong to the earlier chat and can't be opened from a share link.

## 2. What this chat produced

**`my-skills-and-prompts.md`** (about 76 KB) has two parts.

**Part 1: prompt codes.** 36 codes from 8 clips, each in a table with a "Works in" column.

| # | Clip (source page) | Codes |
|---|---|---|
| 1 | Learn 10× faster (ลี่ลองให้ – Your Tech Mate) | /interactivevisualizelearning, /inchatflashcards, /blueprint, /generatehandwrittenimage |
| 2 | Photo transforms (Qi AI & Tech) | /bts, /adcreative, /explodeview, /impossibleangle, /surreal |
| 3 | Pet photos (Qi AI & Tech) | /petsticker, /petpassport, /petmagazine, /pethuman, /royalpet |
| 4 | Photo fixes (AI ภาพนี้ให้หน่อย) | /fixlight, /deblur, /skyfix |
| 5 | Men's looks (Qi AI & Tech) | /newhaircut, /suitup, /streetfit, /dreamcar, /tattoopreview, /fitnessposter |
| 6 | Product ads (Didgitize) | /3Dposter, /fashioncampaign, /lightpremium, /levitation |
| 7 | Book summary (1% Mindshift CEO) | /mindmap*, /visualcomics*, /sketchnote, /flashcard |
| 8 | One-image explainers (Dewko – กรรมกร AI) | /timelineview, /anime-explainer, /explodedview, /mindmap, /visualcheatsheet |

\* The code name was guessed from the result name.

"Works in" split:
- **Both Claude and ChatGPT (8):** /interactivevisualizelearning, /inchatflashcards, /blueprint, /mindmap, /flashcard, /timelineview, /visualcheatsheet, and /explodedview (ChatGPT gives a realistic picture, Claude a simple diagram).
- **ChatGPT only (28):** everything that needs image generation or photo editing.

**Part 2: custom skills.** The user chose these 5 only.

| Skill | In bundle | Works in |
|---|---|---|
| academic-paper-writer | Full SKILL.md | Claude and ChatGPT |
| humanizer (v2.8.0) | Full SKILL.md (README, LICENSE, AGENTS.md left out) | Claude and ChatGPT |
| thai-docx | SKILL.md + scripts/thai_docx.py | Claude and ChatGPT (needs code execution) |
| thai-slide-fonts | SKILL.md + scripts/thai_fonts.py, scripts/example.py | Claude and ChatGPT (needs code execution) |
| thai-editorial-motion | **8-step summary only** | Claude Code or Codex (Remotion video build) |

Excluded on purpose: nt-kpi, nt-employee-kpi, mq5-macos-backtest, compile-cpp-dll. Also not used from the repo: macos-mq5-compile, nt-slide, nt-web-theme, mascot-3d.

## 3. Sources

- Skills repo (public): https://github.com/tanlull/skills. Skills are stored as `.skill` archives (zip), `humanizer-main.zip`, and usage notes in `docs/`.
- ChatGPT supports the same SKILL.md / Agent Skills format: standalone skills work in the ChatGPT desktop app, Codex CLI and IDE extension, and plugin-bundled skills work in ChatGPT web, desktop and mobile (https://learn.chatgpt.com/docs/build-skills).

## 4. Open items and next steps

1. **thai-editorial-motion full SKILL.md is missing.** It isn't in the GitHub repo. Ask the user to add it to the repo or attach it, then replace the summary in Part 2.
2. **Skills Portal (from the earlier chat):** still not checked on screen. If it's continued, consider adding a "Prompt codes" section with the Works-in labels.
3. **Optional:** install the 4 complete skills as real Claude skills (propose_skills / upload the .skill files), or package them for ChatGPT.

## 5. Caveats to keep

- The prompt codes are **not real ChatGPT features**. They are labels for longer prompts that the pages hand out (often by DM after commenting "GPT"). Many descriptions were inferred from the code names.
- In Claude, describe the task in words instead of typing only the code. Claude won't recognise these codes.
- AI image tools often misspell Thai text. Prefer the HTML infographics when exact text matters.
