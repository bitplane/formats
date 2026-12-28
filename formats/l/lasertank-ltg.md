---
id: lasertank-ltg
name: "LaserTank graphics set"
also_known_as: ["LTG"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["ltg"]
mime_types: []
platforms: ["Windows"]
developers: ["Jim Kindley"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "MIME type"]
---

# LaserTank graphics set

A set of pictures that changes the look of LaserTank, a puzzle game with a tank and a laser. The file has a header with a name, an author and a short text. Two Windows bitmaps follow: the pictures and a mask that says which parts are transparent.

## How to recognise it

The text `LTG1` and a zero byte stand at offset 315. The extension is `.ltg`. The file has no signature at its start, as that is the name of the set.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [LaserTank](https://github.com/tobiasvl/lasertank/blob/4ee77cd48b021307b14163a8cacbee949f1cbdec/LTANK2.C) | the original game, with its source; the function `LoadLTG` reads the format |

## Documentation

- [LaserTank: `LTANK.H`](https://github.com/tobiasvl/lasertank/blob/4ee77cd48b021307b14163a8cacbee949f1cbdec/LTANK.H): the header, as the record `TLTGREC`
- [LaserTank: `LTANK2.C`](https://github.com/tobiasvl/lasertank/blob/4ee77cd48b021307b14163a8cacbee949f1cbdec/LTANK2.C): how the game loads the two pictures

## Samples

None recorded yet.

## Original software

- [LaserTank 4.1.2](https://archive.org/details/lasertank-4-complete) (2005), Jim Kindley

## Related formats

- [BMP](../b/bmp.md): the format of the two pictures

## Technical specification

From the source of the game. The header has 324 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 40 | name of the set |
| 40 | 30 | author |
| 70 | 245 | description in three lines |
| 315 | 5 | `LTG1` and a zero |
| 320 | 4 | place of the mask in the file |

The first BMP file starts right after the header. The mask is a second BMP file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [LaserTank: `LTANK.H`](https://github.com/tobiasvl/lasertank/blob/4ee77cd48b021307b14163a8cacbee949f1cbdec/LTANK.H)
- [LaserTank: `LTANK2.C`](https://github.com/tobiasvl/lasertank/blob/4ee77cd48b021307b14163a8cacbee949f1cbdec/LTANK2.C)
