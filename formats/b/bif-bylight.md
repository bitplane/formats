---
id: bif-bylight
name: "BIF (byLight)"
also_known_as: ["byLight Image Format"]
kinds: ["raster"]
extensions: ["bif"]
mime_types: []
platforms: ["Windows"]
developers: ["byLight Technologies"]
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "BIF (byLight)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "PNGCrushCS only"
status: researched
needs: ["versions", "samples", "original software"]
---

# BIF (byLight)

BIF (byLight Image Format) is an image file format associated with 20/20 by byLight Technologies. 20/20 is a discontinued graphics application for image capturing, viewing, and annotation. It runs on 32-bit Windows, and was distributed mainly as adware.

20/20 was first released no later than 1998. BIF format was new in version 2.2, apparently released in 2000.

## How to recognise it

The file starts `FA BA`, and the byte at offset 3 is `04`, in the 10 files TrID used. The extension is `.bif`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | unpacks the pictures inside: layout from: XnView's converter; a JPEG behind a 374-byte start; own claims: written files checked with XnView, IrfanView, ffmpeg |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- 20/20
  - <https://www.ordi-netfr.com/2020.php> - Has a download link that might work

## Documentation

- [byLight website](https://web.archive.org/web/20040724081122/http://www.hotfreeware.com/), archived copy
- [20/20 website](https://web.archive.org/web/20040703082914/http://www.hotfreeware.com/2020/2020.htm), archived copy
- [20/20 help](https://web.archive.org/web/20040703083952/http://www.hotfreeware.com/ftp/2020/2020doc.zip), archived copy

## Samples

None recorded yet.

## Original software

- 20/20 for Windows by byLight Technologies; version 2.2.7 reads and writes the format, says its [archived page](https://web.archive.org/web/20040703082914/http://www.hotfreeware.com/2020/2020.htm)

## Related formats

- [JPEG](../j/jpeg.md): what is inside
- [BIF (Image Alchemy)](../b/bif-image-alchemy.md): another format with the same extension

## Technical specification

From PNGCrushCS, which worked it out from XnView's behaviour; there is no other source. A record of 374 bytes comes first, and a complete JPEG file follows it. Of the record only the first two bytes are known.

## Open questions and notes

- PNGCrushCS writes that the maker's manual calls the format multi-page, but only one picture can be reached this way. Where notes and further pages are stored is not known.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/BIF_(byLight)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BIF_(byLight)), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/ByLight`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/ByLight)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 508
- [PNGCrushCS: `ByLightFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/ByLight/ByLightFile.cs)
- [20/20 website](https://web.archive.org/web/20040703082914/http://www.hotfreeware.com/2020/2020.htm), archived copy
- [TrID definitions](https://mark0.net/soft-trid-e.html): `byLight Image Format bitmap`
