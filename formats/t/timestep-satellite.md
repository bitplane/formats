---
id: timestep-satellite
name: "TimeStep satellite picture"
also_known_as: ["TimeStep", "ImProcess picture"]
kinds: ["raster", "scientific or geospatial"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["TimeStep"]
first_released: ""
date_basis: "no source"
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

# TimeStep satellite picture

Weather satellite pictures in greys, received with the equipment of TimeStep on Acorn's RISC OS computers. There are two kinds with fixed sizes.

## How to recognise it

Nothing in the files marks them. On RISC OS the large kind has file type &7A0 and the small kind &300. The pixels take 640,000 or 32,768 bytes.

## Versions and variants

| File type | Size | Notes |
|---|---|---|
| &7A0 | 800 × 800 | can have a second file, the same name with `!` behind it, whose content is not known |
| &300 | 128 × 256 | used by TimeStep's program !ImProcess; a pixel is drawn twice as wide as it is high |

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads both kinds, and three small files as a picture in false colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): both sizes. Its author writes that he never saw a description by the maker

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Both kinds are plain pixels with 256 levels of grey, one byte each, not packed. The levels show how strong the light is in one waveband. A folder with small files named `red`, `green` and `blue` can be shown as one picture in false colours.

## Open questions and notes

- Row order and the direction of the grey scale are not described.

## Sources

- Date: no source
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes)
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
