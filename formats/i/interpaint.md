---
id: interpaint
name: "Interpaint"
also_known_as: []
kinds: ["raster"]
extensions: ["iph", "ipt"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["InterActivision"]
first_released: "<=1992"
date_basis: "sourced limit: the title of a disk with version 1.0; our estimate without a source: about 1986"
registry_ids:
  just_solve: "Interpaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["interpaint"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Interpaint

Interpaint is a raster image format associated with the Interpaint drawing program for Commodore 64 computers. 

This is an uncompressed format. On platforms that use filename extensions, uncompressed files use extension .iph or .ipt.

## How to recognise it

Files begin with `00 40`, the load address. `.iph` files are 9,002 bytes long (RECOIL).

Names other tools give it: `Interpaint bitmap`, `Interpaint (Hires) :ciph:`, `InterPaint Multicolor :cipt:`.

## Versions and variants

| Extension | Kind | Source |
|---|---|---|
| `.iph` | 320 by 200, 2 colours in each square | RECOIL |
| `.ipt` | wider pixels, 4 colours in each square | RECOIL |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| view64 | decodes the picture |
| XnView | named in its format list, depth unknown |
| Tom's Viewer | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout of both kinds

## Samples

- [dexvert samples: interpaint](https://sembiance.com/fileFormatSamples/image/interpaint/)

## Original software

- [InterPaint 1.0](https://archive.org/details/d64_InterPaint_v1.0_1992_InterActivision_cr_Rebels), Commodore 64, 1992 by its title. Changed copy: cracked by Rebels, by its title; no unchanged copy was found. It was not opened for this page.

## Related formats

None recorded yet.

## Technical specification

Both kinds start with a load address of two bytes, `$4000`. The offsets count from the start of the file.

| Offset | `.iph` (9,002 bytes) | `.ipt` (10,003 bytes) |
|---|---|---|
| 2 | bitmap, 8,000 bytes | bitmap, 8,000 bytes |
| 8,002 (`$5F40`) | two colours for each square, 1,000 bytes | two colours for each square, 1,000 bytes |
| 9,002 (`$6328`) | | colour memory, 1,000 bytes |
| 10,002 (`$6710`) | | background colour |

The `.ipt` kind has the same parts as a [KoalaPainter](../k/koalapainter.md) picture, only with another load address. In `.iph` a set bit takes the high half of the square's byte and a clear bit the low half. In `.ipt` two bits are a pixel: 00 the background, 01 the high half, 10 the low half, 11 the colour memory. Nothing is packed.

## Open questions and notes

- The C64 format list gives the ending of the hires kind as `.ip64h`.

## Sources

- Date, as a limit: [InterPaint 1.0, 1992](https://archive.org/details/d64_InterPaint_v1.0_1992_InterActivision_cr_Rebels), the title of a disk
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Interpaint), CC0
- [dexvert: `src/format/image/interpaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/interpaint.js)
- [recoil: `recoil.fu` line 10710](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10710)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 213
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
