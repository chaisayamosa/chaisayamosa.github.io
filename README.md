# chaiSayamosa — Sayam Soni's portfolio

Static site for GitHub Pages, built with Jekyll (GitHub Pages builds it automatically on every push to `main`).
Live at **https://chaisayamosa.github.io**.

## Where things live

| What | Where |
| --- | --- |
| Contact details, socials, services list | `_config.yml` |
| Home page (hero + services) | `index.html` |
| Films grid | `films/index.html` (built from `_projects/`) |
| One page per film project | `_projects/<name>.md` → `/films/<name>/` |
| Portraits page | `portraits/index.html` — shows every image in `assets/img/portraits/` |
| Styles / menu script | `assets/css/site.css`, `assets/js/site.js` |

## Add a new film project

1. Put a cover image in `assets/img/films/<name>.jpg` (about 1200px on the long side).
2. Create `_projects/<name>.md`:

```yaml
---
title: Brand Name
order: 10            # position in the Films grid (lower = earlier)
size: large          # optional: makes the tile 2x2 in the grid
cover: /assets/img/films/<name>.jpg
client: Brand Name   # optional
year: 2026           # optional
videos:
  - title: Campaign film
    vimeo: 123456789        # Vimeo id, or…
  - title: BTS
    youtube: dQw4w9WgXcQ    # …YouTube id, or…
    ratio: wide             # vertical (default, 9:16) | wide (16:9) | "4:3"
  - title: Teaser
    file: /assets/video/<name>-teaser.mp4   # …a small mp4 in the repo
    poster: /assets/video/<name>-teaser.jpg
photos:                     # optional stills shown under the videos
  - /assets/img/films/<name>-1.jpg
---
Optional short write-up about the project (Markdown).
```

That's it: the tile and the page appear on the next push.

Keep big videos on Vimeo/YouTube — GitHub rejects files over 100 MB and Pages sites should stay under 1 GB.

## Project boxes (home page)

The small boxes scattered at the bottom left of the home hero are one box per project: each file in `_projects/` and then `_series/`. They take fixed spots listed in the include, so the layout stays the same between visits. Adding a project adds a box; hovering a box shows its title. Markup lives in `_includes/project-boxes.html`.

## Add portraits

Drop JPGs into `assets/img/portraits/` (about 1600px on the long side). They show on `/portraits/` in name order.

## Preview locally

```sh
gem install jekyll -v '~>3.10' kramdown-parser-gfm webrick
jekyll serve   # then open http://localhost:4000
```
