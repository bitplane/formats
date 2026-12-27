---
id: quantel-vpb-image
name: "Quantel VPB image"
also_known_as: []
kinds: ["raster"]
extensions: ["vpb"]
mime_types: ["image/vpb"]
platforms: []
developers: ["Quantel"]
first_released: "<=1999"
date_basis: "sourced limit: the release notes of Liberty 7.0, August 1999, [Chyron](https://web.archive.org/web/20151028183130/http://031909e.netsolhost.com/Portals/0/Brochures/release7_0.pdf)"
registry_ids:
  just_solve: "Quantel VPB image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "documentation", "specification", "samples", "reverse engineering", "original software"]
---

# Quantel VPB image

The picture file of the graphics machines by the British company Quantel, such as the Paintbox of 1981, a paint system for television.

## How to recognise it

Not known. The extension is `.vpb`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Liberty 7.0 (Chyron, 1999; Windows NT, IRIX) | shows the small picture inside, opens and saves the files, says its [release notes](https://web.archive.org/web/20151028183130/http://031909e.netsolhost.com/Portals/0/Brochures/release7_0.pdf) |
| reQuest (Video Design Software) | a plug-in for Quantel's own editing programs QEdit, QEffects and QUtility; imports and exports "Quantel (vpb)", says its [page of 2011](https://web.archive.org/web/20111205130210/http://videodesignsoftware.com/Products/reQuest.aspx) |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description of the bytes was found.

- [Liberty 7.0 release notes](https://web.archive.org/web/20151028183130/http://031909e.netsolhost.com/Portals/0/Brochures/release7_0.pdf), Chyron, 31 August 1999, item 29: says what such a file contains
- [Wikipedia: Quantel](https://en.wikipedia.org/wiki/Quantel): the company for television graphics

## Samples

None recorded yet.

## Original software

The programs of the Quantel machines. No copy was found.

## Related formats

- [Liberty IM](../l/liberty-im.md): the picture file of a program that reads and writes VPB files

## Technical specification

The layout is not known. Chyron describes the file as "containing a header and YUV data with optional key channel and thumbnail". The key channel says how transparent the picture is.

## Open questions and notes

- The ArchiveTeam wiki says that the format belongs to Quantel, a maker of lasers. That is a different company. Chyron's release notes name the Paintbox, so the format is from the television company.
- PNGCrushCS has a reader with this name. No source was found for the header it expects (`QVPB`), so it is not counted as a reader here.

## Sources

- Date: [Liberty 7.0 release notes](https://web.archive.org/web/20151028183130/http://031909e.netsolhost.com/Portals/0/Brochures/release7_0.pdf)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Quantel_VPB_image), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 381
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/QuantelVpb`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/QuantelVpb)
- <https://en.wikipedia.org/wiki/Quantel>
- [reQuest: product page](https://web.archive.org/web/20111205130210/http://videodesignsoftware.com/Products/reQuest.aspx), 2011
