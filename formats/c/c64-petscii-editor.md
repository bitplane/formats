---
id: c64-petscii-editor
name: "C64 PETSCII Editor screen"
also_known_as: []
kinds: ["text or character art"]
extensions: ["pet", "scr", "col"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~2014"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pet", "petsciiEditor"]
opened_by: "open tool"
status: researched
needs: ["date", "documentation", "original software"]
---

# C64 PETSCII Editor screen

A full text screen of the Commodore 64 with a colour for each sign, saved as a copy of the memory. RECOIL calls the program that writes it PETSCII Editor.

## How to recognise it

There is no mark. RECOIL goes by the ending and the exact length: 2,026 bytes for `.pet` and 1,002 bytes for each of `.scr` and `.col`.

## Versions and variants

| Version | Size in bytes | Content |
|---|---|---|
| `.pet` | 2,026 | signs, background and colours in one file |
| `.scr` and `.col` | 1,002 each | signs in one file, colours in another with the same name |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | shows both kinds |
| retro-image | shows both kinds |

This comes from the tools' own source. No files have been opened to test it.

## Documentation

- [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11603): `DecodePet` and, at line 11634, `DecodeScrCol`
- [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/commodore/petscii.rs): a second reader; its author worked out the layout by feeding made-up files to RECOIL and by looking at samples

## Samples

- [dexvert samples: pet](https://sembiance.com/fileFormatSamples/image/pet/)
- [dexvert samples: petsciiEditor](https://sembiance.com/fileFormatSamples/image/petsciiEditor/)

## Original software

- [PETSCII Editor](https://petscii.krissz.hu/): runs in the browser

Whether this is the program that RECOIL means isn't known.

## Related formats

- [Petmate workspace and PET picture](../p/petmate.md): a `.pet` with a header of 5 bytes, 2,005 bytes for a full screen
- [C64 OS PETSCII picture (.pet)](../c/c64-os-petscii-image.md): a `.pet` that starts with the letters `PET`
- [PetDraw64 picture](../p/petdraw64.md), [PETSCII BOT](../p/petscii-bot.md), [Marq's PETSCII editor picture](../m/marq-petscii-editor.md): other pictures of the same kind
- [PETSCII screen dump](../p/petscii-screen-dump.md): a copy of the text screen without a header

## Technical specification

Both kinds are copies of the computer's memory, with 2 bytes for the load address in front. The screen has 40 × 25 signs, row by row from the top; each sign has a screen code and a colour (0 to 15).

**One file, `.pet`**

| Offset | Memory (hexadecimal) | Size | Meaning |
|---|---|---|---|
| 0 | | 2 | load address, `3000` in the samples seen by retro-image's author |
| 2 | 3000 | 1,000 | screen codes |
| 1,002 | 33E8 | 1 | not used by the readers; may be the border colour |
| 1,003 | 33E9 | 1 | background colour |
| 1,004 | 33EA | 22 | not used by the readers |
| 1,026 | 3400 | 1,000 | colours |

**Two files, `.scr` and `.col`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | load address, not used by the readers |
| 2 | 1,000 | screen codes (`.scr`) or colours (`.col`) |

The background isn't stored; RECOIL uses black. The signs are the computer's built-in set with capitals and graphics.

## Open questions and notes

- Until this page was split it also covered PetDraw64, PETSCII BOT and Petmate. They have pages of their own now; the page's address still has the old names.
- RECOIL's list calls the program "PETSCII Editor" and doesn't say whose. The [PETSCII Editor](https://petscii.krissz.hu/) that runs in a web browser doesn't name `.pet` among its endings, so it isn't certain that it is the one.

## Sources

- Date: no source
- [RECOIL's list of formats](https://recoil.sourceforge.net/formats.html)
- [PETSCII Editor](https://petscii.krissz.hu/)
- [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11603)
- [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/commodore/petscii.rs)
