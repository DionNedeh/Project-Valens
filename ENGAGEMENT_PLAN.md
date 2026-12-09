# Project Valens engagement and learning plan

## Purpose and baseline

A reader arriving tired or worried should be able to find one useful action, understand one idea, or take a pause. Any of these is a successful visit. Feedback about the effort involved in reading the site informed this plan. Improved comprehension and recall are hypotheses to test with readers.

The December 2026 review used [main at b6eefa1](https://github.com/DionNedeh/Project-Valens/tree/b6eefa1a41d88e25a86be0c49def1fc1aeec42da), including [research PR 14](https://github.com/DionNedeh/Project-Valens/pull/14). Build on the existing static site, written content, linked evidence, unscored games, short story, private self-check, mobile layout and no-tracking approach. Preserve existing section URLs, keyboard access and reduced-motion behavior.

## 1. Make the opening useful to three kinds of reader

The original opening offers support and a pause. A supporter reaches their specific guide after eight cards and a comparison. Nine mobile navigation links occupy a horizontal scrolling row.

- Keep the title, shorten the introduction, explain the staffing status, and give support and pause the clearest visual priority.
- Add direct links for a supporter and for someone wanting a short example. Give immediate-danger guidance a direct link that works without scripting.
- Offer the complete mobile navigation in a native “All sections” disclosure. Keep companion-project references secondary.
- Check that a tired reader and a supporter can each reach their destination in one selection, and that old links and the skip link still work.

## 2. Give each activity a satisfying short version

- Add “Try one pair” beside the full eight-card sorter. Begin with the existing praise and agreement pair. Let the reader see the explanation without guessing, stop after a complete lesson or try another pair. Reuse the same card data.
- Make the existing synopsis of Rae’s two weeks available beside the playable story. Compare sleep, everyday routine and who saw the idea outside the chat.
- Place a selectable, printable conversation opener next to the relevant results for a trusted person and a professional. Preserve the whole comparison and full activities.

## 3. Make the research easier to learn from

- Use Document 18 to teach readers to ask what a number counts. Near the existing dated findings, show the study unit, observation and limitation, then offer an optional reveal about the 189 investigator-enacted daily conversations.
- Keep the dated findings and primary-source trail. Add question-led routes to the library index for clinical observations, product responses and supports with outcome evidence.
- Maintain research material in its source Markdown or the owning generator inputs. Regenerate published pages using `python tools/build_site.py`. Check units and limitations against the cited study.

## 4. Give the interface a more consistent rhythm

- Give each panel one prominent action where appropriate. Keep optional actions quieter, sources recognizable as links, and the central takeaway readable without interacting.
- Organize support around “Who could I talk to?”, “What could I say?” and “How can I help someone else?” Keep the fuller cards and guidance accessible.
- Show script-dependent controls only after their feature initializes. Preserve the written breathing exercise, reflection guidance, story synopsis and support links if a script fails.
- Make stopping an activity easy. On the noticing game's final screen, link directly to support and give leaving at least as much prominence as starting again. Check focus, reduced motion and privacy.

## 5. Evaluate the changes with readers

This is a proposal for a later opt-in usability session. Use fictional prompts and the same tasks on the baseline and prototype. Readers can participate without sharing personal experiences.

| Task | What to observe |
|---|---|
| Find something a concerned friend could say. | First selection, wrong turns and whether the reader finds a usable sentence unaided. |
| Try one example and stop when ready. | Discoverability, comprehension and whether stopping feels complete. |
| Explain the number 189 in the study. | Correct unit and one conclusion the study cannot support. |
| Navigate with a keyboard and with scripts disabled. | Focus order, visible focus, readable fallbacks and working links. |

Include a narrow phone viewport, enlarged text, reduced motion and a screen reader in delivery checks. The site build checks links, headings and generated output. Reader comprehension needs direct observation. The four implementation changes should be individually reviewable and mergeable by the maintainer.
