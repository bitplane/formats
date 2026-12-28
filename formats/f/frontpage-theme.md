---
id: frontpage-theme
name: "Microsoft FrontPage Theme Pack"
also_known_as: ["ELM", "MS-Theme"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["elm"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=1997"
date_basis: "sourced limit: the year given at the Internet Archive for a disc of FrontPage 98"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["samples", "second reader", "documentation"]
---

# Microsoft FrontPage Theme Pack

The style sheets and pictures of a theme for web pages, as Microsoft FrontPage 98 has them. All files of the theme are joined into one, without packing.

## How to recognise it

A few lines of text at the start, then the bytes `<==MS-Theme==>` before each file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [frontpage98-css](https://github.com/aryxs3m/frontpage98-css/blob/5d660ffde399274fbcbfec46d857ab247bdcd4c2/main.go) (Go, mostly AI-written) | takes the files out |
| Microsoft FrontPage | uses them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- No description by Microsoft was found. The layout is taken from [frontpage98-css](https://github.com/aryxs3m/frontpage98-css/blob/5d660ffde399274fbcbfec46d857ab247bdcd4c2/main.go).

## Samples

None recorded yet.

## Original software

- [Microsoft FrontPage 98](https://archive.org/details/microsoft-frontpage-98) (1997) for Windows
- [FrontPage 98 Beta 1](https://archive.org/details/front-page-98-beta-1-german) (1997), in German

Neither was opened for this page.

## Related formats

None known.

## Technical specification

The start is text, one item on each line:

1. The version.
2. The number of files.
3. For each file its name, a comma and its size in bytes.

Then the files follow in the same order. Before each stand the 14 bytes `<==MS-Theme==>`. There is no packing and no checksum.

The files are CSS style sheets and GIF pictures; the program also allows for JPEG and PNG. A style sheet stands between `<style>` and `</style>`, which the program takes off. The style sheets have a block `.mstheme` with the names of the pictures for lines, buttons and headings. A separate `.inf` file beside the theme gives the name to show.

## Open questions and notes

- This rests on one program, whose author says that most of it was written by an AI.

## Sources

- The date: [Microsoft FrontPage 98](https://archive.org/details/microsoft-frontpage-98)
- [frontpage98-css, main.go](https://github.com/aryxs3m/frontpage98-css/blob/5d660ffde399274fbcbfec46d857ab247bdcd4c2/main.go)
- [frontpage98-css, README](https://github.com/aryxs3m/frontpage98-css/blob/5d660ffde399274fbcbfec46d857ab247bdcd4c2/README.md)
