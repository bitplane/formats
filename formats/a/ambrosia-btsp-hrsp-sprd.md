---
id: ambrosia-btsp-hrsp-sprd
name: "Ambrosia sprites (btSP, HrSp, Sprt, SprD)"
also_known_as: ["btSP", "HrSp", "Sprt", "SprD"]
kinds: ["game graphics, sprite or bitmap font", "raster"]
extensions: ["rsrc"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Alex Metcalf", "David Wareing", "Ben Spees", "Jesse Liesch"]
first_released: "1996"
date_basis: "year of Bubble Trouble, the earliest dated game with one of the forms"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# Ambrosia sprites (btSP, HrSp, Sprt, SprD)

Sprites with 256 colours in Macintosh games: Bubble Trouble and Mars Rising (`btSP`), Harry the Handsome Executive (`HrSp`), Bonkheads (`Sprt`) and Slithereens (`SprD`). Each sprite is a list of short commands: copy pixels, skip pixels, start a row, end. The four forms are close relatives, but the headers and the command numbers differ.

## How to recognise it

There is no signature. The sprites are resources of the type `btSP`, `HrSp`, `Sprt` or `SprD` in the resource fork of the game.

- `btSP`: the size is a multiple of 4, and the last command is a 4 followed by three bytes of 0
- `HrSp` and `Sprt`: height and width are the 16-bit numbers at 4 and 6. The commands start at 16 in `HrSp` and at 8 in `Sprt`

## Versions and variants

| Resource type | Game | Header | End command |
|---|---|---|---|
| `btSP` | Bubble Trouble, Mars Rising | 4 bytes, width only | 4 |
| `HrSp` | Harry the Handsome Executive | 16 bytes | 0 |
| `Sprt` | Bonkheads | 8 bytes | 0 |
| `SprD` | Slithereens | several `HrSp`-like sprites in one resource | 0 |

## What opens it

| Program | What it does |
|---|---|
| resource_dasm | tools for Macintosh resources (C++); `render_sprite` with `--btSP`, `--HrSp`, `--Sprt` or `--SprD` saves a sprite as an image. It needs a colour table from the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [resource_dasm, `Ambrosia-btSP-HrSp-SprD.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Ambrosia-btSP-HrSp-SprD.cc): decoders for all four forms

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Presage PPSS pictures (Macintosh)](../p/presage-ppss.md): another command list for sprites in Macintosh games
- [TheZone Spri sprite](../t/the-zone-spri.md): a sprite that is a program

## Technical specification

Numbers have the high byte first. A pixel is one byte, a number in a colour table that is stored elsewhere, usually in a `clut` resource of the game.

A command has 4 bytes: a byte with its kind, then a 24-bit number n. Pixels that no command writes are clear.

**btSP.** A 16-bit width, 16 bits of unknown meaning, then the commands:

| Kind | Meaning |
|---|---|
| 1 | copy the n bytes that follow. They are padded to a multiple of 4 |
| 2 | skip n pixels |
| 3 | go to the start of the next row. n is 0 |
| 4 | end. n is 0 |

The height isn't stored. It is 1 plus the number of commands of kind 3.

**HrSp and Sprt.** The height is at 4 and the width at 6, each with 16 bits. The rest of the header is unknown. The commands:

| Kind | Meaning |
|---|---|
| 0 | end |
| 1 | start of a row. n is the number of bytes from the end of this command to the next command of this kind |
| 2 | copy the n bytes that follow. They are padded to a multiple of 4 |
| 3 | skip n pixels |

**SprD.** Several sprites, one after the other until the end of the resource:

| Size | Meaning |
|---|---|
| 4 | unknown |
| 2 | height |
| 2 | width |
| 4 | number of bytes that follow this field |
| 8 | unknown, counted in the size above |
| | commands as in `HrSp` |

## Open questions and notes

- According to the README of resource_dasm, Harry the Handsome Executive has no colour table of its own and uses the [256-colour one of the System file](../m/mac-icon-resources.md).
- A rebuilt Bubble Trouble exists that was made from the disassembled game. It wasn't used for this page.
- Ambrosia Software published Bubble Trouble (by Alex Metcalf and David Wareing), Harry the Handsome Executive (Ben Spees), Mars Rising (David Wareing) and Slithereens (Jesse Liesch). Its list of games on Wikipedia doesn't have Bonkheads, whose maker is still to find.

## Sources

- Date: [Wikipedia, Ambrosia Software](https://en.wikipedia.org/wiki/Ambrosia_Software): Bubble Trouble 1996, Harry the Handsome Executive 1997, Mars Rising and Slithereens 1998. Also their makers
- [resource_dasm, `README.md`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md): games and resource types
- [resource_dasm, `Ambrosia-btSP-HrSp-SprD.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Ambrosia-btSP-HrSp-SprD.cc)
