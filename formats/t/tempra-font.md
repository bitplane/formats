---
id: tempra-font
name: "Tempra font (KST)"
also_known_as: ["KST"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["kst"]
mime_types: []
platforms: ["DOS"]
developers: ["Mathematica, Inc."]
first_released: "<=1990"
date_basis: "sourced limit: the oldest file on the CD"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# Tempra font (KST)

Letters for the screen, in black and white and in one size for each file. They belong to the Tempra programs, which paint pictures and show presentations on DOS. The font list of Tempra Show calls them "KST Fonts".

## How to recognise it

There is no signature. All 26 fonts that were opened start with 0A 00 03 00, the head of the first record; see below.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Tempra Show and the other Tempra programs (DOS, closed) | write words with them |

## Documentation

No description was found. The help of Tempra Show, on the CD below, only names them.

## Samples

- [Tempra Media](https://archive.org/details/tempra-media) has 47 of them in `VISION/FNT` and 3 in `COMDEX`, inside `Tempra.iso`

## Original software

- [Tempra Media](https://archive.org/details/tempra-media) (1993) at the Internet Archive: a CD with Tempra programs, fonts and shows
- [Tempra Vision](https://archive.org/details/tempra-vision) and [Tempra Pro 3](https://archive.org/details/temppro-1) at the Internet Archive
- [Tempra 1.4](https://winworldpc.com/product/tempra) at WinWorld
- [Tempra Access](https://archive.org/details/tempra-access) (1992), and [another copy](https://archive.org/details/Nova_TempraAccess_USA)
- [Tempra Special Edition](https://archive.org/details/tempra-se)

The programs were not run.

## Related formats

- [Tempra window (WIN, PCC)](../t/tempra-window-picture.md): cut-out pictures of the same programs

## Technical specification

This was worked out from 26 of the 50 fonts on the CD, and holds for these 26 to the last byte. Numbers have the low byte first.

**Records.** The whole file is a row of records:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of the flags and the data together |
| 2 | 2 | flags: bit 0 for the first part and bit 1 for the last part. So 3 is a whole record, 1 a start, 2 an end |
| 4 | | the data, at most 124 bytes |
| | 0 or 1 | a zero byte if the size is odd |

Data that are too long for one record go on in the next ones.

**Head.** The first record has 8 bytes: the height of all letters in rows (4), and a number that is the base line or 0 (4).

**Letters.** Each letter has a record of 20 bytes, and then one with its picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | code of the letter |
| 4 | 4 | 0. In `20VG` and `HELV20` also FF FF FF FF |
| 8 | 4 | step to the next letter |
| 12 | 4 | width in pixels |
| 16 | 4 | bytes in a row |

The picture has as many rows as the height says, the top one first. The lowest bit of a byte is the pixel on the left, and 1 is ink. If the bytes in a row are 0, as in some blanks, there is no record with a picture.

The letters stand in falling order of their codes, from 126 or 127 down to 0 or 32. A font has 95 to 128 of them. The bytes in a row are mostly just enough for the width, but not always, so the number in the record counts. In `COUR30` the space is 11 pixels wide and has only 1 byte in a row; the rest of it is empty.

## Open questions and notes

- What the 4 bytes at offset 4 of a letter mean
- That the second number of the head is the base line is a guess
- The number in the name of a font isn't always the height: `HELV15` has 13 rows and `FUTURA40` has 50
- Other fonts of these programs end in `.BSF`. They start with `B1.10011` and are bitmap fonts by Bitstream

## Sources

- Date: [Tempra Media](https://archive.org/details/tempra-media), where `20VG.KST` is dated 15 August 1990
- [Tempra Media](https://archive.org/details/tempra-media): 26 fonts and the help of Tempra Show
- [Tempra 1.4](https://winworldpc.com/product/tempra): the maker of the programs
