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
status: researched
needs: []
---

# TkImg RAW

TkImg RAW format is a simple raster graphics file format associated with the TkImg open source graphics software.

## How to recognise it

The text `Magic=RAW` on the first line. Files without a header have no signature.

Names other tools give it: `TkImg RAW bitmap`.

## Versions and variants

There are two kinds: with a header of seven lines, and without a header.

## What opens it

| Program | What it does |
|---|---|
| TkImg (img::raw) | reads and writes both kinds; writes 8-bit pixels only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Described in the TkImg img-raw man page, e.g. <https://manpages.ubuntu.com/manpages/bionic/man3/img-raw.3tk.html>.

## Samples

- [dexvert samples: tkImgRAW](https://sembiance.com/fileFormatSamples/image/tkImgRAW/)

## Original software

- [TkImg](https://wiki.tcl-lang.org/page/Img), free software for Tcl/Tk

## Related formats

None known.

## Technical specification

The seven lines of the header are:

| Line | Values |
|---|---|
| `Magic` | `RAW` |
| `Width`, `Height` | in pixels |
| `NumChan` | 1 (gray) or 3 (colour) |
| `ByteOrder` | `Intel` or `Motorola` |
| `ScanOrder` | `TopDown` or `BottomUp` |
| `PixelType` | `float`, `short` or `byte` |

The pixels follow, without packing.

What the ArchiveTeam wiki says:

### Format details

A RAW file has an ASCII header with one item per line, followed by binary image data. The first line is "`Magic=RAW`".

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/TkImg_RAW>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TkImg_RAW), CC0
- [Ubuntu manual page: img-raw](https://manpages.ubuntu.com/manpages/bionic/man3/img-raw.3tk.html)
