---
id: technobrain-iph
name: "TechnoBrain IPH picture"
also_known_as: ["Inteligent Picture Format"]
kinds: ["raster"]
extensions: ["iph"]
mime_types: []
platforms: ["Windows"]
developers: ["TechnoBrain"]
first_released: "<=1998"
date_basis: "sourced limit: the date of the oldest .iph file on a disc of the maker"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# TechnoBrain IPH picture

A 16-bit picture in a RIFF file, from games of the Japanese maker TechnoBrain. It is packed row by row, and can carry one extra bit per pixel.

## How to recognise it

The file starts with `RIFF` and the size 0x38. `IPH`, with a space or a zero byte behind it, stands at offset 8, `fmt ` at 0x0C and `bmp ` at 0x38.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |
| [CrySirror](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-aoi/src/media.rs) | an engine rebuild that reads it. Its repository has files for Claude (`CLAUDE.md`), and some commits are marked as written with it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageIPH.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/TechnoBrain/ImageIPH.cs)
- [CrySirror, `media.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-aoi/src/media.rs): the same picture in the Aoi engine, with the place and cell fields

## Samples

- [I am an Air Traffic Controller: Full Stage](https://archive.org/details/atc1-fullstage): 347 files in the folder `atc32`, such as [`CTS__MS1.iph`](https://archive.org/download/atc1-fullstage/ATC_FullStages.iso/atc32%2FDAT%2FCTS__MS1.iph) (740 bytes), [`VER.IPH`](https://archive.org/download/atc1-fullstage/ATC_FullStages.iso/atc32%2FMENU%2FVER.IPH) (1,696) and [`pic04d.iph`](https://archive.org/download/atc1-fullstage/ATC_FullStages.iso/atc32%2Fopen%2Fpic04d.iph) (60,316)

## Original software

- [I am an Air Traffic Controller: Full Stage](https://archive.org/details/atc1-fullstage), TechnoBrain, 18 May 2001, Windows 95, 98 and ME, disc image

## Related formats

- [TechnoBrain IPF](../t/technobrain-ipf.md): the packed picture container of the same maker

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x3C | 4 | length of the packed data |
| 0x40 | 2 | width |
| 0x42 | 2 | height |
| 0x48 | 2 | x, by CrySirror |
| 0x4A | 2 | y, by CrySirror |
| 0x4C | 2 | width of a cell, by CrySirror |
| 0x4E | 2 | height of a cell, by CrySirror |
| 0x50 | 2 | bits per pixel: 16 |
| 0x52 | 2 | not 0 = packed |
| 0x54 | 2 | transparent colour; 0xFFFF = none |
| 0x58 | | pixels |

A pixel is a 2-byte number with 5 bits each for red, green and blue, blue lowest.

Each packed row starts with a byte. If it is 0, the plain pixels of the row and one more byte follow. Otherwise codes follow until 0xFF:

| Code c | Meaning |
|---|---|
| 00–7F | one pixel: c is its upper byte, the next byte its lower byte |
| 80–FD | one pixel as a difference from the one before; with n = c − 0x80, blue changes by n ÷ 25 mod 5 − 2, green by n ÷ 5 mod 5 − 2, red by n mod 5 − 2; the pixel before the first of a row counts as 0 |
| FE | a count and a 2-byte colour: count + 1 equal pixels |

Then comes the extra bit of the pixels, again with a leading byte. If it is 0, one more byte is skipped. Otherwise codes follow until 0xFF: from 0x80, the value c − 0x80 is written once more often than the next byte says; below that, c itself is the value. Each of these values holds six pixels, from bit 5 down to bit 0, and a 1 sets the highest bit of the pixel.

## Open questions and notes

- CrySirror also takes a transparent colour of 0 as none.

## Sources

- Date: [I am an Air Traffic Controller: Full Stage](https://archive.org/details/atc1-fullstage): `atc32/open/pic04d.iph` is dated 30 August 1998
- [GARbro, `ImageIPH.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/TechnoBrain/ImageIPH.cs)
- [CrySirror, `media.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-aoi/src/media.rs)
