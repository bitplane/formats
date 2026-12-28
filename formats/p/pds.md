---
id: pds
name: "PDS"
also_known_as: ["PDS3"]
kinds: ["scientific or geospatial"]
extensions: ["img", "imq", "lbl", "pds"]
mime_types: []
platforms: []
developers: ["National Aeronautics and Space Administration"]
first_released: "<=1988"
date_basis: "sourced limit: the oldest document that the Encyclopedia of Graphics File Formats names"
registry_ids:
  just_solve: "PDS"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pds", "pds3"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# PDS

PDS (Planetary Data System) is a file format used by NASA to store images and associated scientific data.

This article describes PDS through version 3. Refer to [PDS4](../p/pds4.md) for newer versions.

PDS is based on [ODL](https://fileformats.archiveteam.org/wiki/ODL_(NASA_Object_Description_Language)) format. A PDS document consists of a "label" section, and a binary data section. The sections may be combined into one file (which begins with the label), or stored in two separate files.

The image data may be compressed, in which case the file extension .imq is usually used.

## How to recognise it

PDS labels can be encoded in either a "FIXED_LENGTH" format or a "VARIABLE_LENGTH" format. FIXED_LENGTH format is text-only, and items usually end with a carriage-return + newline. VARIABLE_LENGTH format is mostly text, but contains binary data before each item, to indicate its length.

A PDS version 2 label begins with an item that looks like "... = SFDU_LABEL".

A PDS version 3 label begins with a "PDS_VERSION_ID = PDS3" item.

PDS label files can be used with file formats other than PDS, such as [VICAR](../v/vicar.md) or [JP2](../j/jp2.md).

Names other tools give it: `PDS image bitmap`, `PDS (JPL) image data`, `Planetary Data System :pds:`, `Detached PDS Label info (v3)`.

## Versions and variants

| Version | How the label begins | Source |
|---|---|---|
| 1 | `FILE_TYPE = IMAGE` in the example given | [Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/pds/egff.htm) |
| 2 | a line ending `= SFDU_LABEL`, or `PDS_VERSION_ID = PDS2` | same; [overview of 1995](http://www.textfiles.com/programming/FORMATS/pds_form.txt) |
| 3 | `PDS_VERSION_ID = PDS3` | ArchiveTeam wiki |
| 4 | a different format, see [PDS4](../p/pds4.md) | ArchiveTeam wiki |

The last edition of the version 3 standard is 3.8, dated 27 February 2009 ([PDS](https://pds.nasa.gov/datastandards/pds3/standards/)).

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads most picture layouts, with map position; no writing |
| pdsTransformTool | separate converter |
| XnView | named in its format list, depth unknown |
| imageAlchemy (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PDS3 Transform Tool](http://pds.nasa.gov/pds4/software/transform/current/) (Java binary)

## Documentation

- [PDS3 Standards Reference 3.8](https://pds.nasa.gov/datastandards/pds3/standards/), NASA, 2009
- [PDS File Format Summary](https://www.fileformat.info/format/pds/egff.htm), from the Encyclopedia of Graphics File Formats
- [Planetary Data System web site](http://pds.nasa.gov/)
- [PDS overview (1995)](http://www.textfiles.com/programming/FORMATS/pds_form.txt)

## Samples

- <http://pds-imaging.jpl.nasa.gov/data/messenger/MSGRMDS_1001/DATA/>
- <http://atmos.nmsu.edu/PDS/review/Jupiter/AMTN/JUPITER/RAW/>
- <http://pdsimage.wr.usgs.gov/Missions/Voyager/vg_0001/miranda/> (dead link, no archived copy found)
- <http://cd.textfiles.com/nasavop/> ...
- [dexvert samples: pds](https://sembiance.com/fileFormatSamples/image/pds/)
- [dexvert samples: pds3](https://sembiance.com/fileFormatSamples/image/pds3/)
- [0600R.IMG](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FPDS%2F0600R.IMG), [0600R.LBL](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FPDS%2F0600R.LBL), [C1636828.IMG](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FPDS%2FC1636828.IMG), [C1640212.IMG](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FPDS%2FC1640212.IMG), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

- [PDS4](../p/pds4.md)
- [VICAR](../v/vicar.md)
- [FITS](../f/flexible-image-transport-system.md)

## Technical specification

The label is text made of `NAME = VALUE` lines, ending with `END`. It gives the record length, the record at which the picture starts (`^IMAGE`), the number of lines and samples, and the bits per sample. The picture is plain binary data, in the same file after the label or in a file of its own. The standard's appendix I lists the compression methods.

## Open questions and notes

- The encyclopedia's oldest reference is a JPL document of 1988, so the format is at least that old.

## Sources

- Date, as a limit: [Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/pds/egff.htm)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PDS), CC0
- [gdal: `doc/source/drivers/raster/pds.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/pds.rst)
- [dexvert: `src/format/image/pds3.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pds3.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 349
- [dexvert: `src/format/image/pds.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pds.js)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
