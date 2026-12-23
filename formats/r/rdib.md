---
id: rdib
name: "RDIB"
also_known_as: ["RIFF DIB"]
kinds: ["raster"]
extensions: ["rdi", "dib"]
mime_types: []
platforms: []
developers: ["Microsoft", "IBM"]
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "RDIB"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# RDIB

A [BMP](../b/bmp.md) picture inside a RIFF file, the kind of container that Microsoft and IBM published in 1991 and that sound files (WAV) use.

## How to recognise it

Begins with `RIFF`, four bytes of length, and `RDIB`. The extensions are `.rdi` and `.dib`.

## Versions and variants

| Kind | What is inside | Source |
|---|---|---|
| simple | an ordinary BMP file | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RDIB) |
| extended | more parts, among them one called `bmhd` | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RDIB), [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/riff.c) |

## What opens it

| Program | What it does |
|---|---|
| deark | takes out the BMP of the simple kind; its source says that the extended kind is not supported |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The format is part of the RIFF specification of Microsoft and IBM. [Wikipedia has a page on RIFF](https://en.wikipedia.org/wiki/Resource_Interchange_File_Format).

## Samples

- [dexvert samples: riffRDIB](https://sembiance.com/fileFormatSamples/archive/riffRDIB/)

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md): what is inside

## Technical specification

RIFF is made of blocks with four letters and a length (4 bytes, little-endian). The block `data` has the BMP file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/RDIB>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RDIB), CC0
- [deark: `modules/riff.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/riff.c)
- <https://en.wikipedia.org/wiki/Resource_Interchange_File_Format>
