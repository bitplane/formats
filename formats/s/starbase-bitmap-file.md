---
id: starbase-bitmap-file
name: "Starbase bitmap file"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["HP-UX"]
developers: ["Hewlett-Packard"]
first_released: "<=1989"
date_basis: "sourced limit: the Starbase manual of September 1989 describes it; our estimate without a source: about 1986"
registry_ids:
  just_solve: "Starbase bitmap file"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Starbase bitmap file

Starbase bitmap file (or HP Bitmapfile, Bitmapfile) is a raster graphics format associated with HP's Starbase graphics system for HP-UX.

## How to recognise it

Files begin with the ASCII signature "`Bitmapfile`".

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| SPRtools sb2spr (C source included) | separate converter: one-bank, 8-bit-aligned files with a colour map; to Acorn sprite |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Starbase Reference](https://archive.org/details/bitsavers_hp9000hpuxtarbaseReference300800Sep89_9669663/page/n283), "BITMAPFILE(4)", p. 273

- Notes: Starbase Reference, BITMAPFILE(4), page 273

## Samples

None recorded yet.

## Original software

HP-UX itself writes the files: the Starbase calls `bitmap_to_file` and `file_to_bitmap` save and load them, says the reference.

## Related formats

None known.

## Technical specification

The header has 256 bytes. It gives the size, the number of planes, how pixels are packed, the number of banks and the number of colours. The palette starts at 256, as three floating-point numbers from 0 to 1 for each colour. The pixels follow, top left first, with no packing. They are stored in one of two ways. In the first, each byte is a pixel, and pictures with more than eight planes have further banks. In the second, each plane is stored on its own with eight pixels in a byte.

## Open questions and notes

- The format was in HP-UX 7.0 of September 1989. The year it first appeared was not found.

## Sources

- Date, as a limit: <https://archive.org/details/bitsavers_hp9000hpuxtarbaseReference300800Sep89_9669663/page/n283>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Starbase_bitmap_file), CC0
- <https://armclub.org.uk/free/>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 426
- <https://archive.org/details/bitsavers_hp9000hpuxtarbaseReference300800Sep89_9669663/page/n283>
- Starbase Reference, September 1989, pages 273 to 275: [full text](https://archive.org/download/bitsavers_hp9000hpuxtarbaseReference300800Sep89_9669663/98592-90065_Starbase_Reference_300_800_Sep89_djvu.txt)
