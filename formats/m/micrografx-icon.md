---
id: micrografx-icon
name: "Micrografx Icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["icn"]
mime_types: []
platforms: ["Windows"]
developers: ["Micrografx"]
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Micrografx Icon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["micrografxIcon"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Micrografx Icon

Small pictures of 80×60 pixels that some Micrografx programs, such as Simply 3D, show in their menus.

## How to recognise it

Begins with `ZZZZ`, then `64 01 00 00` in the files wuimg accepts. The extension is `.icn`.

Names other tools give it: `Micrografx Icon`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. wuimg's source is the only description.

## Samples

- <http://cd.textfiles.com/cdreview/cdreview67/SIMPLY3D/> → *.ICN
- [dexvert samples: micrografxIcon](https://sembiance.com/fileFormatSamples/image/micrografxIcon/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From wuimg's source; parts marked "?" are its author's guesses. Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `ZZZZ` |
| 4 | 4 | version? (`0x164`) |
| 8 | 1 | 0 = colour, four bytes per pixel; 1 = one byte per pixel, grey? |
| 36 | 4 | number of pictures |
| 40 | | the pictures |

Each picture has a byte that says whether it holds one or two images, a type and a name of up to 20 letters each, and then the pixels, not packed, with the bottom row first.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Micrografx_Icon), CC0
- [wuimg: `src/lib/mgx.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/mgx.c)
