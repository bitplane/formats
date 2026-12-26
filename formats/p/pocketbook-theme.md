---
id: pocketbook-theme
name: "PocketBook Theme"
also_known_as: ["pbt"]
kinds: ["raster", "icon or cursor", "document, catalogue or container"]
extensions: ["pbt"]
mime_types: []
platforms: ["PocketBook e-book readers"]
developers: ["PocketBook"]
first_released: "<=2010"
date_basis: "sourced limit: the year in a program that writes it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "the mask of pictures with 8 and 24 bits"]
---

# PocketBook Theme

The look of the menus on PocketBook's e-book readers: a settings text and hundreds of small pictures, each packed by itself.

## How to recognise it

The file starts with the letters `PocketBookTheme` and a byte 1.

## Versions and variants

- Older tools write pictures with 1 and 2 bits for each pixel.
- Newer themes have pictures with 8 and 24 bits. Their names end in `:4`.

## What opens it

| Program | What it does |
|---|---|
| [pbtools](https://github.com/chrisridd/pbtools/blob/2a9be145260b0339e50896c91010d133206c7fe6/src/bin/rpbres.rs) (Rust) | lists and takes out the parts, and changes pictures with 8 and 24 bits to PNG and back |
| [pbres](https://github.com/Enyby/pbres/blob/f575c3aa324cafb238b0c0b94b6605a9eb97263d/pbres.c) (C) | makes and unpacks themes with 1 and 2 bits |
| [xpbres](https://github.com/yuryfdr/xpbres/blob/35363de54011515aa889ad1335c780d72b3c660c/pbxpm.cc) (C, C++) | the same, with XPM pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PocketBook Themes](https://wiki.mobileread.com/wiki/PocketBook_Themes) in the wiki of MobileRead describes the file. The maker gives out a tool, but no description of themes, it says.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

All numbers are low byte first.

| Offset | Size | What it is |
|---|---|---|
| 0 | 15 | `PocketBookTheme` |
| 15 | 1 | version, 1 |
| 16 | 4 | where the list of parts ends, counted from the start of the file |
| 20 | | the list |

Each entry of the list:

| Offset | Size | What it is |
|---|---|---|
| 0 | 4 | size after unpacking |
| 4 | 4 | where the data starts in the file |
| 8 | 4 | packed size |
| 12 | | the name, filled up with one to four zero bytes to a multiple of 4 |

The first entry has no name field and is 12 bytes long. It is the settings text, `theme.cfg`, written like an INI file. Each part is packed by itself with zlib.

Most parts are pictures. Others are JSON texts or TrueType and OpenType fonts.

**A picture**

| Offset | Size | What it is |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | bits for each pixel: 1, 2, 8 or 24. The highest bit is set if a mask follows |
| 6 | 2 | bytes in a row. With 8 and 24 bits, rows are filled up to a multiple of 4 |
| 8 | | rows from the top |

- 1 bit: the first pixel is the highest bit. The tool sets a bit for the darker of the two colours.
- 2 bits: four pixels in a byte, the first in the highest bits. 0 is black, 3 is white.
- 8 bits: one byte. pbtools turns it into a colour with a table of 256 entries.
- 24 bits: red, green and blue.
- The mask comes after the picture. It has one bit for each pixel, the first in the highest bit, and each row starts with a new byte. 0 is transparent.

## Open questions and notes

- The wiki calls the number at 16 the size of all entries. The program that writes the files counts the first 20 bytes as well.
- The mask is known from the tools for 1 and 2 bits. In a list of parts printed by pbtools, the sizes of the pictures with 8 and 24 bits leave no room for one.
- What the 8-bit values mean on the device isn't said. The table of pbtools goes from nearly black to nearly white, with colours between.

## Sources

- [pbtools, rpbres.rs](https://github.com/chrisridd/pbtools/blob/2a9be145260b0339e50896c91010d133206c7fe6/src/bin/rpbres.rs)
- [pbtools, res2image.rs](https://github.com/chrisridd/pbtools/blob/2a9be145260b0339e50896c91010d133206c7fe6/src/bin/res2image.rs)
- [pbtools, image2res.rs](https://github.com/chrisridd/pbtools/blob/2a9be145260b0339e50896c91010d133206c7fe6/src/bin/image2res.rs)
- [pbres.c](https://github.com/Enyby/pbres/blob/f575c3aa324cafb238b0c0b94b6605a9eb97263d/pbres.c)
- [xpbres, pbxpm.cc](https://github.com/yuryfdr/xpbres/blob/35363de54011515aa889ad1335c780d72b3c660c/pbxpm.cc)
- [PocketBook Themes](https://wiki.mobileread.com/wiki/PocketBook_Themes)
