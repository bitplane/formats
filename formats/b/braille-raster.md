---
id: braille-raster
name: "Braille raster (BRF, UBRL, ISOBRL)"
also_known_as: ["BRF", "UBRL", "ISOBRL"]
kinds: ["raster"]
extensions: ["brf", "ubrl", "isobrl", "ubrl6", "isobrl6"]
mime_types: []
platforms: []
developers: ["ImageMagick"]
first_released: "~2016"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date"]
---

# Braille raster (BRF, UBRL, ISOBRL)

A black and white picture written in braille characters, each of which stands for a small block of dots. ImageMagick makes such files but can't read them back.

## How to recognise it

The kinds made of text start with `Width:` on the first line, or with `Title:`, `X:` or `Y:`. The last kind has no signature.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `brf` | not found | Letters as used by braille printers; 6 dots per character | [ImageMagick](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/braille.c) |
| `ubrl` and `ubrl6` | not found | Unicode braille characters with 8 or 6 dots | as above |
| `isobrl` and `isobrl6` | not found | One byte per character, after ISO/TR 11548-1, with 8 or 6 dots | as above |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| ImageMagick | writes only: only writes it |

## Documentation

- [ImageMagick: `braille.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/braille.c)

## Samples

- ImageMagick can make them

## Original software

- ImageMagick; any, open source; full program

## Related formats

- [ANSI Art](../a/ansi-art.md): another way to show pictures as text

## Technical specification

From ImageMagick's source. The picture is first turned into black and white. Each character covers 2 dots across and 3 or 4 down. The text kinds start with lines for title, position, width and height, then an empty line. The ISO kind has only the characters, without line ends or a size.

## Open questions and notes

- Text documents for blind readers often use `.brf` too. They are not pictures.

## Sources

- Date: no source
- [im: `coders/braille.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/braille.c)
- [im: `coders/braille.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/braille.c) ::
