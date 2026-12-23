---
id: imagemagick-txt-pixel-enumeration
name: "ImageMagick TXT pixel enumeration"
also_known_as: []
kinds: ["text or character art"]
extensions: ["txt"]
mime_types: []
platforms: []
developers: ["ImageMagick"]
first_released: "~1995"
date_basis: "estimate, with a sourced limit of >=1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# ImageMagick TXT pixel enumeration

A text file by ImageMagick that lists every pixel of a picture with its place and its colour. It is made for reading by people and by scripts.

## How to recognise it

Files begin with `# ImageMagick pixel enumeration:`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ImageMagick: formats](https://imagemagick.org/script/formats.php)

## Samples

None recorded yet.

## Original software

- [ImageMagick](https://imagemagick.org/), open source; writes the format

## Related formats

None recorded yet.

## Technical specification

From ImageMagick's source: the first line has the width, the height, the largest value and the kind of colours. Each other line is one pixel: its place, its values and its colour in hexadecimal.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/ImageMagick>
- [ImageMagick: `coders/txt.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/txt.c)
