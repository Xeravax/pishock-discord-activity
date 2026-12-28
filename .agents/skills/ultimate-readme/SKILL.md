---
name: ultimate-readme
description: Designs GitHub READMEs that look made for that one project, not generated - banners, image headings, buttons, badges, diagrams and galleries sized to what the project has to show, with only true facts and none of the AI look. Use whenever writing, redesigning, reviewing or extending a README, a GitHub profile README or an organization README, for any language or kind of project.
license: MIT
---

# Ultimate README

The front page of the project: made with taste for this exact project, clean, a little surprising, and only true things. Not a template with the name swapped in, not every GitHub feature at once. Snippets, URLs and parameters: [references/toolbox.md](references/toolbox.md).

## 1. Collect

Read the code, the project manifest or build file, config, commands and their options, the commit history, the release tags, changelog and the existing README. If the author's other repositories share a look (banner style, badge colors, footer), join it.

Note what the project does in one sentence, who reads it (users, operators, developers, several), what can be shown (an effect, an API, a UI, an output), and every real number and service: releases, versions, package registries, usage counts, CI, docs, metrics, and every link the user gave. Each turns into a badge, widget or embed (table in the toolbox).

The code wins over the old README: when they disagree, write what the code does and list the corrections in your reply. When the published release is newer than the code in the repository, or the manifest is ahead of the last tag, describe the code and mark the difference. Tags are releases. Two links for the same thing: take the newer one and ask the user. Media from the author's own pages (a store page, a registry page, their image repository) count as found.

Never invent: no link, id, number, benchmark, screenshot, video, user or feature you did not find. What only the user has (a GIF, a Discord link) is left out and asked for in your reply.

### Revising an existing README

The old README is the author's work, not a draft. Before writing, list every claim, feature, link, badge, image and credit in it. Each one ends up in exactly one of these:

- **Kept**, in the same words when they are good. A clean tagline, a header or banner the author made, a joke that fits: keep them, even if you would have written it differently.
- **Moved or reshaped**: a bullet list into a table, a link list into a quick-links row, a "Status" section into an alert, a license section into the footer. Reshaping is the default for content that is fine but badly presented.
- **Dropped**, only for a reason you can name: wrong according to the code, a dead link, a placeholder, an AI tell from section 6. Not because it is long or does not fit your layout.

Think twice before dropping anything completely: most of it can be moved, shortened or put in `<details>` instead. Your reply lists every dropped item with its reason, so the author can disagree. A revision that is shorter than the original has lost something; check what.

## 2. Size

| The project has | The README gets |
|---|---|
| One job, internal or tiny | Plain Markdown, one screen, no banner or badges. A tiny but public project may add a small header image and two or three badges. |
| A public tool, plugin or library | A hero, a row of badges, features, setup, usage, commands/config/API, footer. |
| A flagship: many features, users, releases | Also a short table of contents, a compatibility table, a signature element, milestones or stats, contributors. |

A section needs real content; one with nothing to say is left out, contributing included. When a wiki or docs site exists, the README is a hub: what it is, how to get it, one example, links.

Profile README (`user/user`): personality welcome, a name banner or signature, typing titles, pinned repo cards, a gimmick; short text. Organization, community or game server: logo banner, two short paragraphs, the address or invite alone in a code block, how to join, and a `<sup>` disclaimer when it builds on someone else's brand.

## 3. Direction

Decide five things from the project, not from habit, and never reuse the last README's combination unless it is the same brand:

