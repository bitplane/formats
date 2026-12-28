---
id: petdraw64
name: "PetDraw64 picture"
also_known_as: ["PetDraw"]
kinds: ["text or character art"]
extensions: ["pdr"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["David Murray"]
first_released: "<=2015"
date_basis: "sourced limit: the program and its pictures are of March 2015"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation"]
---

# PetDraw64 picture

A full text screen of the Commodore 64 with a colour for each sign. RECOIL gives PetDraw64 as the program that writes it.

## How to recognise it

There is no mark. The file is exactly 2,029 bytes long.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | shows the picture |
| retro-image | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11616): `DecodePdr`
- [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/commodore/petscii.rs): a second reader; its author worked out the layout by feeding made-up files to RECOIL and by looking at samples
- [retro-image: notes](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/docs/research/commodore.md): the section about PetDraw

## Samples

- In `PetDraw-Distro(2).zip` of [8-bit Guy Freeware](https://archive.org/details/8-bit-guy-freeware.), folder `PetDraw Distro/PetDraw64`: 14 pictures of 2,029 bytes from March 2015, without an ending, among them `abstract`, `evening`, `floppy`, `gary`, `leela`, `officeblock`, `walter` and `xmas1` to `xmas4`. The folder `PetDraw-Plus4` has six more from the version for the Plus/4

## Original software

- [PetDraw64, PetDraw-Plus4 and PetDraw4032](https://archive.org/details/8-bit-guy-freeware.), Commodore 64, Plus/4 and PET, 2015, freeware by the maker, in `PetDraw-Distro(2).zip` with a text on each version
- [PetDraw for the Plus/4 at Plus/4 World](https://plus4world.powweb.com/software/PetDraw), 2015

## Related formats

- [C64 PETSCII Editor screen](../c/c64-petscii-editor.md): the same kind of picture from another editor
- [Petmate workspace and PET picture](../p/petmate.md)
- [PETSCII BOT](../p/petscii-bot.md)

## Technical specification

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | load address, low byte first; `3592` or `7131` (hexadecimal) in the samples seen by retro-image's author |
| 2 | 1 | not used by the readers |
| 3 | 1 | background colour, in the low 4 bits |
| 4 | 1 | not used by the readers |
| 5 | 1,000 | screen codes, 40 per row, 25 rows from the top |
| 1,005 | 24 | not used; `FF` or 0 in the samples |
| 1,029 | 1,000 | colours, in the same order, in the low 4 bits |

The signs are the computer's built-in set with capitals and graphics. The byte at 2 or 4 may be the border colour; no source says so.

## Open questions and notes

David Murray (The 8-Bit Guy) wrote a program PetDraw in 2015, with versions for the Commodore 64, Plus/4 and PET. [Plus/4 World](https://plus4world.powweb.com/software/PetDraw) has its description, which doesn't give the layout or the ending of the files. It says that a file from the Commodore 64 can be loaded on the Plus/4 and the other way round, with other colours. retro-image's notes say that the 23 pictures on "the PetDraw disk" have the layout above, so it is very probably the program meant here. No source opened calls it PetDraw64.

## Sources

- Date, maker: [8-bit Guy Freeware at archive.org](https://archive.org/details/8-bit-guy-freeware.), with the dates in the file list of `PetDraw-Distro(2).zip`
- [Plus/4 World: PetDraw](https://plus4world.powweb.com/software/PetDraw)
- [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11616)
- [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/commodore/petscii.rs)
- [retro-image: notes](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/docs/research/commodore.md)
