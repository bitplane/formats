---
id: tempra-window-picture
name: "Tempra window (WIN, PCC)"
also_known_as: ["WIN", "PCC"]
kinds: ["raster"]
extensions: ["win", "pcc"]
mime_types: []
platforms: ["DOS"]
developers: ["Mathematica, Inc."]
first_released: "<=1992"
date_basis: "sourced limit: the files on the CD"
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

# Tempra window (WIN, PCC)

Cut-out pictures of the Tempra programs, which paint pictures and show presentations on DOS. A show uses them as figures that move over a picture. By the help of Tempra Show they end in `.PCC` for 256 colours and in `.WIN` for 32,000 colours.

## How to recognise it

The `.WIN` file is a [TGA](../t/tga.md) picture of kind 2 with 16 bits. Nearly all have `SCHNEIDER` close to the end of the file, 14 bytes before it. The `.PCC` file is a [PCX](../p/pcx.md) picture.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Tempra Show and the other Tempra programs (DOS, closed) | show and move them |
| A reader of TGA | should open the `.WIN` file, which is a plain TGA picture with some bytes behind it; not tried |

## Documentation

The help of Tempra Show, on the CD below, tells how a show uses them. It says nothing about the bytes.

## Samples

- [Tempra Media](https://archive.org/details/tempra-media) has 20 `.WIN` files in `COMDEX` and `USERDEMO`, and `.PCC` files there and in `VISION/SPR`, all inside `Tempra.iso`

## Original software

- [Tempra Media](https://archive.org/details/tempra-media) (1993) at the Internet Archive: a CD with Tempra programs, fonts and shows
- [Tempra Vision](https://archive.org/details/tempra-vision) and [Tempra Pro 3](https://archive.org/details/temppro-1) at the Internet Archive
- [Tempra 1.4](https://winworldpc.com/product/tempra) at WinWorld
- [Tempra Access](https://archive.org/details/tempra-access) (1992), and [another copy](https://archive.org/details/Nova_TempraAccess_USA)
- [Tempra Special Edition](https://archive.org/details/tempra-se)

The programs were not run.

## Related formats

- [TGA](../t/tga.md) and [PCX](../p/pcx.md): what the files are
- [Tempra font (KST)](../t/tempra-font.md): fonts of the same programs

## Technical specification

This was worked out from the 20 `.WIN` files of the CD, and holds for all of them to the last byte. Numbers have 2 bytes, low byte first.

| Position | Size | Meaning |
|---|---|---|
| 0 | 18 | head of a TGA picture: kind 2, 16 bits, no name, no colour map. In most files x and y are not 0; they are probably the place where the piece was cut out |
| 18 | 2 each | the pixels, not packed |
| then | 20 | five points, x and y each: the corners of the piece on the screen, going round, and the first one again |
| | 10 | `SCHNEIDER` and a zero byte |
| | 1 | 1 in eight files, 11 in ten |
| | 3 | 2, 4, 0 |

Two of the files, `AHDBCK4.WIN` and `BTN1.WIN`, end with the pixels and have none of the 34 bytes behind them.

## Open questions and notes

- What the last 4 bytes mean
- `TYPE-M-2.TGA` on the CD is the same as `TYPE-M-2.WIN`, byte for byte, so the extra bytes also turn up in files that end in `.TGA`

## Sources

- Date: [Tempra Media](https://archive.org/details/tempra-media), where the oldest `.WIN` file with a date that can be right is of June 1992
- [Tempra Media](https://archive.org/details/tempra-media): 20 files and the help of Tempra Show
- [Tempra 1.4](https://winworldpc.com/product/tempra): the maker of the programs
