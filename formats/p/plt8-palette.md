---
id: plt8-palette
name: "PLT8 palette"
also_known_as: ["HAM-E palette"]
kinds: ["document, catalogue or container"]
extensions: ["pa8"]
mime_types: []
platforms: ["Amiga"]
developers: ["Black Belt Systems"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples"]
---

# PLT8 palette

A list of 256 colours, saved by REG-Paint, the 256-colour paint program for the HAM-E display device. It holds no picture.

## How to recognise it

Begins `FORM`, 4 bytes of length, then `PLT8`. The file is always 780 bytes long. REG-Paint uses the extension `.pa8`.

## Versions and variants

One layout is known.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| REG-Paint V2.R23 (closed, Amiga) | load and save |
| Imagemaster 1.60 (closed, Amiga) | its code has the name `PLT8`; not tried |

## Documentation

- The manual of REG-Paint, 25 February 1991, on the disk below: gives the layout, under "File Formats"

## Samples

None from a real user was found.

## Original software

- REG-Paint V2.R23, on disk 2 of the HAM-E support software. A copy is on the [ANews 1 CD](https://discmaster.textfiles.com/browse/4907/AnewsCD01.iso/SiteWeb/Install/install/video_card), as `hame_d2.dms`. In that copy one bit is damaged, so it has to be mended before it unpacks

## Related formats

- [UPB8](../u/upb8.md): the brushes of the same program, which hold their own colours
- [HAM-E](../h/ham-e.md): the pictures the device shows

## Technical specification

From the manual, and checked in REG-Paint V2.R23 in an Amiga emulator: it loaded a palette made from this layout, and saved it again byte for byte the same.

Numbers are big-endian.

| Byte | Size | Meaning |
|---|---|---|
| 0 | 4 | `FORM` |
| 4 | 4 | length: always 780 |
| 8 | 4 | `PLT8` |
| 12 | 768 | 256 colours, each red, green and blue, from 0 to 255 |

It looks like an IFF file but has no chunks inside.

**The length must be 780**, the size of the whole file. IFF counts from byte 8, which would be 772. REG-Paint refuses a file with 772 as "incorrect length", and keeps the colours it had. So a palette saved by a general IFF tool won't load.

## Open questions and notes

- No file from a real user was found.
- Only V2.R23 of REG-Paint was tried.

## Sources

- Layout: `paint.doc`, the manual of REG-Paint, updated for version 2.23 on 25 February 1991, read 2026-12-23
- Date: the list of changes in the same manual: palettes were added in version 2.12, 29 December 1990
- The length check: `paint` (398,024 bytes, V2.R23, 8 March 1991), read and run 2026-12-23
