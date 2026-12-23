---
id: synu
name: "Synu"
also_known_as: []
kinds: ["raster"]
extensions: ["synu", "syn"]
mime_types: []
platforms: []
developers: []
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Synu"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["synu"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# Synu

Synu format (or Synu object file, or Synthetic Universe Image) is a file format associated with the Synthetic Universe (SYNU) software developed by the San Diego Supercomputer Center (SDSC). It can contain bitmap images, among other things.

## How to recognise it

Names other tools give it: `Synu bitmap`, `Synthetic Universe :synu:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| imconv (SDSC) | decodes the picture: "synu: Synu image file" is on its list of formats |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [SDSC Image Tools](ftp://ftp.sdsc.edu/pub/sdsc/graphics/imtools/)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (untested)

## Documentation

- [imtools_v3.0.tar.gz](ftp://ftp.sdsc.edu/pub/sdsc/graphics/imtools/source/imtools_v3.0.tar.gz)
  - libim/imsynu.c - Has a comment with an overview of the format, and some details about the bitmap format.
  - man/libim/imsynu.3l

## Samples

- [dexvert samples: synu](https://sembiance.com/fileFormatSamples/image/synu/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Synu), CC0
- `sources/p3/misc/imtools.html` (survey file; public link needed) (mirrors.nic.funet.fi)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 435
