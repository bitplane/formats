---
id: timestep-satellite
name: "TimeStep satellite picture"
also_known_as: ["TimeStep", "ImProcess picture", "ARCsat"]
kinds: ["raster", "scientific or geospatial"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["TimeStep"]
first_released: "<=1993"
date_basis: "sourced limit: the date of a ChangeFSI list that has the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software", "documentation"]
---

# TimeStep satellite picture

Weather satellite pictures in greys, received with the equipment of TimeStep on Acorn's RISC OS computers. There are two kinds with fixed sizes.

## How to recognise it

Nothing in the files marks them. On RISC OS the large kind has file type &7A0 and the small kind &300. The large kind has at least 641,600 bytes, the small one 32,768.

## Versions and variants

| File type | Size | Notes |
|---|---|---|
| &7A0 | 800 × 800 | 1,600 bytes come before the pixels; can have a second file, the same name with `!` behind it, whose content is not known |
| &300 | 128 × 256 | used by TimeStep's program !ImProcess; a pixel is drawn twice as wide as it is high |

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads both kinds, and three small files as a picture in false colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): both sizes. Its author writes that he never saw a description by the maker
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb), Acorn Computers, 1989 to 1994 and later (BBC BASIC in its packed form): where the pixels begin, and the order of the rows

## Samples

None recorded yet.

## Original software

No copy was found at the Internet Archive or on the web. TimeStep's system for the Archimedes was called ARCsat and was sold for use in education, by a letter from TimeStep in the newsletter of the [Remote Imaging Group, December 1992](https://archive.org/details/remoteimaginggro00unse_24). The pages of the [maker's old site](https://web.archive.org/web/20000901062114/http://www.time-step.com:80/overview/overview.htm) that were looked at show programs for Windows only.

## Related formats

None known.

## Technical specification

Both kinds have pixels with 256 levels of grey, one byte each, not packed; 0 is black. The levels show how strong the light is in one waveband.

By ChangeFSI's source code the large kind has its pixels from offset 1600, with the bottom row first. What the 1,600 bytes before them hold isn't said; they are as long as two rows. The small kind has nothing but pixels, with the top row first. A folder with small files named `red`, `green` and `blue` can be shown as one picture in false colours.

## Open questions and notes

- ChangeFSI's source code calls both kinds "unknown TimeStep satellite format", so its author worked from files and not from a description.

## Sources

- [ChangeFSI's list of formats](https://archive.org/download/cdrom-riscos-au-cd8/AU_CD8.iso/Boot/NewBoot/Utilities/310/%21ChangeFSI/FSIformats), dated 1 June 1993 on the disc: the date limit
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes)
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb)
