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
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "original software", "specification"]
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

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Wild Vision Hawk V12 picture](../w/wild-vision-hawk-v12.md), [Archimedes Image Manager picture (AIM)](../a/archimedes-image-manager.md) (Hawk V10): other digitisers of the maker
- [Pineapple digitiser picture](../p/pineapple-digitiser.md): a digitiser of another maker

## Technical specification

The first eight letters are the mark. How long the header is as a whole was not found. The pixels are not packed.

Pictures of the first kind are 512 pixels wide and 256 lines high. A pixel is drawn half as wide as it is high. The user guide shows how the card's driver gives a 12-bit pixel to programs: a 16-bit word, low byte first, with red in bits 0–3, green in 4–7, blue in 8–11 and the rest unused. That the file holds the same words is likely, but none of the sources says so.

The Mk II digitises 5 bits each for red, green and blue and keeps them in 16 bits per pixel. Its picture is also 512 × 256.

## Open questions and notes

- The header after the mark, and the row order, are not described.
- The utilities module gives 16-bit pixels to the screen as "5 bits raw BGR", which would be red in the lowest bits. Whether the file has this order isn't said.

## Sources

- [Chris's Acorns: Hawk](https://chrisacorns.computinghistory.org.uk/32bit_UpgradesH2Z/WildVision_Hawk.html): the year 1989
- [Chris's Acorns: Hawk V9 MkII](https://chrisacorns.computinghistory.org.uk/32bit_UpgradesH2Z/WildVision_HawkV9MkII.html)
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes): type &6A4
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
- [Hawk V9 Mk II user guide](https://chrisacorns.computinghistory.org.uk/docs/WildVision/WildVision_HawkV9Mk2UG.pdf)
- [Hawk V9 utilities module](https://chrisacorns.computinghistory.org.uk/docs/WildVision/WildVision_HawkV9Utils.pdf)
- [Hawk V9 application software](https://chrisacorns.computinghistory.org.uk/docs/WildVision/WildVision_HawkV9AS.pdf)
