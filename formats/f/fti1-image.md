---
id: fti1-image
name: "FTI1 image"
also_known_as: ["Flat Transparency Image", "FTI Studio image"]
kinds: ["raster"]
extensions: ["fti"]
mime_types: []
platforms: []
developers: []
first_released: "<=2026"
date_basis: "sourced limit: the web page FTItoPNG, whose repository was made on 6 November 2026"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "platform", "samples", "original software", "second reader", "documentation"]
---

# FTI1 image

A picture format with full transparency, whose pixels are packed with deflate. It is known only from a web page that converts it to PNG. That page calls it "Flat Transparency Image" and names a program FTI Studio.

## How to recognise it

The file starts with `FTI1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FTItoPNG](https://ftitopng.github.io/) | converts to PNG in a web browser |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FTItoPNG](https://ftitopng.github.io/): the script in the page is the only description found

## Samples

None recorded yet.

## Original software

Not found. The page FTItoPNG speaks of a program FTI Studio and of "Flat Transparency Image" files; neither archive.org nor GitHub had such a program on 28 December 2026.

## Related formats

- [SGI file type icon](../s/sgi-fti-icon.md): another format with the same ending

## Technical specification

All from the script of FTItoPNG. Numbers have the low byte first.

| Offset | Bytes | Content |
|---|---|---|
| 0 | 4 | `FTI1` |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | length of the packed data |
| 16 | | packed data |

The data is a raw deflate stream, without the header of zlib. Unpacked, each pixel has four bytes: blue, green, red, alpha. The top row is first and rows are not filled up. The script refuses pictures wider or higher than 16,384 pixels.

## Open questions and notes

- The web page warns that some sites describe `.fti` as a sound format. It says that this is made up.

## Sources

- Date: no source
- [FTItoPNG](https://ftitopng.github.io/)
