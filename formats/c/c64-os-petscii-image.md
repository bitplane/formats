---
id: c64-os-petscii-image
name: "C64 OS PETSCII picture (.pet)"
also_known_as: ["C64 OS screenshot"]
kinds: ["text or character art", "raster"]
extensions: ["pet"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["C64 OS"]
first_released: "<=2023"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# C64 OS PETSCII picture (.pet)

Pictures made of characters for C64 OS, a modern operating system for the Commodore 64. The system also saves its screenshots this way, with their own character set.

## How to recognise it

The file starts with `D0 C5 D4`, which is `PET` in the character code of the Commodore 64, and then a digit `0`, `1` or `2`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 0 | the built-in character set with capitals and graphics | [C64 OS weblog](https://www.c64os.com/post/imageformats) |
| 1 | the built-in character set with small letters and capitals | as above |
| 2 | brings its own character set; used for screenshots | as above |

Version 0 came later than version 1.

## What opens it

| Program | What it does |
|---|---|
| C64 OS | its Image Viewer shows the picture; a loader for it came with version 1.04 |
| RECOIL | shows version 2, told by its length of 4,105 bytes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 OS weblog: image formats](https://www.c64os.com/post/imageformats): the maker's description
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodePet`: a reader for version 2

## Samples

- [C64 OS weblog](https://www.c64os.com/post/imageformats): five pictures by the maker, in all three versions

## Original software

- [C64 OS](https://www.c64os.com/c64os/), the present version, sold by the maker, with a manual

It was not opened for this page.

## Related formats

- [Petmate workspace and PET picture](../p/petmate.md) and [C64 PETSCII Editor screen](../c/c64-petscii-editor.md): other files with the ending `.pet`
- [PETSCII BOT](../p/petscii-bot.md): small figures for the same viewer
- [C64 Commodore Grafix](../c/c64-commodore-grafix.md): the picture container of the same system
- [PETSCII screen dump](../p/petscii-screen-dump.md): a copy of the text screen without a header

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `D0 C5 D4` |
| 3 | 1 | version, a digit |
| 4 | 17 | title or source |
| 21 | 17 | author |
| 38 | 17 | release or copyright |
| 55 | 1,000 | screen codes, 40 × 25 characters |
| 1,055 | 1,000 | colours of the characters |
| 2,055 | 1 | border colour |
| 2,056 | 1 | background colour |
| 2,057 | 2,048 | only in version 2: the character set, 8 bytes for each of 256 characters |

The three texts are in the character code of the Commodore 64 and end with a byte 0; the rest is filled with zeros. It is a file of the disk type SEQ, so there is no load address.

## Open questions and notes

- Version 1 was used for screenshots in early test versions of C64 OS. The maker found later that it doesn't fit them, because the system has its own character set.

## Sources

- Date: [C64 OS weblog](https://www.c64os.com/post/imageformats) (August 2023; version 1.04, which reads it, came out in June 2023)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
