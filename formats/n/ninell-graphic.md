---
id: ninell-graphic
name: "Ninell graphic"
also_known_as: ["NGF"]
kinds: ["raster"]
extensions: ["ngf"]
mime_types: []
platforms: []
developers: ["Ninell"]
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ninellGraphic"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Ninell graphic

A plain picture with 256 colours, from a company or group called Ninell. It was found on the disks that came with games magazines in Central Europe, such as Secret Service and Score. The same makers used the format NAF for animations.

## How to recognise it

Begins with `4E 47 46 01 00` (the text `NGF`, then 1 and 0). Most files are packed with gzip, and then the text appears only after unpacking. The extension is `.ngf`.

Names other tools give it: `Ninell Graphic`.

## Versions and variants

The bytes after `NGF` may be a version number. They are always 1 and 0.

## What opens it

| Program | What it does |
|---|---|
| [na_game_tool](https://nihav.org/game_tool.html) (Rust) | reads the animations and the single pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NAF](https://wiki.multimedia.cx/index.php/NAF), MultimediaWiki: the layout

## Samples

- [dexvert samples: ninellGraphic](https://sembiance.com/fileFormatSamples/image/ninellGraphic/)
- Many on the CDs of the Polish magazine Secret Service: `Cd/0c/5TH00.NGF` and others on [number 59](https://archive.org/details/secretservice_cdrom_59a) (1998), `Cd/0c/AGE00.NGF` and others on [number 63](https://archive.org/details/secretservice_cdrom_63)

## Original software

None recorded yet.

## Related formats

- [Ninell NAF](../n/ninell-naf-animation.md): the same for animations

## Technical specification

From MultimediaWiki:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 3 | `NGF` for a picture, `NAF` for an animation |
| 3 | 2 | 1 and 0 |
| 5 | 2 | width |
| 7 | 2 | height |
| 9 | 768 | palette of 256 colours; in pictures each value goes from 0 to 255 |
| 777 | width × height | the pixels, not packed |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://wiki.multimedia.cx/index.php/NAF>
- [na_game_tool](https://nihav.org/game_tool.html), file `FORMATS.md` in version 0.6.0
- [TrID's definitions](https://mark0.net/soft-trid-deflist.html)