1. **Palette** from the project: its logo, the material or mood it is about (lava, ice, grass, a storm, a terminal). Banner, headings, buttons, badges and diagrams share it.
2. **Type**: one display font. Pixel for games and retro, `bungee`/`rubik` blocky, `poppins`/`lilita` friendly, `righteous` playful, `mono` tooling, `audiowide` tech and racing, `bangers` comic, `pacifico` handwritten and soft, `abril` editorial, `caveat` handwriting.
3. **Hero**, one: a readme-art banner (a layout, a backdrop, a line pattern, a scene or a blurred screenshot, with the project's logo when it has one), an animated repo card, a quiet logo header (small logo, `# Name`, one bold sentence), the user's screenshot or video, or the product itself when it is visual. Mix tools freely (a repo card on top, readme-art headings below). Screenshots right under the header are the first section, not a second hero.
4. **Rhythm**: image headings for a showy project with few sections, plain `##` for a library or a long page (image headings have no anchor of their own; the toolbox shows how to add one). Mix shapes: tables, a diagram, `<details>`, not only bullet lists.
5. **One signature element** (a flagship may have two): a Mermaid diagram of how the parts talk or of states, a `timeline` of real releases, a chart of measured numbers, a before/after table, a gallery, an animated banner, a typed console session for a command line tool, a contributors wall. At most two Mermaid blocks; other dates and numbers go in tables.

A 3D model (```` ```stl ````) is rare: only a logo on a profile or organization page, or a structure that is literally what the project makes. Never as decoration.

## 4. Order

First screen: hero, one sentence that says what it is, badges, then the release button, the setup line or the first code sample. Then roughly: quick links (long pages), features (see below), visual projects show instead of tell, compatibility table, setup (the release file for users, dependency for developers in the ecosystem's usual tool, alternatives in `<details>`), usage (one real example, commands with their permissions or options, a trimmed config), the signature element where it explains most, milestones and real users, contributing in two sentences, a centered footer with release pages and license.

## 5. Details

- Say what it is once. A banner has the name plus a tag or a subtitle, rarely both, never repeating the sentence under it.
- Badges: as many as are real and useful, one style, palette colors, icons (`logo=`). Two grouped rows for a flagship.
- Buttons for the two or three places most readers go next (get it, docs, Discord), drawn apart from the banner.
- Effects follow the subject: `neon`, `glitch`, `chrome` and `retro` lettering, particles and cut edges each need a reason in the project (a music app, a racing game, a petal effect). `solid`, `flat` or `3d` on a plain background is the normal case. One loud effect per page.
- Handmade pieces (a note, an arrow, a stamp) are a wink, not a system: one or two per page, where they point at something or warn of something. Drawn keys only when the project has shortcuts or controls.
- Motion: at most two moving images on one screen, and none next to text people have to read. Offer the still version to readers who turned animations off (toolbox).
- Alerts only for what can hurt a user or what most visitors ask first.
- Name real things: compatible tools, projects using it, versions.
- Copy-paste blocks stand alone (an address, a setup line).
- `<details>` for what few readers need; headings in sentence case.
- A table of contents once the page is long (a flagship, roughly four screens or more): one centered line of links, or a short nested list.
- Personality, rarely: roughly one README in three gets one touch, most get none, and a revision never adds one just because it is allowed. Pick at most one per README: a ✔ line of facts under the title (`Packet-based ✔ Folia ✔ Versions 1.19.4 - 26.3 ✔`), a single "Leave a ⭐ if you like this library :octocat:" line near the top or the footer, a wink in a caption. They come from the project's tone, never as a fixed slot.

A project whose output is visual (an image service, a theme, a UI kit, an effects library) shows a gallery of that output instead of describing it, with the parameters in `<details>`. When the product is a 3D model, one real ```stl block is the point, not decoration.

A logo or banner the author already made beats a generated one: keep it as the hero and take the palette from it.

## Features without the AI look

The default AI feature list, six bullets of **Bold label**: a long sentence with every detail, is the most recognizable pattern there is. Pick a shape that fits the content instead:

- **Short bullets** of a few words each, no bold, no colon: `Resize players, mobs or everything in a radius`. Details go in the usage or config section, where readers look for them.
- **A table** when items share attributes (slot, what the viewer sees; event, what happens; flag, effect).
- **A paragraph** of two or three sentences for a project that does one thing.
- **Grouped bold names** only for a big library with many feature groups, each followed by a line of nouns, not a sentence.
- **Pictures**: a screenshot grid says more than a list for anything visual.

Never every bullet the same length and shape, never more than one bold-label list per page.

## Writing

- Plain words a maintainer would use. No hype ("seamless", "robust", "powerful", "blazing fast", "effortlessly", "comprehensive", "leverage"), no "..., ensuring X" tails, no lines about the document itself ("The table below shows").
- Keyboard characters in text: no em or en dashes, arrows, `…`, curly quotes or decorative symbols (`◆ ★ ➤ •`) as separators; use `|`, commas or new lines. Allowed: ✔️ and ❌ in compatibility tables, and the personality touches above.
- Code samples use the project's real names and work as shown.

## 6. Tells

- Emoji before every heading; "Why ProjectName?"; "Fast. Simple. Powerful.".
- Adjective features ("Highly customizable", "Easy to use"); bullets that grow into paragraphs; every bullet a bold label, a colon and a full sentence.
- The description repeated in intro, features and a closing summary.
- Contrast framing ("Not a wrapper, but a platform", "Most tools are X. This one...").
- Kitchen sink: every widget on a small project; a scene, particles, a loud lettering style and a cut edge in the same banner; a divider after every section; badge walls in mixed styles; a badge per technology.
- A table of contents on a page that fits on two screens; `---` between every section.
- Placeholders: "Coming soon", an invented roadmap, an empty "Screenshots".
- Bait and nagging: "Your project here 🫵", star requests in several places.
- The same look as the last README.
- A centered name in a color gradient on a blurred purple gradient. Move the name (`layout=poster`, `split`, `stamp`), change the ground (`backdrop=flat`, `paper`, `halftone`, a pattern, a scene) or use one solid color, whichever fits the project.
- A tagline with a punchline: a sentence, then a short clever second one ("A cute Protobuf manager. One set of files in, seven libraries out."), a colon followed by a list of three or more things, or three short imperatives ("Paste it, add the error, send the link"). One plain sentence that says what it is, or the author's own tagline.
- Rewriting the author's good wording into your own voice, or dropping their content without naming it in your reply.

## Before you finish

Look at every generated image, do not trust the address alone: request it with `format=png` and open it. Is the name complete and spelled right, does nothing overlap, is the text easy to read, and does it work on a white page and on a dark one? Images with a transparent background (headings, dividers, particles, outline buttons) are the ones that fail there. Look at them next to each other as well: they should belong to one page. If you cannot open images, say so in your reply.

Every URL exists, every number is live or checked, every item of an old README is kept, moved or named as dropped, every code sample uses real names, the first screen tells a stranger what this is and how to get it, and your reply lists what you left out because only the user has it.
