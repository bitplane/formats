---
id: bif-bylight
name: "BIF (byLight)"
also_known_as: []
kinds: ["raster"]
extensions: ["bif"]
mime_types: []
platforms: []
developers: []
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "BIF (byLight)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "PNGCrushCS only"
status: draft
needs: ["versions", "specification", "samples"]
---

# BIF (byLight)

BIF (byLight Image Format) is an image file format associated with 20/20 by byLight Technologies. 20/20 is a discontinued graphics application for image capturing, viewing, and annotation. It runs on 32-bit Windows, and was distributed mainly as adware.

20/20 was first released no later than 1998. BIF format was new in version 2.2, apparently released in 2000.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | unpacks the pictures inside: layout from: XnView's converter; a JPEG behind a 374-byte start; own claims: written files checked with XnView, IrfanView, ffmpeg |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (untested)
- 20/20
  - <https://www.ordi-netfr.com/2020.php> - Has a download link that might work

## Documentation

### More links

- [byLight website](https://web.archive.org/web/20040724081122/<http://www.hotfreeware.com/)> (from archive.org)
  - [20/20 website](https://web.archive.org/web/20040703082914/<http://www.hotfreeware.com/2020/2020.htm)> (from archive.org)
  - [20/20 Help information](https://web.archive.org/web/20040703083952/<http://www.hotfreeware.com/ftp/2020/2020doc.zip)> (from archive.org)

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

- Date: <http://fileformats.archiveteam.org/wiki/BIF_(byLight)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BIF_(byLight)), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/ByLight`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/ByLight)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 508
