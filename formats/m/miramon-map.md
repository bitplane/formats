---
id: miramon-map
name: "MiraMon map (MMM, MMZ, MMZX)"
also_known_as: ["MiraMon Map", "MMZ", "MMZX", "MiraMon compressed data"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["mmm", "mmz", "mmzx"]
mime_types: []
platforms: ["Windows"]
developers: ["Joan Masó", "Xavier Pons", "CREAF"]
first_released: "1998"
date_basis: "sourced: [the makers' specification](https://www.miramon.cat/new_note/eng/notes/MMZFormatSpecification_LastVersion.pdf) for MMZ; March 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "second reader"]
---

# MiraMon map (MMM, MMZ, MMZX)

Maps of MiraMon, a map program from Catalonia. A map in `.mmm` is a text that lists layers and says how to draw them: in which order, in which colours, at which scales. It never holds the data itself. An `.mmz` or `.mmzx` file packs such a map together with all the files it needs, for passing on or for keeping.

## How to recognise it

| File | Start |
|---|---|
| `.mmm` | text in the style of Windows INI files, with sections such as `[VERSION]` and `[DOCUMENT]` |
| `.mmz` 1.0 | `MMZ 1.0` and a zero byte |
| `.mmz` 1.1 | `MMz 1.1` and a zero byte; capital or small letters don't matter |
| `.mmzx` | a ZIP archive with the parts of an Open Packaging file |

The specification gives MMZ the MIME type `application/x-mmz`.

## Versions and variants

| Version | Date | What changed |
|---|---|---|
| MMZ 1.0 | 1998 | the first |
| MMZ 1.1 | 2001 | 32 bytes at the start, places of 64 bits, path variables, a name for a group |
| MMZX | 2016 | ZIP archive after ISO 29500-2, follows ISO 19165 |

## What opens it

| Program | What it does |
|---|---|
| MiraMon and MiraMon Universal Map Reader (Windows, closed) | open maps in all three forms |
| [MMZ](https://www.miramon.cat/help/eng/msa/mmz.htm) (a tool of MiraMon) | packs and unpacks MMZ and MMZX |
| Any unpacker for ZIP | should take the parts out of an MMZX file; not tried |

## Documentation

- [MMZ format specification](https://www.miramon.cat/new_note/eng/notes/MMZFormatSpecification_LastVersion.pdf) by Joan Masó and Xavier Pons (first proposal 22 March 1998, version 4 of 5 July 2023)
- [MiraMon maps and templates: formats description](https://www.miramon.cat/help/eng/mm32/ap3.htm), the help page of the makers with all sections and keys of MMM
- [Help of the tool MMZ](https://www.miramon.cat/help/eng/msa/mmz.htm)
- X. Pons and J. Masó, "A comprehensive open package format for preservation and distribution of geospatial data and metadata", Computers & Geosciences 97 (2016), 89-97, <https://doi.org/10.1016/j.cageo.2016.09.001>: MMZX (not opened)
- [TrID's definition](https://mark0.net/soft-trid-deflist-m.html), made from 9 files

## Samples

None recorded yet.

## Original software

- [MiraMon](https://www.miramon.cat/)

## Related formats

- [MiraMon raster](../m/miramon-raster.md): the pictures that such a map shows
- [MapInfo geoset (GST)](../m/mapinfo-geoset.md), [MapInfo Workspace](../m/mapinfo-workspace.md): other lists of layers

## Technical specification

**MMM.** An INI text. The sections may stand in any order, and none is required.

| Section | Content |
|---|---|
| `[VERSION]` | `Vers`, `SubVers`, `Variant`; begins with 2.0a |
| `[DOCUMENT]` | the map as a whole, such as its title (`Titol`, up to 80 characters) |
| `[SPATIAL_REFERENCE_SYSTEM:HORIZONTAL]` | the projection |
| `[RASTER_RGB_1]`, … | three pictures as red, green and blue |
| `[RASTER_1]`, … | one picture; `Fitxer` is its path and name |
| `[VECTOR_1]`, … | one layer of points, lines or areas; `Fitxer` is its name |

`Orden`, in the section `[VISTA]`, gives the place of a layer among all others. `EscalaMaxima` and `EscalaMinima` limit the scales at which it is drawn. The help page has many more keys, for colours, line widths and legends.

**MMZ.** All numbers have the low byte first. The packed parts come first, each at a multiple of 8, then the headers of the parts, also at multiples of 8.

| Offset | Size | Start of the file |
|---|---|---|
| 0 | 3 | `MMZ` |
| 3 | 4 | version: ` 1.0` or ` 1.1` |
| 7 | 1 | 0 |
| 8 | 4 | place of the first part header |
| 12 | 4 | 0 |
| 16 | 4 | 1.1 only: place of the path variables, or −1 |
| 24 | 4 | 1.1 only: place of the group name, or −1 |

In version 1.1 the three places can also have 8 bytes each.

| Offset | Size | Part header |
|---|---|---|
| 0 | 4 | `MMZ` and a zero byte |
| 8 | 4 or 8 | place of the next part header, or −1 |
| 16 | 4 or 8 | place of the packed data |
| 24 | 4 | date as a decimal number: year, month, day |
| 28 | 3 | hour (plus 100 if it is UTC), minute, second divided by 2 |
| 31 | 1 | read only, hidden, system, archive |
| 32 | 1 | 0 = plain, 8 = deflate, as in gzip |
| 33 | 1 | bit 1: this is the file to open, mostly the MMM |
| 34 | 1 | path: 1 = as it was, 2 = relative, 3 = below the present folder, with `$` in place of `:` |
| 36 | 4 | CRC of the file |
| 40 | 8 | packed size |
| 48 | 8 | size |
| 56 | 2 | length of the name |
| 58 | 2 | length of the comment |
| 60 | 4 | length of a further field, never used |
| 64 | | name, then comment, in code page 850 |

## Open questions and notes

- The table of the part header in the specification leaves the 4 bytes from offset 4 without a word.
- In the table for version 1.1, the last reserved field is printed at offset 32; it fits only at 28.

## Sources

- [MMZ format specification](https://www.miramon.cat/new_note/eng/notes/MMZFormatSpecification_LastVersion.pdf)
- [MiraMon maps and templates: formats description](https://www.miramon.cat/help/eng/mm32/ap3.htm)
- [Help of the tool MMZ](https://www.miramon.cat/help/eng/msa/mmz.htm)
- [TrID's definition](https://mark0.net/soft-trid-deflist-m.html)
