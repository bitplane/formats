---
id: opl-raster-object
name: "OPL Raster Object (magicolor 2480 MF)"
also_known_as: ["OPL"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Konica Minolta"]
first_released: "<=2006"
date_basis: "sourced limit: the copyright line of the free decoder"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation", "second reader"]
---

# OPL Raster Object (magicolor 2480 MF)

Print data of the Konica Minolta magicolor 2480 MF. Unlike most printer languages it is a list of settings in plain text, such as `RasterObject.Width=4800;`. The dots, packed with [JBIG](../j/jbig.md), stand between them as binary data.

## How to recognise it

Text of the form `Name=value;`, starting with `Event=StartOfJob;` or `LockPrinterWait?Event=StartOfJob;`. Names that begin with `RasterObject.` follow.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [foo2zjs](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/opldecode.c) | the program `opldecode` lists the settings and saves the planes as PBM pictures; `foo2lava` writes the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [opldecode.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/opldecode.c): the decoder
- [foo2lava.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2lava.c): the writer, as model 1
- [Undocumented Printing](http://web.archive.org/web/2015/http://www.undocprint.org/formats/page_description_languages/opl): a wiki page with a decoded file, archive copy

## Samples

None recorded yet.

## Original software

Not found. The files come from the printer's driver. archive.org was searched on 28 December 2026; it has manuals of this printer, and driver discs only of other magicolor printers. The archive copy of the maker's support page of 2007 shows no list of drivers.

## Related formats

- [LAVAFLOW (Konica Minolta)](../l/lavaflow.md): the language of the sister models
- [JBIG](../j/jbig.md): the packing of the dots

## Technical specification

From foo2zjs's source. No second reader was found.

Every setting is a name, `=`, a value and `;`. For binary data the name ends with `#` and the number of bytes: `RasterObject.Data#20=`, then 20 bytes, then `;`.

| Setting | Meaning |
|---|---|
| `Event` | `StartOfJob`, `StartOfPage`, `EndOfBand`, `EndOfPage`, `EndOfJob` |
| `OSVersion`, `DrvVersion` | the computer and the driver |
| `Resolution` | dots per inch, across `x` down |
| `Sides`, `MediaSize`, `MediaType` | paper settings |
| `RasterObject.Compression` | `JBIG` |
| `RasterObject.BitsPerPixel` | bits per dot |
| `RasterObject.Planes` | the ink of the data that follows, written as a colour: `00FFFF` cyan, `FF00FF` magenta, `FFFF00` yellow |
| `RasterObject.Width`, `RasterObject.Height` | size of the picture |
| `RasterObject.BandHeight` | rows in a band |
| `RasterObject.Data#n` | n bytes: first the 20-byte JBIG header of a plane, then its data, filled up to 32 bytes |

## Open questions and notes

None recorded yet.

## Sources

- Maker: [user manual of the magicolor 2480 MF](https://archive.org/details/manualsbase-id-10132)
- [opldecode.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/opldecode.c)
- [foo2lava.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2lava.c)
- [Undocumented Printing](http://web.archive.org/web/2015/http://www.undocprint.org/formats/page_description_languages/opl)
