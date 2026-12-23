---
id: braille-raster
name: "Braille raster (BRF, UBRL, ISOBRL)"
also_known_as: []
kinds: ["text or character art"]
extensions: ["brf", "ubrl", "isobrl"]
mime_types: []
platforms: []
developers: []
first_released: "~2016"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# Braille raster (BRF, UBRL, ISOBRL)

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| ImageMagick | writes |
| ImageMagick | writes only: only writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://imagemagick.org/script/formats.php>

## Samples

- ImageMagick can make them

## Original software

- ImageMagick; any, open source; full program
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- text in which each character stands for a block of six or eight dots. Easy, but these are normally documents, and any text editor shows them
- counted as read by ImageMagick, which only writes it

## Sources

- Date: no source
- [im: `coders/braille.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/braille.c)
- [im: `coders/braille.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/braille.c) ::
