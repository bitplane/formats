---
id: png-plus
name: "PNG Plus"
also_known_as: []
kinds: ["raster"]
extensions: ["png"]
mime_types: ["image/png"]
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "~2005"
date_basis: "estimate, with a sourced limit of <=2006"
registry_ids:
  just_solve: "PNG Plus"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# PNG Plus

PNG Plus or Portable Network Graphics Plus (.png+) is a valid [PNG](../p/png.md) thumbnail file with a [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) sandwiched in between. PNG Plus replaced the native [MIX](https://fileformats.archiveteam.org/wiki/MIX_(Picture_It!)) used in Microsoft Picture It! and later Digital Image software. (source: <https://web.archive.org/web/20070308070021/http://support.microsoft.com/kb/896927>)

## How to recognise it

An ordinary PNG file with a `cpIp` chunk near the end.

## Versions and variants

No versions are recorded. It took the place of the older MIX format in Picture It! and Digital Image.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| any PNG reader | partial: flattened picture only |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Microsoft Digital Image Starter 2006](https://web.archive.org/web/20100222220057/http://download.microsoft.com/download/7/c/1/7c156099-eb1e-4046-9c38-b5eef806f0bc/DigitalImageStarter06.exe)

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- [Microsoft Digital Image Starter 2006](https://web.archive.org/web/20100222220057/http://download.microsoft.com/download/7/c/1/7c156099-eb1e-4046-9c38-b5eef806f0bc/DigitalImageStarter06.exe) (archived)

## Related formats

- [PNG](../p/png.md)
- [MIX](../m/mix-picture-it.md): the format it replaced

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### File Information

PNG Plus format is used to store layers, pages, and other edits. (source: <https://download.microsoft.com/download/e/a/b/eabffb07-599d-4df3-9aad-7cb5f432e813/PIPmanual_v9.pdf>) Opening outside of Microsoft Picture It! and Digital Image software will only render a thumbnail.

#### Format Information

PNG Plus files have a OLE container near the end of a PNG file in the cpIp chunk, but before the IEND chunk. (source: <https://github.com/corkami/pics/blob/master/binary/pngplus.png>)

## Open questions and notes

- an ordinary PNG with a private cpIp chunk holding an OLE compound file
- every PNG reader shows the flattened picture, the layers are what is unread

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PNG_Plus>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PNG_Plus), CC0
- <https://exiftool.org/forum/index.php?msg=83540>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PNG Plus)
