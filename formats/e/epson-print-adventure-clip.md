---
id: epson-print-adventure-clip
name: "Epson Print Adventure picture"
also_known_as: ["Epson Print Adventure bitmap", "Imc@"]
kinds: ["raster"]
extensions: ["clp", "dfr", "pfr"]
mime_types: []
platforms: ["Windows"]
developers: ["O2 Interactive"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the archived CD"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["reverse engineering"]
---

# Epson Print Adventure picture

Clip art and frames with a mask, from Epson Print Adventure, a program by Epson for making cards and stickers.

## How to recognise it

The file starts with `Imc@`, and has `BMPV` at offset 16. Files with the endings `.dfr`, `.dfs`, `.sum` and `.zom` can also be plain Windows bitmaps.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Epson Print Adventure (Windows, closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/clp-epa.trid.xml), from 60 files. It names O2 Interactive as the maker

## Samples

On the CD below, in `PACard/data`.

## Original software

- [Epson Print Adventure, Sticker/Card Edition](https://archive.org/details/EPSONPRINTADVENTURE) (1999), CD for Windows and the Macintosh at the Internet Archive

Some data files of the CD were opened for this page. The program was not run.

## Related formats

- [BMP](../b/bmp.md): the ending `.dfr` is also used for this

## Technical specification

Worked out from three `.clp` files. The mask is solved and tested, the picture itself isn't. Numbers have four bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `Imc@` |
| 4 | 4 | size of the file |
| 8 | 4 | size of the picture part |
| 12 | 4 | size of the mask part |
| 16 | | the picture part. It starts with `BMPV` and is packed in a way that isn't known |

The mask part follows and goes up to the end of the file:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `RunL` |
| 4 | 4 | size of this part |
| 8 | 4 | size after unpacking |
| 12 | 4 | size before unpacking |
| 16 | 40 | the header of a Windows bitmap (`BITMAPINFOHEADER`), with 8 bits for each pixel |
| 56 | | packed palette and pixels |

A byte of 80h or more says that the next byte is repeated; take 80h off for how often. A smaller byte says how many bytes follow as they are. What comes out is the palette of 1024 bytes and then the pixels. In the three files they are only 0 and 255.

Seen in one file each: a frame in `DFrame/Body` with the ending `.dfr` is a Windows bitmap with 32 bits for each pixel, and `.sum` and `.zom` in `Template` are Windows bitmaps as well, as are the eight small previews `.dfs`.

## Open questions and notes

- How the part `BMPV` is packed
- Files with the ending `.pfr`
- The cards themselves, `.tem`, start with `O2-CCardTemplate` and hold such pictures too, by [TrID's list](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/tem-epa.trid.xml)

## Sources

- Date: [the CD](https://archive.org/details/EPSONPRINTADVENTURE)
- [The CD](https://archive.org/details/EPSONPRINTADVENTURE), for the files
- [TrID's definition of `.tem`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/tem-epa.trid.xml)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/clp-epa.trid.xml)
