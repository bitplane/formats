---
id: zoomify-zif
name: "Zoomify ZIF"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["zif"]
mime_types: []
platforms: []
developers: ["Objective Pathology Services", "Zoomify"]
first_released: "2012"
date_basis: "sourced"
registry_ids:
  just_solve: "Zoomify ZIF"
  pronom: ["fmt/898"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: []
---

# Zoomify ZIF

The Zoomable Image File format, also called Zoomify Image File. It holds a very large picture for a web browser, and needs no special server. It is a stricter kind of [BigTIFF](../b/bigtiff.md).

## How to recognise it

| Start | Meaning |
|---|---|
| `49 49 2B 00 08 00 00 00` | BigTIFF, low byte first |

Other BigTIFF files can start the same way.

## Versions and variants

| Kind | Tiles |
|---|---|
| Baseline | JPEG or PNG |
| Advanced | also JPEG XR, JPEG 2000 and JPEG XT |

PRONOM has one entry, [fmt/898](https://pronom.nationalarchives.gov.uk/fmt/898).

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a TIFF file; extra data may be ignored |
| ImageMagick | only as a TIFF file; extra data may be ignored |
| image-rs | only as a TIFF file; extra data may be ignored |
| ZIF.js | reads; in a web browser |
| Zif.Reader | reads; written in C# |
| libtiff 4.0 and later | reads and writes, according to zif.photo |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [zif.photo](https://zif.photo/), the official description
- [ZIF specification by lovasoa](https://github.com/lovasoa/ZIF/blob/4a92223a255de390e5589888d816b46fe9e62138/SPECIFICATION.md), based on the official one

## Samples

- [ZoomifyImageExample.zif](https://web.archive.org/web/20200101113734/http://www.sunnybrookrvresort.com/Zoomify5/Images/ZoomifyImageExample.zif) (archived copy)

## Original software

None found. The [Zoomify website](https://www.zoomify.com/) is being rebuilt.

## Related formats

- [BigTIFF](../b/bigtiff.md)
- [Zoomify PFF](../z/zoomify-pff.md): the older format

## Technical specification

The picture is stored in several sizes, each half as large as the one before, starting with the full size. Each size is cut into tiles, and each tile is a complete JPEG or PNG file. Pixels are grey or RGB with 8 bits for each value. A file can also hold pictures taken at different times or depths.

## Open questions and notes

- Not checked: a list of file endings names another format with this ending, a picture in several sizes for the program Zoomorama.

## Sources

- Date: <https://zif.photo/>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Zoomify_ZIF), CC0
- <https://zif.photo/>
- <https://github.com/lovasoa/ZIF/blob/4a92223a255de390e5589888d816b46fe9e62138/SPECIFICATION.md>
