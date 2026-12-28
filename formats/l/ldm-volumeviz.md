---
id: ldm-volumeviz
name: "VolumeViz large volume data (LDM)"
also_known_as: ["Large Data Management", "LDA"]
kinds: ["scientific or geospatial"]
extensions: ["ldm", "lda", "fcp"]
mime_types: []
platforms: []
developers: ["VSG"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "platform", "samples", "specification", "original software", "MIME type"]
---

# VolumeViz large volume data (LDM)

Volume data, such as scans or seismic surveys, cut into tiles at several resolutions. Programs built with the VolumeViz part of Open Inventor use it to show volumes that are larger than the memory. A small XML file describes the volume, and a second file beside it holds the tiles.

## How to recognise it

The `.ldm` file is XML. Beside it stands a data file, normally with the same name and the ending `.dat`. No first bytes are recorded.

## Versions and variants

- Plain tiles
- Tiles packed with gzip, without loss
- Tiles packed with JPEG, with loss; only for 8-bit data with one value for each point
- An unfinished conversion has a third file, `.fcp`, that tells which tiles exist

## What opens it

| Program | What it does |
|---|---|
| Open Inventor with VolumeViz | a library for programmers, sold under licence: reads, writes and converts it |

## Documentation

- [`SoVRLdmFileReader`](https://developer.openinventor.com/refmans/latest/RefManCpp/class_so_v_r_ldm_file_reader.html): the order of the tiles
- [`SoConverter`](https://developer.openinventor.com/refmans/latest/RefManCpp/class_so_converter.html): the files, the size of tiles, the packing and the kinds of numbers
- [`SoVolumeData`](https://developer.openinventor.com/refmans/latest/RefManCpp/class_so_volume_data.html): the list of file endings that the library reads

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Open Inventor](../o/open-inventor.md)

## Technical specification

The tags of the XML file are not in the public reference. The [maker's reference](https://developer.openinventor.com/refmans/latest/RefManCpp/class_so_v_r_ldm_file_reader.html) explains the plan.

- The tiles form an octree. Tile 0 holds the whole volume at the lowest resolution.
- Tiles 1 to 8 are the eight parts of the volume at the next resolution, tiles 9 to 16 the parts of tile 1, and so on up to full resolution.
- A tile has the same number of points in each direction, a power of two. The usual size is 128 by 128 by 128.
- The points are whole numbers of 8, 16 or 32 bits, with or without sign, or floating-point numbers. RGBA colours and single bits are possible too.
- The numbers may have the high or the low byte first.
- The XML file also keeps the smallest and the largest value and the histogram.

## Open questions and notes

- The reference says that VSG defined the format. Open Inventor has belonged to several companies.

## Sources

- Date: no source
- [`SoVRLdmFileReader`](https://developer.openinventor.com/refmans/latest/RefManCpp/class_so_v_r_ldm_file_reader.html)
- [`SoConverter`](https://developer.openinventor.com/refmans/latest/RefManCpp/class_so_converter.html)
- [`SoVolumeData`](https://developer.openinventor.com/refmans/latest/RefManCpp/class_so_volume_data.html)
