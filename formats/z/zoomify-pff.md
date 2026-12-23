---
id: zoomify-pff
name: "Zoomify PFF"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["pff"]
mime_types: []
platforms: []
developers: ["Zoomify"]
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "Zoomify PFF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Zoomify PFF

A format for very large pictures that people look at in a web browser. Zoomify made it in 2000. The picture is stored in several sizes, each cut into small [JPEG](../j/jpeg.md) tiles, so that the browser needs to load only what it shows.

## How to recognise it

Files have the extension `.pff`. No signature is recorded.

## Versions and variants

The header has a version number; 106 is one that was seen. [ZIF](../z/zoomify-zif.md) took its place.

## What opens it

| Program | What it does |
|---|---|
| Dezoomify (open source) | separate converter: joins the JPEG tiles |
| pff-extract | reads; written in C |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PFF file format documentation](https://github.com/lovasoa/pff-extract/wiki/Zoomify-PFF-file-format-documentation), worked out by the author of pff-extract
- [OpenSlide issue 57](https://github.com/openslide/openslide/issues/57), with notes by another person

## Samples

- two files are linked at the end of the [PFF documentation](https://github.com/lovasoa/pff-extract/wiki/Zoomify-PFF-file-format-documentation)

## Original software

None found. The [Zoomify website](https://www.zoomify.com/) is being rebuilt.

## Related formats

- [Zoomify ZIF](../z/zoomify-zif.md)

## Technical specification

High byte first. The header has 1060 bytes, with the number of tiles at 7C (hex), the width at 41C and the height at 420. Then comes a list of JPEG headers, a list of the places where the tiles end, and the tiles. To save space, the tiles have no JPEG header of their own; the last bytes of each tile say which header from the list it needs.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://zif.photo/>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Zoomify_PFF), CC0
- <https://github.com/lovasoa/dezoomify>
- <https://github.com/lovasoa/pff-extract/wiki/Zoomify-PFF-file-format-documentation>
- <https://github.com/openslide/openslide/issues/57>
