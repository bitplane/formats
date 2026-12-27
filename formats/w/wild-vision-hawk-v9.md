---
id: wild-vision-hawk-v9
name: "Wild Vision Hawk V9 picture"
also_known_as: ["Hawk V9", "Hawk V9 Mk II raw data"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Acorn Archimedes", "RISC OS"]
developers: ["Wild Vision"]
first_released: ">=1989"
date_basis: "sourced limit: the year the digitiser came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Wild Vision Hawk V9 picture

Raw pictures from the Hawk V9, a colour video digitiser card for Acorn's Archimedes computers from 1989, and from its successor Hawk V9 Mk II. The files keep the pixels of the card with a short mark in front.

## How to recognise it

The file starts with `MercSoft` or `SnapShot` (Hawk V9, 12 bits) or with `MercSof1` (Hawk V9 Mk II, 16 bits). The Mk II's own program saves the file with the general file type &FFD, "Data"; John Kortink's Translator had the type &6A4 for Hawk V9 pictures.

## Versions and variants

| Mark | Pixels | Source |
|---|---|---|
| `MercSoft`, `SnapShot` | 512 × 256, 4 bits each for red, green and blue; SnapShot is another program that writes them | [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats) |
| `MercSof1` | 16-bit colour, the "raw data" of the Mk II | as above; [Hawk V9 Mk II user guide](https://chrisacorns.computinghistory.org.uk/docs/WildVision/WildVision_HawkV9Mk2UG.pdf), page 14 |

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): the marks, size and number of bits
- [Hawk V9 Mk II user guide](https://chrisacorns.computinghistory.org.uk/docs/WildVision/WildVision_HawkV9Mk2UG.pdf): how the program saves raw data, and in appendix D how the driver lays out a 12-bit pixel
- [Hawk V9 utilities module](https://chrisacorns.computinghistory.org.uk/docs/WildVision/WildVision_HawkV9Utils.pdf): the kinds of picture that the card can take
- [Hawk V9 application software](https://chrisacorns.computinghistory.org.uk/docs/WildVision/WildVision_HawkV9AS.pdf): the later program, which saves [Clear](../c/clear.md) files and sprites
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb), Acorn Computers, 1989 to 1994 and later (BBC BASIC in its packed form): the header and the pixels

## Samples

None recorded yet.

## Original software

- [Chris's Acorns: software](https://chrisacorns.computinghistory.org.uk/Software.html), Wild Vision: [Hawk V9 MkII (Dithered) Distribution disc](https://chrisacorns.computinghistory.org.uk/Software/WildVision_HawkV9MkII.arc) and [Fastgrab 2 for the Hawk V9](https://chrisacorns.computinghistory.org.uk/Software/WildVision_Fastgrab2.arc)

None of the programs was opened for this page.

## Related formats

- [Wild Vision Hawk V12 picture](../w/wild-vision-hawk-v12.md), [Archimedes Image Manager picture (AIM)](../a/archimedes-image-manager.md) (Hawk V10): other digitisers of the maker
- [Pineapple digitiser picture](../p/pineapple-digitiser.md): a digitiser of another maker

## Technical specification

The header, by ChangeFSI's source code (numbers with the low byte first):

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | mark |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 4 | not explained |
| 20 | | pixels, rows from the top, not packed |

**First kind.** Pictures are 512 pixels wide and 256 lines high. A pixel is drawn half as wide as it is high. Each row has the red parts of all its pixels first, then the green ones, then the blue ones. A part has 4 bits, so two pixels share a byte; the left one has the upper half.

The card's driver gives a 12-bit pixel to programs in another way, says the user guide: a 16-bit word with red in bits 0–3, green in 4–7 and blue in 8–11.

**Mk II.** The card digitises 5 bits each for red, green and blue. In the file a pixel is a 16-bit word, low byte first: red in bits 0–4, green in 5–9, blue in 10–14. The picture is also 512 × 256.

## Open questions and notes

- ChangeFSI takes the marks with capital or small letters.

## Sources

- [Chris's Acorns: Hawk](https://chrisacorns.computinghistory.org.uk/32bit_UpgradesH2Z/WildVision_Hawk.html): the year 1989
- [Chris's Acorns: Hawk V9 MkII](https://chrisacorns.computinghistory.org.uk/32bit_UpgradesH2Z/WildVision_HawkV9MkII.html)
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes): type &6A4
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
- [Hawk V9 Mk II user guide](https://chrisacorns.computinghistory.org.uk/docs/WildVision/WildVision_HawkV9Mk2UG.pdf)
- [Hawk V9 utilities module](https://chrisacorns.computinghistory.org.uk/docs/WildVision/WildVision_HawkV9Utils.pdf)
- [Hawk V9 application software](https://chrisacorns.computinghistory.org.uk/docs/WildVision/WildVision_HawkV9AS.pdf)
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb)
