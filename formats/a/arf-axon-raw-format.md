---
id: arf-axon-raw-format
name: "ARF (Axon Raw Format)"
also_known_as: ["ARF"]
kinds: ["scientific or geospatial"]
extensions: ["arf"]
mime_types: []
platforms: []
developers: ["Axon Instruments", "INDEC BioSystems"]
first_released: "?1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ARF (Axon Raw Format)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# ARF (Axon Raw Format)

ARF (Axon Raw Format) is a raster image format associated with INDEC BioSystems' Imaging Workbench software, which is used for fluorescence applications in biology.

## How to recognise it

The first two bytes are `01 00` or `00 01`, depending on the byte order, and the next two are `AR`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | not found | One picture per file; written by Axon Imaging Workbench 2 | [INDEC's note](http://www.indecbiosystems.com/imagingworkbench/ApplicationNotes/IWAppNote11-ARF_File_Format.pdf) |
| 2 | not found | Several pictures per file; written by Axon Imaging Workbench 4 | as above |

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Imaging Workbench](http://iw.indecbiosystems.com/default.asp)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (unconfirmed)

## Documentation

- [Imaging Workbench Support](http://www.indecbiosystems.com/imagingworkbench/support_ent.asp) → [Imaging Workbench Application Note 11: ARF File Format](http://www.indecbiosystems.com/imagingworkbench/ApplicationNotes/IWAppNote11-ARF_File_Format.pdf)

### More links

- [INDEC BioSystems](http://www.indecbiosystems.com/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ARF (XnView)](../a/arf-xnview.md): another format with the same extension
- AXI: the main format of Imaging Workbench 5, which exports ARF for use in other programs

## Technical specification

From INDEC's note. The header is a row of 2-byte numbers. The first is 1 when read in the right byte order.

| Offset | Content |
|---|---|
| 0 | byte order mark |
| 2 | `AR` |
| 4 | version, 1 or 2 |
| 6 | pixels in a row |
| 8 | number of rows |
| 10 | used bits per pixel |
| 12 | number of pictures (version 2) |

Then come 512 bytes for the program's own use and the pixels, from the top left. A pixel takes 1, 2 or 4 bytes, whichever is enough.

## Open questions and notes

- The note's own sample code reads a 22-byte header, longer than the seven numbers it describes.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ARF_(Axon_Raw_Format)), CC0
- <https://bio-formats.readthedocs.io/en/stable/supported-formats.html>
- [INDEC: ARF file format](http://www.indecbiosystems.com/imagingworkbench/ApplicationNotes/IWAppNote11-ARF_File_Format.pdf)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Axon Raw Format bitmap`, both byte orders
