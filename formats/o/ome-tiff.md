---
id: ome-tiff
name: "OME-TIFF"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ome.tiff"]
mime_types: []
platforms: []
developers: ["Open Microscopy Environment"]
first_released: "2005"
date_basis: "sourced"
registry_ids:
  just_solve: "OME-TIFF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: []
---

# OME-TIFF

A TIFF file for microscope pictures, with a description in OME-XML inside. The description says what each picture in the file is: which depth, time and colour, and how it was taken. It comes from the Open Microscopy Environment (OME), a group that makes open tools for microscopy.

## How to recognise it

The usual extensions are `.ome.tif` and `.ome.tiff`. Files in [BigTIFF](../b/bigtiff.md) may also use `.ome.tf2`, `.ome.tf8` or `.ome.btf`. The file is an ordinary TIFF file whose first picture has OME-XML text in the tag ImageDescription (270).

## Versions and variants

The layout has stayed the same, and the OME-XML inside has versions. See [OME-XML](../o/ome-xml.md).

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java) | the owner's own library; reads and writes |
| Pillow, ImageMagick, image-rs | open it as an ordinary TIFF file and may ignore the description |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OME-TIFF specification](https://ome-model.readthedocs.io/en/stable/ome-tiff/specification.html), OME
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)

## Samples

Some sample [OME-TIFF files](http://www.openmicroscopy.org/site/support/ome-model/ome-tiff/data.html) ([archived copy](https://web.archive.org/web/20170626225745/http://www.openmicroscopy.org/site/support/ome-model/ome-tiff/data.html)) are available.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md), [BigTIFF](../b/bigtiff.md): the file itself
- [OME-XML](../o/ome-xml.md): the description inside
- [OME-Zarr](../o/ome-zarr-ngff.md): a newer format from the same group

## Technical specification

The description must be UTF-8 text. Its `TiffData` parts say which picture in the TIFF file belongs to which depth, colour and time. The pixels are stored as in any TIFF file. One set of pictures may be spread over several files.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Open_Microscopy_Environment>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OME-TIFF), CC0
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- <https://ome-model.readthedocs.io/en/stable/ome-tiff/specification.html>
