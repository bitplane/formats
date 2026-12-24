---
id: archimedes-image-manager
name: "Archimedes Image Manager picture (AIM)"
also_known_as: ["Another Image Manager", "AIM for the Archimedes"]
kinds: ["raster", "scientific or geospatial"]
extensions: []
mime_types: []
platforms: ["Acorn Archimedes", "RISC OS"]
developers: ["Delft University of Technology"]
first_released: ">=1987"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Archimedes Image Manager picture (AIM)

Square grey pictures of the image processing program AIM on Acorn's Archimedes and RISC OS computers. AIM began on the Atari ST at Delft University of Technology; its [Atari pictures](../a/atari-st-atari-image-manager.md) are made the same way. The picture has no header. The later AIM Plus puts notes about the picture in a second file.

## How to recognise it

Nothing in the file marks it. On RISC OS the file type is &004. A picture of 256 × 256 pixels has 65,536 bytes. The notes of AIM Plus have file type &010 and the name of the picture with a `+` behind it.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| AIM | file type &004: only the pixels | [file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes) |
| AIM Plus | a second file of file type &010 with more information; its layout was not found | [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats) |
| Three files | a folder with the files `RED`, `GREEN` and `BLUE`, each 256 × 256, for a colour picture | as above |

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads and writes the picture, and reads three files as one colour picture; it passes over the notes of AIM Plus |
| Translator (John Kortink) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): size, file types and the three files
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes): how the size follows from the length, and which value is black
- [Pineapple digitiser manual](https://chrisacorns.computinghistory.org.uk/docs/Pineapple/Pineapple_digitiser.pdf), page 6-19: how that digitiser makes an AIM file

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Atari ST Atari Image Manager](../a/atari-st-atari-image-manager.md): the same program on the Atari ST
- [AIM grey scale](../a/aim-grey-scale.md): another name that XnView has for bare grey pictures
- [Wild Vision Hawk V9 picture](../w/wild-vision-hawk-v9.md): the colour digitiser of the same family as the Hawk V10

## Technical specification

Each pixel is one byte: 0 is black, 255 is white. The file has only the pixels. Pictures are square, so width and height are the square root of the length of the file. ChangeFSI speaks only of 256 × 256 pixels.

The Pineapple digitiser writes such files too. It joins two pixels of its line of 512 into one, and takes 3/8 red, 1/2 green and 1/8 blue as the grey value.

## Open questions and notes

- The row order is not in the sources.
- The hardware digitiser Hawk V10 of Wild Vision used the same files, says ChangeFSI.

## Sources

- [AtariUpToDate: AIM](https://www.atariuptodate.de/en/3859/aim): who began the program
- [Translator](https://web.archive.org/web/2005/http://web.inter.nl.net/users/J.Kortink/home/software/translator/index.htm): its list of formats
- <https://en.wikipedia.org/wiki/Acorn_Archimedes>: year of the computer
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes)
- [Pineapple digitiser manual](https://chrisacorns.computinghistory.org.uk/docs/Pineapple/Pineapple_digitiser.pdf)
