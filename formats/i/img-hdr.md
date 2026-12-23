---
id: img-hdr
name: "IMG/HDR"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["img", "hdr"]
mime_types: []
platforms: []
developers: []
first_released: "~1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "IMG/HDR"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "samples"]
---

# IMG/HDR

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | decodes the picture: its source reads the pixels; a few data types refused |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [NiBabel](https://github.com/nipy/nibabel), a Python library for neuroimaging file I/O, supports Analyze.
- [SPM](http://www.fil.ion.ucl.ac.uk/spm/), a Matlab-based neuroimaging analysis package, also has excellent support.

## Documentation

- [The Analyze 7.5 File Format](http://www.analyzedirect.com/support/11.0Documents/AD-AnalyzeImage75-File-Format.pdf)

### More links

- [Analyze 7.5 description](http://rocfy.com/Protocol/Amira/doc/hximio/HxFileFormat_Analyze75.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### General description

Essentially a two-file implementation of [NII](https://fileformats.archiveteam.org/wiki/NII) with data and metadata contained in IMG and HDR files respectively, the Analyze file format is one of the oldest neuroimaging file formats in use. Like NIfTI, Analyze is a format for multi-dimensional voxel (pixels with a depth dimension) data. Unlike NIfTI, there are [several different flavors](http://www.grahamwideman.com/gw/brain/analyze/formatdoc.htm) of Analyze data, which require different interpretation of the header fields.

The format is also known as Analyze 7.5. See also its successor, [Analyze AVW](../a/analyze-avw.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IMG/HDR), CC0
- `sources/p3/bf/AnalyzeReader.java` (survey file; public link needed) (github.com/ome/bioformats)
