---
id: nikon-nrw
name: "Nikon NRW"
also_known_as: ["Nikon RAW 2"]
kinds: ["camera raw"]
extensions: ["nrw"]
mime_types: []
platforms: []
developers: ["Nikon"]
first_released: "2008"
date_basis: "sourced limit: the year of the camera"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# Nikon NRW

Raw photos from some of Nikon's compact cameras, beginning with the Coolpix P6000 in 2008.

## How to recognise it

It is a TIFF file, like [NEF](../n/nikon-nef.md). The extension is `.nrw`. LibRaw looks for the text `NRW ` in Nikon's own notes inside the file.

## Versions and variants

None are recorded. LibRaw names the Coolpix P6000, P7000, P7100, B700 and P1000 as cameras that write it.

## What opens it

| Program | What it does |
|---|---|
| LibRaw | decodes the pictures |
| ImageMagick | reads, with LibRaw or another program |
| ExifTool | reads and changes the notes, not the pixels |
| Windows, Mac OS X | with an extra package from the time of the P6000, according to Wikipedia |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from Nikon.

- [Nikon tags](https://exiftool.org/TagNames/Nikon.html), ExifTool
- [Wikipedia: Nikon Coolpix P6000](https://en.wikipedia.org/wiki/Nikon_Coolpix_P6000)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nikon NEF](../n/nikon-nef.md): the format of the larger cameras
- [TIFF](../t/tiff.md): the file around it

## Technical specification

A TIFF file with the raw data and Nikon's own notes. LibRaw reads the colour balance from a place of its own in these files, which differs between the P6000 and later cameras.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: <https://en.wikipedia.org/wiki/Nikon_Coolpix_P6000>
- [libraw](https://github.com/LibRaw/LibRaw)
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
- [LibRaw: `nikon.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/nikon.cpp)
- [ExifTool](https://exiftool.org/)
