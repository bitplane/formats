---
id: png-plus
name: "PNG Plus"
also_known_as: []
kinds: ["raster"]
extensions: ["png"]
mime_types: ["image/png"]
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=2002"
date_basis: "sourced limit: Picture It! 7 of 2002, from which there are sample files"
registry_ids:
  just_solve: "PNG Plus"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# PNG Plus

PNG Plus or Portable Network Graphics Plus (.png+) is a valid [PNG](../p/png.md) thumbnail file with a [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) sandwiched in between. PNG Plus replaced the native [MIX](https://fileformats.archiveteam.org/wiki/MIX_(Picture_It!)) used in Microsoft Picture It! and later Digital Image software. (source: <https://web.archive.org/web/20070308070021/http://support.microsoft.com/kb/896927>)

## How to recognise it

An ordinary PNG file with a `cpIp` chunk near the end.

## Versions and variants

No versions are recorded. It took the place of the older MIX format in Picture It! and Digital Image. [A user wrote in a newsgroup](https://groups.google.com/g/microsoft.public.digitalimaging/c/y3bDAGnDPTo) that this came with the version 2002 of Picture It!, and that it stayed the usual format until Digital Image 2006, the last one.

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

- [Tyler Thorsted's samples](https://github.com/thorsted/PRONOM_Research/tree/1da3769e7a1c3596b0746edbaa9e67a271b8fd28/Submissions/PNG%20Plus/Samples): eight files from Picture It! 7, 9 and 10 and Digital Image 10

## Original software

All for Windows:

- [Picture It! Photo Premium 7](https://archive.org/details/microsoft-picture-it-photo-premium-7-2002) (2002)
- [Digital Image Pro 9](https://archive.org/details/Microsoft_Digital_Image_Pro_9_Windows_2003_Eng) (2003)
- [Digital Image Suite 10, first disc](https://archive.org/details/X10-73277) and [second disc](https://archive.org/details/X10-73280) (2004)
- [Digital Image Starter Edition 2006](https://archive.org/details/MSDigitalImageTrial), a trial of 2005; also [from Microsoft](https://web.archive.org/web/20100222220057/http://download.microsoft.com/download/7/c/1/7c156099-eb1e-4046-9c38-b5eef806f0bc/DigitalImageStarter06.exe) (archived)

None of them was opened for this page.

## Related formats

- [PNG](../p/png.md)
- [MIX](../m/mix-picture-it.md): the format it replaced

## Technical specification

What the ArchiveTeam wiki says:

### File Information

PNG Plus format is used to store layers, pages, and other edits. (source: <https://download.microsoft.com/download/e/a/b/eabffb07-599d-4df3-9aad-7cb5f432e813/PIPmanual_v9.pdf>) Opening outside of Microsoft Picture It! and Digital Image software will only render a thumbnail.

#### Format Information

PNG Plus files have a OLE container near the end of a PNG file in the cpIp chunk, but before the IEND chunk. (source: <https://github.com/corkami/pics/blob/669facbb0b6a977f959ae6473b8346e98cf23f53/binary/pngplus.png>)

## Open questions and notes

- an ordinary PNG with a private cpIp chunk holding an OLE compound file
- every PNG reader shows the flattened picture, the layers are what is unread

## Sources

- Date: [Picture It! Photo Premium 7](https://archive.org/details/microsoft-picture-it-photo-premium-7-2002) and [Tyler Thorsted's samples](https://github.com/thorsted/PRONOM_Research/tree/1da3769e7a1c3596b0746edbaa9e67a271b8fd28/Submissions/PNG%20Plus/Samples)
- [ArchiveTeam wiki: PNG Plus](http://fileformats.archiveteam.org/wiki/PNG_Plus)
- [microsoft.public.digitalimaging](https://groups.google.com/g/microsoft.public.digitalimaging/c/y3bDAGnDPTo)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PNG_Plus), CC0
- <https://exiftool.org/forum/index.php?msg=83540>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PNG Plus)
