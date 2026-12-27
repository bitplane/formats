---
id: pineapple-digitiser
name: "Pineapple digitiser picture"
also_known_as: ["Pineapple", "FSIfile", "SaveFSI file", "SaveVideo file"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Acorn Archimedes", "RISC OS"]
developers: ["Pineapple Software"]
first_released: "<=1991"
date_basis: "sourced limit: the date of the manual"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "specification"]
---

# Pineapple digitiser picture

Pictures from the Archimedes Colour Video Digitiser, a card by Pineapple Software of 1991 or earlier for Acorn's Archimedes computers. The card keeps 512 × 256 pixels with 16 bits each. Its software can save them for Acorn's converter ChangeFSI, or in a format of its own that can be smaller.

## How to recognise it

Files for ChangeFSI start with `FSIfile` (the same document also spells it `FSIFile`). Translator used the file type &696 for Pineapple pictures.

## Versions and variants

| Command | What it saves | Source |
|---|---|---|
| `*SAVEFSI` | 16 bits per pixel for ChangeFSI | [manual](https://chrisacorns.computinghistory.org.uk/docs/Pineapple/Pineapple_digitiser.pdf), page 6-19 |
| `*SAVEVIDEO` | the memory of the card, with 16, 12 or 8 bits per pixel, at full or half width and height | manual, page 6-20 |
| `*SAVEAIM` | 256 × 256 greys, an [AIM](../a/archimedes-image-manager.md) file | manual, page 6-19 |
| `*SAVESPRITE` | an [Acorn sprite](../a/acorn-sprite.md) of the screen | manual, page 6-19 |

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads the `FSIfile` kind |
| Translator (John Kortink) | reads the `FSIfile` kind |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Colour video digitiser manual](https://chrisacorns.computinghistory.org.uk/docs/Pineapple/Pineapple_digitiser.pdf), Pineapple Software, 1991: what each command saves and how many bits a colour has
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): the mark, the size and the pixels of the file for ChangeFSI
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb), Acorn Computers, 1989 to 1994 and later (BBC BASIC in its packed form): the pixels of the `FSIfile` kind
- [Translator user guide](https://archive.org/download/cdrom-riscos-au-cd9/AU_CD9.iso/Art_Directory/Translators/John_Kortink/Translator/%21Translatr/Docs/Guide), John Kortink: file type, mark and size

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Wild Vision Hawk V9 picture](../w/wild-vision-hawk-v9.md): the pictures of a digitiser by another maker

## Technical specification

**The file for ChangeFSI** starts with `FSIfile`. It holds 512 × 256 pixels of 16 bits, not packed: 5 bits red, 6 bits green, 5 bits blue. A pixel is drawn half as wide as it is high. By ChangeFSI's source code the pixels begin right after the mark, at offset 7, with the top row first. Each takes two bytes:

| Byte | Bits | Holds |
|---|---|---|
| first | 3–7 | red |
| first | 0–2 | the upper three bits of green |
| second | 3–7 | blue |
| second | 0–2 | the lower three bits of green |

**The file of `*SAVEVIDEO`** holds the same picture with a choice of sizes. The manual gives the disc space:

| Choice for the bits | Red, green, blue | Full size on disc |
|---|---|---|
| 0 | 5, 6, 5 | 256 KB |
| 1 | 4, 4, 4 | 192 KB |
| 2 | 3, 3, 2 | 128 KB |

So 12-bit pixels are stored without gaps, two in three bytes. A second choice halves the width (1), the height (2) or both (3), and the size falls to match. The smallest file has 32 KB. How the choices are noted in the file isn't said.

## Open questions and notes

- The manual names the format of `*SAVEVIDEO` "special" and gives no layout.

## Sources

- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes): type &696
- [Translator](https://web.archive.org/web/2005/http://web.inter.nl.net/users/J.Kortink/home/software/translator/index.htm): its list of formats
- [Chris's Acorns: Pineapple digitiser](https://chrisacorns.computinghistory.org.uk/32bit_UpgradesH2Z/Pineapple_Digitiser.html)
- [Colour video digitiser manual](https://chrisacorns.computinghistory.org.uk/docs/Pineapple/Pineapple_digitiser.pdf)
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb)
- [Translator user guide](https://archive.org/download/cdrom-riscos-au-cd9/AU_CD9.iso/Art_Directory/Translators/John_Kortink/Translator/%21Translatr/Docs/Guide)
