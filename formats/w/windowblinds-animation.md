---
id: windowblinds-animation
name: "WindowBlinds animation (NWA)"
also_known_as: ["NWA", "Neil WindowBlinds Animation", "Natural Windows Animation"]
kinds: ["animation"]
extensions: ["nwa"]
mime_types: []
platforms: ["Windows"]
developers: ["Stardock"]
first_released: "<=2008"
date_basis: "sourced limit: the date of the maker's SkinStudio guide"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["software that opens it"]
---

# WindowBlinds animation (NWA)

A packed animation for skins of WindowBlinds, such as the picture shown while Windows says "please wait". Each picture is 32-bit colour with an alpha channel. DeskScapes uses the same files for moving parts of its Dreams.

## How to recognise it

The file begins with the four letters `NWA1`.

Three skins (numbers 7637, 7644 and 7645 in the collection below) hold a PNG picture under the ending `.nwa`, so look at the first bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| SkinStudio 6 or later (Windows) | makes the files from a strip of PNG pictures |
| NWABuild.exe, which comes with DeskScapes (Windows) | makes them from one PNG strip or from numbered PNG files. It also reads 32-bit uncompressed TGA |
| WindowBlinds, DeskScapes (Windows) | show them |

None of the programs was run for this page. No open tool that reads the files was found.

## Documentation

The bytes aren't described by the maker. Two guides tell how the files are made and used:

- [SkinStudio 6 guide](https://archive.stardock.com/products/skinstudio/help/sks6.pdf) (August 2008, PDF): "Neil WindowBlinds Animation" as the meaning of the letters
- [The hybrid Dream format](https://stardock.com/products/deskscapes/helpds325/appx_a_hybrid_dream_format.htm), part of the DeskScapes guide: how to use NWABuild, and that the file itself holds its size and its see-through parts
- [Forum: NWA files](https://forums.stardock.com/399458/nwa-files), 2010, on the strip that SkinStudio wants
- [Forum: NWA file help](https://forums.stardock.com/522126/solved-nwa-file-help), 2023

## Samples

- [Skins for WindowBlinds](https://archive.org/details/customization-museum-wincustomize-windowblinds) in the Customization Museum on archive.org. The skins are ZIP files. These hold NWA files: *Great Googly Moogly* (number 6741), *TTD Year of the Beserker* (6745), *Pearlish* (6758), *Cupid's Aero* (6759), *X Ponent* (6768) and *Alpha-Tekk* (7164)

## Original software

- [SkinStudio 7.4](https://archive.org/details/skinstudio_74) (2013) for Windows. The package was not unpacked for this page.
- [SkinStudio](https://www.stardock.com/products/skinstudio), the maker's page

## Related formats

- [WindowBlinds skin (UIS)](../w/windowblinds-skin.md)
- [DeskScapes Dream](../d/deskscapes-dream.md)

## Technical specification

Worked out for this page from 11 files of six skins, made in 2009 and 2010. With these rules every one of their 127 pictures comes out with exactly the right number of pixels and ends at the last byte, and the pictures look right. Numbers are little-endian.

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | `NWA1` |
| 4 | 4 | Width |
| 8 | 4 | Height |
| 12 | 4 | Number of pictures, *n* |
| 16 | 4 × *n* | Start of each picture, counted in units of 4 bytes from the end of this table |

A picture runs from its start to the start of the next one, the last to the end of the file. It is a chain of units of 4 bytes, and the pixels go from the top left, row after row. A run may pass over the end of a row.

If the last byte of a unit isn't 0, the unit is one pixel: blue, green, red, alpha. The colours are already multiplied by the alpha. If the last byte is 0, the unit is a command. Its first byte is the count *c*:

| Bytes 1 and 2 (hex) | What follows | Pixels |
|---|---|---|
| *h* 01 | nothing | *h* × 255 + *c* fully see-through pixels |
| FF FF | nothing | *c* pixels that stay as in the picture before |
| FE FE | one pixel of 4 bytes | *c* copies of it |
| EE EE | *c* × 4 bytes, in pairs of grey and alpha | 2 × *c* grey pixels |
| *a* EF | *c* × 4 bytes, one grey value for each pixel | 4 × *c* grey pixels, all with the alpha *a* |
| E0 E0 | *c* × 4 bytes. Each 4 bytes stand for two pixels: red, green, blue of the first, lightness of the second | 2 × *c* pixels without see-through parts |
| E1 E1 | *c* × 4 bytes. Each 6 bytes stand for two pixels: red, green, blue, alpha of the first, lightness and alpha of the second | *c* × 4 / 3 pixels. *c* can be divided by 3 |

The last two store two neighbouring pixels with loss. The lightness fits half the sum of the largest and the smallest of the three colours. The hue of the second pixel is taken from the first one. How exactly Stardock's programs work it out isn't known; adding the difference in lightness to all three colours gives good pictures.

## Open questions and notes

- Is there a time for each picture? None was found in the file. The skin or the Dream seems to set the speed
- NWABuild has a setting for quality, where a lower number is better. It may decide when pairs are used
- The meaning "Natural Windows Animation" comes from lists of file endings only

## Sources

- The date: [SkinStudio 6 guide](https://archive.stardock.com/products/skinstudio/help/sks6.pdf)
- [The hybrid Dream format](https://stardock.com/products/deskscapes/helpds325/appx_a_hybrid_dream_format.htm)
- [Forum: NWA files](https://forums.stardock.com/399458/nwa-files)
- [Forum: NWA file help](https://forums.stardock.com/522126/solved-nwa-file-help)
