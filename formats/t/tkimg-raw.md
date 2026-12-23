---
id: tkimg-raw
name: "TkImg RAW"
also_known_as: []
kinds: ["raster"]
extensions: ["raw"]
mime_types: []
platforms: []
developers: []
first_released: "2008"
date_basis: "sourced"
registry_ids:
  just_solve: "TkImg RAW"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["tkImgRAW"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# TkImg RAW

TkImg RAW format is a simple raster graphics file format associated with the TkImg open source graphics software.

## How to recognise it

Names other tools give it: `TkImg RAW bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| tkimgConvert | decodes the picture: open source; plain pixels with a short text header, or without one if the size is given |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [TkImg](https://wiki.tcl-lang.org/page/Img)

## Documentation

- Described in the TkImg img-raw man page, e.g. <https://manpages.ubuntu.com/manpages/bionic/man3/img-raw.3tk.html>.

## Samples

- [dexvert samples: tkImgRAW](https://sembiance.com/fileFormatSamples/image/tkImgRAW/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

A RAW file has an ASCII header with one item per line, followed by binary image data. The first line is "`Magic=RAW`".

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/TkImg_RAW>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TkImg_RAW), CC0
- `sources/p3/misc/tkimg_raw.html` (survey file; public link needed)
