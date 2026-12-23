---
id: zoop-imx
name: "Zoop IMX"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["imx"]
mime_types: []
platforms: []
developers: ["Hookstone"]
first_released: "1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zoopGameGraphics"]
opened_by: "closed program only"
status: researched
needs: ["reverse engineering"]
---

# Zoop IMX

Pictures from Zoop, a puzzle game of 1995 by Hookstone. They are [PCX](../p/pcx.md) files with every byte changed.

## How to recognise it

The first byte is `A0`, which is the PCX start byte `0A` after the change below.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| XnView | lists PCX, which it can read once the bytes are changed back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. The change is taken from dexvert.

## Samples

- [dexvert samples: zoopGameGraphics](https://sembiance.com/fileFormatSamples/image/zoopGameGraphics/)

## Original software

The game Zoop; no link was looked for.

## Related formats

- [PCX](../p/pcx.md)

## Technical specification

To get a PCX file, change every byte with an exclusive or (XOR) of `AA` (hex). From [dexvert: `src/format/image/zoopGameGraphics.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/zoopGameGraphics.js).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Zoop>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 507
