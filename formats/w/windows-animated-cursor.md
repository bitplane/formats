---
id: windows-animated-cursor
name: "Windows Animated Cursor"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["ani"]
mime_types: ["application/x-navi-animation"]
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Windows Animated Cursor"
  pronom: ["fmt/386"]
  wikidata: []
  loc: []
  dexvert: ["ani"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Windows Animated Cursor

Windows Animated Cursor Format (ANI) is an animated image format, mostly used for cursors (mouse pointer graphics) on Microsoft Windows.

## How to recognise it

Files begin with `'R' 'I' 'F' 'F' ?? ?? ?? ?? 'A' 'C' 'O' 'N'`.

Names other tools give it: `Windows Animated Cursor`, `Generic RIFF file ACON`, `deark: riff (Windows animated cursor)`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Microsoft Animated Cursor Format | not given | [fmt/386](https://pronom.nationalarchives.gov.uk/fmt/386) |

## What opens it

| Program | What it does |
|---|---|
| gdk-pixbuf (C, open source) | decodes the picture: animated cursor loader; abydos notes it lacks some variants |
| abydos (C, open source) | decodes the picture: listed as supported |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: not stated; own claims: written files checked with XnView, IrfanView |
| XnView | named in its format list, depth unknown |
| deark | stored pictures only |

PNGCrushCS says its layout came from: not stated.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [deark](https://entropymine.com/deark/)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Inkscape](https://inkscape.org/)
- [IrfanView](http://www.irfanview.com/)

## Documentation

### More links

- [GFF Format Summary: Microsoft RIFF](https://web.archive.org/web/20130530192915/<http://oreilly.com/www/centers/gff/formats/micriff)> (from archive.org)
- [Wikipedia article](https://en.wikipedia.org/wiki/ANI_%2528file_format%2529)

## Samples

- <http://cd.textfiles.com/desktopworks/CURSORS/>
- <http://www.anicursor.com/diercur.html>
- <http://www.angelfire.com/my/plinth/cursors.html>
- [dexvert samples: ani](https://sembiance.com/fileFormatSamples/image/ani/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

ANI files use the [RIFF](https://fileformats.archiveteam.org/wiki/RIFF) container format. Individual frames can be encoded in [ICO](../i/ico.md) format, [CUR](../c/cur.md) format, or a "raw pixel data" format that does not seem to be fully documented.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/ANI_(file_format)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Windows_Animated_Cursor), CC0
- `sources/p3/ioani.c` (survey file; public link needed)
- [abydos' format list](http://snisurset.net/code/abydos/)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Ani`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Ani)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 475
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 33
