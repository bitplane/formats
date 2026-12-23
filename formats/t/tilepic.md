---
id: tilepic
name: "TilePic"
also_known_as: []
kinds: ["raster"]
extensions: ["tjp"]
mime_types: []
platforms: []
developers: []
first_released: "~1999"
date_basis: "sourced"
registry_ids:
  just_solve: "TilePic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "PNGCrushCS only"
status: draft
needs: ["versions", "samples"]
---

# TilePic

TilePic is a file format, and associated software, developed by the Berkeley Digital Library Project. It is a relatively simple container format for tiled graphics. The tiles can have arbitrary image formats. There is apparently a portable way to use it with [JPEG](../j/jpeg.md) format.

The format (or a profile of it) is sometimes called Tiled JPEG File.

## How to recognise it

Files begin with bytes `'T' 'P' 'C' 0x0a`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: published spec; written from the format's manual page; own claims: written files checked with XnView, IrfanView, ffmpeg |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: published spec.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [TilePic reader](https://sourceforge.net/projects/tilepicreader/)

The original TilePic software is open source, but we have not been able to locate a copy of it. It was once available at <ftp://elib.cs.berkeley.edu/pub/gis/tilepic.tar.gz>.
- [Archive of the TilePic software web page](https://web.archive.org/web/20070822201638/<http://elib.cs.berkeley.edu/tilepic/download.html)>

## Documentation

- [tilepic file format man page](https://web.archive.org/web/20070503035834/<http://elib.cs.berkeley.edu/tilepic/tilepic.5.html)> (from archive.org)

- Specification: <https://web.archive.org/web/20070503035834/http://elib.cs.berkeley.edu/tilepic/tilepic.5.html>
- Notes: tilepic(5) manual page

### More links

- [Archive of TilePic website](https://web.archive.org/web/20070819041839/<http://elib.cs.berkeley.edu/tilepic/)>
- [TilePic: a file format for tiled hierarchical data](https://www.researchgate.net/publication/220924208_TilePic_a_file_format_for_tiled_hierarchical_data) - ResearchGate page about a paper about the format

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/TilePic>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TilePic), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/TilePic`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/TilePic)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 444
- <https://web.archive.org/web/20070503035834/http://elib.cs.berkeley.edu/tilepic/tilepic.5.html>
