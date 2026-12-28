# README toolbox

Snippets for [SKILL.md](../SKILL.md). Replace every placeholder with real values; leave a piece out rather than ship a guess.

## readme-art (banners, headings, buttons, critters, maps, trains, a window, frames, signs, seals, items, keys, notes, arrows, dividers, console, 3D)

Service at `https://art.maximjsx.com`. Every parameter you need is below.

```html
<div align="center">
  <img width="720" src="https://art.maximjsx.com/api/banner?title=HologramLib&tag=%3C%20LIB%20%3E&font=pixel&theme=hologram" alt="HologramLib">
</div>

<h2><img height="44" src="https://art.maximjsx.com/api/heading?text=Features&theme=sunset&style=glow&font=poppins" alt="Features"></h2>
```

- Banner: `title`, then `subtitle` (one line) or `tag` (short pill: `API`, `< LIB >`), rarely both, `width`/`height` (1000x300), `size` (text scale, 0.5-2), `align=left|center|right`, `animate=true` (moving background, SVG only), `seed` (other layout).
- Layout: `layout=classic` (centered or `align`), `poster` (the name as wide as the banner, cut by the bottom edge, subtitle and tag small in the corners; strong for short names), `split` (text on a plain panel, the scene, pattern or `logo` on the right), `stamp` (a crooked rubber stamp in one ink on paper; checks, licenses, approvals). `size` and `align` only work with `classic`.
- `backdrop=blobs` (the blurred gradient, the default and the most generic one), `flat` (one color), `paper` (light, dark text; notes, writing, calm tools), `halftone` (printed dots growing to the lower right, with `align=left`; comics, print, games). Goes with `pattern`, not with `scene` or `bg`.
- Background, one of: the backdrop alone, `scene=mountains|forest|ocean|night|city|dunes|aurora|synthwave|space|clouds|volcano|blocks` (illustrations in the theme colors; `blocks` is a voxel landscape, `space` has its planet on the right and goes with `align=left`), `pattern=dots|grid|hex|waves|topo|circuit` (lines over the backdrop, calmer than a scene and right for tools and libraries) or `bg` (a screenshot).
- `logo=<url>` (public PNG or JPG) puts the project's own logo to the left of the name, or on the right half with `layout=split`, `particles=petals` floats any particle kind over the background.
- Edge: `edge=round` (default), `soft` (fades out), `wave` or `slant` (cut bottom), `pixel` (stepped corners, for games); `radius` 0-400, `blur` for `bg` (0 = sharp, for illustrations). Without `title` a scene, pattern or `bg` banner is a pure decoration strip, e.g. under a centered title.
- Particles: `/api/particles?kind=petals` (also leaves, snow, rain, confetti, bubbles, hearts, embers, fireflies, stars, fireworks; `colors=` or `theme=`; `seed=` to vary) is a transparent animated SVG. Float two around a centered title: `<img align="left" width="30%" height="130" src="...&seed=1"><img align="right" width="30%" height="130" src="...&seed=2">` before `<div align="center"><h1>Name</h1>...</div>`.
- Buttons: `/api/button?text=Get&theme=...` (`color=` one hex from the project palette, `look=solid|dark|outline|soft|raised`, `icon=docs|play|chat|star|heart|code|arrow|box|github|globe|terminal|rocket|bolt|users|coffee|shield`) for release and link buttons, styled apart from the banner. Never a banner as a button. `effect=ring` (light running around the border) or `effect=pulse` (breathing glow) only on purpose: one button per page at most, the main action (setup or release) when it sits far from where it is explained, never on every README and never on secondary links.
- `soft` is a tinted pill for secondary links and needs a mid-tone `color` to read on white; `raised` is a key with an edge, for games and playful projects. One look for the main button, one for the others.
- Keys: `/api/keys?keys=ctrl+shift+p` for shortcuts and game controls. `+` joins, a comma separates, up to 12 keys; `look=light|dark|color` (with `color=`), `shape=row|arrows` (four keys as a cursor block: `keys=w,a,s,d` or `up,left,down,right`), `height`, `animate=true` presses them in turn. In running text and long tables use `<kbd>` instead. Only keys the project really binds.
- Note: `/api/note?text=Back%20up%20first!` is handwriting on paper, `kind=sticky|tape|tag`, `color`, `size`, `tilt`; `|` starts a new line, up to 160 characters. One short remark; a real risk still gets an alert, because an image cannot be searched or copied.
- Arrow: `/api/arrow?text=try%20this%20one`, `kind=curve|loop|zigzag|straight`, `direction=right|left|up|down`, `color`, `size`, `animate=true`. Next to the button or screenshot it points at, one per page.
- Critter: `/api/critter?name=NAME&say=Hi!` grows a pixel mascot from the project name (same name, same creature); `say` is a speech bubble (up to 4 lines with `|`), `color`, `size`, `seed` for another one, `animate=true` blinks and hops. Friendly tools, games, bots, profiles. Look at it first.
- Map: `/api/map?stops=Clone|Build|Run&title=TITLE` is a treasure map with 2 to 6 short stops, the last one is the X; `width`, `tilt`, `animate=true` walks the trail. Setup steps or a roadmap, with the real steps in the text below.
- Train: `/api/train?text=fast|typed|tested` pulls one word per wagon, up to 6; `colors` (engine first), `height`, `animate=true`. Only words the README backs up.
- Window: `/api/window?text=LINE` shows a cat at a window, `time=auto|day|night`: `auto` is day for readers with a light system theme and night for a dark one; `color` (curtains), `width`, `animate=true`. Calm or personal projects, the bottom of a page.
- Frame: `/api/frame?image=<url>&kind=browser` puts a real screenshot (public PNG or JPG under 3 MB, URL-encoded) into a `browser` window (`title` is the address, `color=f1f2f5` for a light one), a `phone` (portrait screenshots), a `polaroid` (`title` in handwriting) or a `crt` TV (scanlines, `animate=true` flickers; games and retro). `width`, `tilt`. The best use of a UI screenshot; never around an invented picture.
- Sign: `/api/sign?text=Now%20boarding|Gate%207`, `kind=flap` (departure board), `led` (dot matrix, scrolls), `cinema` (light box with bulbs), `post` (wooden signpost, one plank per line, for a menu of sections), up to 6 lines, `color`, `size`, `animate=true`. A status on a sign has to be true and stay true.
- Seal: `/api/seal?text=open%20source&center=MIT` is a round sticker with text around the rim, `kind=burst|scallop|coin|ring`, `center` (2 to 5 characters) or `icon` (as on buttons), `color`, `size`, `tilt`, `animate=true` turns the text. License, version or a promise the project keeps; no awards it never got.
- Item: `/api/item?kind=cassette&title=NAME&subtitle=LINE` prints the name on a `cassette`, `vinyl`, `floppy`, `cartridge` or `ticket`; `color`, `width`, `tilt`, `animate=true` (cassette, vinyl). Replaces the banner of a playful project when the object fits its subject: audio, a game, a save tool, an event.
- Critter, map, train, window, frame, sign, seal and item are strong pictures: one or two of them per page, a serious tool gets the browser frame at most.
- Divider: `/api/divider?kind=line|squiggle|zigzag|dots|pixel|pulse|waves` (`theme` or `colors`, `height`, `animate=true`, `flip=true`), used as `<img width="100%" src="..." alt="">`. It shows on light and dark pages. One kind per README, two or three at most, where the page changes subject; `waves` only as the last image of the page.
- Console: `/api/terminal?title=NAME&lines=LINES` types a session and loops. Lines are separated by `|`. A line that starts with a dollar sign and a space is typed as input, `# ` is a comment, `+ ` a green line, `- ` a red one, the rest is output; a dollar sign alone at the end leaves the cursor waiting. Up to 16 lines of 90 characters, URL-encoded (`%23` for #, `%2B` for +, `%26` for &). Also `theme` (mono), `color` (prompt), `width` (720), `animate=false`. Use what the program really prints, from its docs, its tests or the user, shortened, never invented; nothing private such as secrets, user names or local paths. The typed lines also go in a code block, because an image cannot be copied.
- Long names (15+ characters) shrink to fit; use a narrower font (`poppins`, `lilita`, `righteous`, `bangers`) or `width=1200` instead of a wide pixel font.
- Heading: `text`, `size` (56), `width` + `align` for a fixed canvas. Same theme, font, style and size for every heading. Pale theme colors are darkened so they read on white and dark pages (`mode=auto`); `mode=dark` keeps the original colors, `mode=light` goes darker, for a `<picture>` with one source each. `colors=` is used exactly as given: no near-white there, except with `3d`, `chrome`, `retro` or `sticker`, which have a rim.
- Heading anchor: GitHub makes none for a heading that is only an image. When a link or a table of contents points to it, put `<a id="features"></a>` on its own line in front and link to `#features`.
- Text can be Latin, Cyrillic or Greek, with arrows and check marks. Emoji and Chinese are refused; use the author's own banner or a plain heading there.
- Animated banner or console with a still version for readers who turned animations off: `<picture><source media="(prefers-reduced-motion: reduce)" srcset="STILL"><img width="720" src="ANIMATED" alt="NAME"></picture>`, the same address with `animate=false` for STILL.
- Both: `theme` hologram, sunset, ocean, forest, grass, candy, ember, galaxy, mint, neon, peach, ice, mono, sakura, lava, gold, nord, dracula, coffee, toxic, royal. Or `colors=ff5f6d,ffc371` (text gradient) and `background=1a0b2e,7b2ff7,f107a3` (banner base, then blobs). `font` pixel, silkscreen, bungee, poppins, lilita, righteous, mono, rubik, bangers (comic), pacifico (script), audiowide (tech), abril (serif), caveat (handwriting). `style` solid (one color, no gradient), 3d, glow, flat, outline, neon (lit tube), chrome, retro (striped shadow), glitch, sticker (white rim). `format=png` for Modrinth, Hangar and SpigotMC.
- `bg=<url>` (a still PNG or JPG under 4 MB, not a big GIF) blurs a real screenshot behind the banner title, the strongest look for a visual plugin. Needs a public URL such as `https://raw.githubusercontent.com/OWNER/REPO/BRANCH/assets/shot.png`; if the screenshot is not pushed yet, use colors and tell the user the `bg` URL for later.
- 3D model, rare (see SKILL.md): `https://art.maximjsx.com/api/stl?text=NAME&depth=2&format=markdown` returns an ```` ```stl ```` block GitHub shows as a rotatable model; paste that block into the README. `layers=` builds a structure instead: layers from the ground up separated by `|`, rows by `/`, `#` is a block (an arena, a generated shape).

Save the images into `assets/` so the README does not depend on the service; hotlinking also works. A wrong parameter answers with status 400 and a red image that says why: check the status before saving, or the error ends up in the repository.

## Repository cards

```html
<a href="https://github.com/maximjsx/PassengerAPI"><img src="https://stats.maximjsx.com/api/pin-wide/?username=maximjsx&repo=PassengerAPI&theme=snow&dark_bg=3&height=150" alt="PassengerAPI"></a>
```

`/api/pin-wide/` full width, `/api/pin/` small (`show_icons=true`), `/api?username=` profile stats. `theme` forest, forest_winter, forest_autumn, beach, city, rain, red_rain, snow, space, aurora; `dark_bg` 0-10; optional `title`, `description`, `footer`, `hide_border=true`. Can replace the banner on a small project, or list related projects at the bottom.

## Where facts and badges come from

Look in the project before asking, and use every link the user gives:

| Found | Gives you |
|---|---|
| GitHub repo | release, release date, stars, last commit, license, usage badges; repo card; contributors wall; star history |
| A CI workflow on GitHub | build badge: the address of the workflow page plus `/badge.svg` |
| `new Metrics(this, ID)` or a bStats URL `bstats.org/plugin/bukkit/NAME/ID` | servers and players badges, the live bStats graph |
| Modrinth URL or a Modrinth publishing task in the build file | slug: usage, version, game versions, followers badges, footer link |
| SpigotMC URL `.../name.ID/` | id: rating badge |
| Hangar URL or a Hangar publishing task | usage badge, footer link |
| A library or package published to a registry | version, usage, size and supported language version badges, a link to the registry page, the dependency snippet or setup line that page shows |
| A published container image | pulls and image size badges, a link to its page |
| Codecov or Coveralls in CI | coverage badge |
| Generated API docs on a public host | a docs badge that links to them |
| YouTube video | a thumbnail that links to the video: `<a href="https://youtu.be/VIDEO_ID"><img width="600" src="https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg" alt="Showcase"></a>`, plus a views badge |
| YouTube channel | subscribers badge `img.shields.io/youtube/channel/subscribers/CHANNEL_ID` |
| Discord invite | static badge, or the invidget widget; with the numeric server id an online-count badge |
| Ko-fi, Patreon, GitHub Sponsors | one support badge, in the footer or the badge row |
| Website, docs, wiki | a link in the quick links row |

## Badges and icons

A full row is welcome when every badge is real: version, platforms, usage, users or servers, build, coverage, docs, Discord, license. A flagship can have two centered rows, grouped (numbers on one, links on the other). Same style and palette colors on all of them, each linked to what it shows.

- shields.io paths: `/github/v/release/OWNER/REPO`, `/github/release-date/...`, `/github/stars/...`, `/github/last-commit/...`, `/github/commit-activity/m/...`, `/github/license/...`, `/github/sponsors/USER`, `/modrinth/dt/ID`, `/modrinth/v/ID`, `/modrinth/game-versions/ID`, `/modrinth/followers/ID`, `/hangar/dt/SLUG`, `/spiget/rating/ID`, `/curseforge/dt/ID`, `/bstats/servers/ID`, `/bstats/players/ID`, `/codecov/c/github/OWNER/REPO`, `/youtube/views/VIDEO_ID`, `/discord/SERVER_ID`. shields.io also has version, usage and size badges for every common package registry and for container images; take the path from its site, never guess it.
- Static badges for anything else: `img.shields.io/badge/LABEL-MESSAGE-HEX` (`--` for a dash, `_` for a space).
- Icons on badges: `&logo=SLUG&logoColor=white` with any Simple Icons slug (discord, modrinth, youtube, kofi, github).
- `style=flat` is quiet, `style=for-the-badge` is loud; pick one per page.
- A tech icon row (`skillicons.dev/icons?i=java,kotlin`) fits a profile README or a "Built with" line for contributors, not the badge row.

## Live numbers and people

- bStats graph `bstats.org/signatures/bukkit/PLUGIN_NAME.svg`
- Contributors wall `contrib.rocks/image?repo=OWNER/REPO` (more than two contributors)
- Star history `api.star-history.com/svg?repos=OWNER/REPO&type=Date` (a few hundred stars or more)
- Discord widget `invidget.switchblade.xyz/INVITE_CODE`
- Profile only: avatar `github.com/USER.png?size=80`, streak `streak-stats.demolab.com?user=USER`, fancy-readme-stats profile card

## Mermaid

Real class, event and state names. At most two blocks per page.

```mermaid
sequenceDiagram
    autonumber
    Plugin->>HologramLib: spawn(hologram)
    HologramLib->>Client: spawn + metadata packets
    Client-->>HologramLib: interact packet
    HologramLib-->>Plugin: HologramInteractEvent
```

Also: `stateDiagram-v2` for game states, `timeline` for releases from the release tags or an in-game sequence, `xychart-beta` (`x-axis [...]`, `y-axis "unit" 0 --> max`, `bar [...]`) for measured numbers only, `flowchart LR` with `subgraph` for architecture.

## Patterns

- **Quiet header** for a serious tool: small logo (`width="84"`), `# Name`, one bold sentence, two lines of detail, badges, a row of `|`-separated links, all in a centered `<div>` with blank lines around the Markdown.
- **Framed title**: particles left and right of a centered `<h1>` and one line, then a text-free scene banner with `edge=soft` under it. Fits a guide, a profile or a calm project page.
- **Profile README**: a signature-style SVG of the name, a 3D logo, typing titles (`readme-typing-svg.demolab.com?font=Jersey+10&size=64&color=HEX&repeat=false&width=600&height=70&lines=Projects`), pinned repo cards. Gimmicks fit only here, e.g. a prefilled-issue link plus an Action that adds visitors to a table.
- **Fork credit** as the very first line: `<div align="center"><sup>Based on <a href="...">OWNER/REPO</a></sup></div>`.
- **Release button** under the links: a readme-art button (`/api/button`) linking to the latest release asset when the file name has no version, otherwise to `releases/latest`.
- **Wiki as table of contents**: a numbered list of wiki pages instead of README sections.
- **Integration in steps**: `**Step 1: Add the dependency**` and so on, one real snippet each, ending with the step that shows it working.
- **Screenshot grid**: a two-column table, captions in the header row, the rest in `<details>`.
- **Social proof**: a "Used by" table and projects built on it, only real ones, with links.
- **Auto-updated sections** between `<!--START_SECTION:x-->` and `<!--END_SECTION:x-->` via a GitHub Action; suggest it, add it only if the user wants the workflow.
- **Video**: a `github.com/user-attachments/assets/...` URL on its own line becomes a player. Only one the user gave you.
- **Alerts**: a blockquote starting with `> [!TYPE]` on its own line, the text on the next `> ` lines. `NOTE` worth knowing even when skimming, `TIP` optional help, `IMPORTANT` needed to succeed (a required dependency), `WARNING` a real risk (back up before updating), `CAUTION` a harmful consequence of an action.
- **GitHub extras** when they fit: `<details>`, `<picture>` with dark and light sources, `<kbd>`, footnotes, math blocks for a formula the project uses, ```` ```geojson ```` maps.
- **Footer**: centered `<sub>` with the release pages separated by `|`, then the license and the author.
