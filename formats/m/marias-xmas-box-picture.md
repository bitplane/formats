---
id: marias-xmas-box-picture
name: "Maria's Xmas Box picture"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation", "developer"]
---

# Maria's Xmas Box picture

The pictures of the Amiga disk "Maria's Xmas Box". They are HAM pictures without a header, with the palette at the end.

## How to recognise it

There is no signature. The length of the file minus 32 is a multiple of 240: 48,032 bytes for 200 rows and 61,472 bytes for 256 rows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [mariaconv 1.1.1](https://aminet.net/gfx/conv/mariaconv.readme) | changes them into other pictures; GPL 3, with source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [mariaconv 1.1.1](https://aminet.net/gfx/conv/mariaconv.readme) by Kim Fastrup Larsen, with source code

## Samples

None recorded yet.

## Original software

Not found. archive.org and Aminet were searched on 28 December 2026. The readme of [mariaconv](https://aminet.net/gfx/conv/mariaconv.readme) says that the disk of the game has pictures named `maria1` to `maria9`, `mariaoption` and `Mariatitle`.

## Related formats

None known.

## Technical specification

From the source of mariaconv. No second reader was found. High byte first.

1. Six bit planes, the whole first plane first, not packed. A picture is 320 pixels wide, so a row of a plane has 40 bytes.
2. 16 colours of 2 bytes: four unused bits, then 4 bits each for red, green and blue.

The height is (length of the file − 32) ÷ 240. It is 200 in the files `maria1` to `maria9` and 256 in `mariaoption` and `Mariatitle`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [mariaconv 1.1.1](https://aminet.net/gfx/conv/mariaconv.readme)
