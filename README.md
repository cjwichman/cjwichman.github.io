# caseyjwichman.com

Static site served by GitHub Pages from `cjwichman/cjwichman.github.io`. GitHub runs Jekyll on each push, which fills `index.html` from the data files. No local build step.

## Adding or editing content

Content lives in `_data/`. Each file has a comment block at the top listing its fields.

| File | Section |
|---|---|
| `publications.yml` | research > publications |
| `working_papers.yml` | research > working papers |
| `in_progress.yml` | research > research in progress |
| `other_writing.yml` | research > other writing & publications |
| `teaching.yml` | teaching |
| `press.yml` | news & press |

A new paper is one entry at the top of `publications.yml`:

```yaml
- icon: water
  title: Paper title in sentence case
  url: https://doi.org/...
  authors: Wichman, C.J.
  journal: Journal Name
  year: 2027
  abstract: >-
    Abstract text. Long text goes on indented lines under >- and can wrap freely.
  links:
  - label: journal link
    url: https://doi.org/...
```

- Text is inserted as HTML. Write `&` as `&amp;`.
- A title or other one-line value that contains a colon followed by a space needs single quotes around it.
- `hidden: true` keeps an entry in the file and off the page.
- In `press.yml`, the first four stories in a topic are always visible. The rest sit behind the "+ N more" toggle.

The about text, appointments, education, and the note to prospective students are plain HTML in `index.html`.

## Files

- `index.html`: page template (HTML with Liquid tags for the three data-driven sections)
- `style.css`: all styles. Colors, fonts, and timings are variables at the top. The dark palette is the `[data-theme="dark"]` block.
- `script.js`: dark mode switch, scroll reveal, abstract and press toggles, header ticker
- `fonts/`: IBM Plex Sans and Mono (SIL Open Font License)
- `icons/`: topic icons, used as CSS masks so they take the accent color. A new icon needs an `.icon-name` rule in `style.css`.
- `social.png`: link preview card (1200×630). `favicon.png`, `apple-touch-icon.png`: tab and home screen icons.
- `404.html`: not-found page

## If the page breaks after a push

A YAML or template error stops the Pages build, and the previous version of the site stays live. The error is under the repository's Actions tab ("pages build and deployment"). The usual cause is an unquoted colon or bad indentation in a data file.
