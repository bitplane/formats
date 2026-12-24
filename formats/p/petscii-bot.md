---
id: petscii-bot
name: "PETSCII BOT"
also_known_as: ["PETSCII robot"]
kinds: ["text or character art", "game graphics, sprite or bitmap font"]
extensions: ["pbot", "c64"]
mime_types: []
platforms: ["Commodore 64", "Commodore Plus/4"]
developers: ["Cal Skuthorpe"]
first_released: "2023"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation", "original software"]
---

# PETSCII BOT

Small robot figures made of the signs of the Commodore 64. Cal Skuthorpe drew a collection of them, and C64 OS shows them with its picture viewer.

## How to recognise it

There is no mark. A small robot is 70 bytes long, a big one 384 bytes.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| small | 5 columns, 7 rows, 70 bytes | [C64 OS weblog](https://www.c64os.com/post/imageformats) |
| big | 12 columns, 16 rows, 384 bytes | as above |

## What opens it

| Program | What it does |
|---|---|
| C64 OS | its picture viewer shows both sizes |
| RECOIL | shows both sizes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 OS weblog: Image File Formats](https://www.c64os.com/post/imageformats): Greg Naçu describes the layout and where the files come from
- [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11622): `DecodePbot`

## Samples

- [C64 OS weblog](https://www.c64os.com/post/imageformats): four robots

## Original software

- [Plus/4 World: PETSCIIBOTS](https://plus4world.powweb.com/software/PETSCIIBOTS): the collection for the Plus/4, by Luca of the group FIRE

## Related formats

- [C64 OS PETSCII picture (.pet)](../c/c64-os-petscii-image.md): a full screen for the same viewer
- [PetDraw64 picture](../p/petdraw64.md)

## Technical specification

| Part | Small | Big | Meaning |
| --- | --- | --- | --- |
| first half | 0, 35 bytes | 0, 192 bytes | colours, one byte per sign, 0 to 15 |
| second half | 35, 35 bytes | 192, 192 bytes | screen codes |

Both halves go from left to right and from top to bottom. The signs are the computer's built-in set with capitals and graphics. The background isn't stored; RECOIL uses black.

The size isn't in the file. C64 OS reads 70 bytes and looks whether the file ends there; if not, it is a big robot. On the disk the files have the type SEQ, so there is no load address.

## Open questions and notes

- The collection came out on 1 April 2023 with files ending in `.c64`; the maker of C64 OS gave them the ending `.pbot`.
- One of the releases for the Plus/4 has robots of 5 × 8 signs. Their layout wasn't looked at.

## Sources

- Date: [C64 OS weblog](https://www.c64os.com/post/imageformats)
- [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11622)
