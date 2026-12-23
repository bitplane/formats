---
id: oil-openil
name: "OIL (OpenIL)"
also_known_as: []
kinds: ["raster"]
extensions: ["oil"]
mime_types: []
platforms: []
developers: []
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "OIL (OpenIL)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# OIL (OpenIL)

.oil is a raster image and animation file format associated with certain old versions of the open source image processing library first named OpenIL, then DevIL (Developer's Image Library).

The OIL format was new in OpenIL 2.1.0b (2000-12-29). The last version of the software to be named OpenIL was 2.1.4b. Around 2001-06 it was renamed DevIL, and the version number was reset to 1.1.1. The last version of DevIL to support the format was 1.1.8; support for it was removed in v1.1.9 (2001-11-02).

## How to recognise it

OIL files begin with bytes `4f 49 4c 00 71 3d 69 00`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| DevIL 1.1.8 (C, open source, 2001) | decodes the picture: the last version that supported it; old source, by the wiki |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: published spec; from the specification in the DevIL 1.1.8 documentation; no outside check claimed |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: published spec.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [DevIL 1.1.8](https://sourceforge.net/projects/openil/files/DevIL/1.1.8/)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) claims to support the format

## Documentation

- [DevIL Docs 1.1.8](https://sourceforge.net/projects/openil/files/DevIL%20Docs%20and%20Tutorials/1.1.8/) → ImageLib/docs/oil_spec/index.htm

### More links

- [DevIL](https://en.wikipedia.org/wiki/DevIL)
- [DevIL project at SourceForge](https://sourceforge.net/projects/openil/)
- [2001 archive of DevIL website](https://web.archive.org/web/20010925214354/<http://www.imagelib.org/)>

## Samples

- There are a few test files in the source distribution (ImageLib/testil/windowstest/resources/*.oil).

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/OIL_(OpenIL)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OIL_(OpenIL)), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Oil`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Oil)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 306
