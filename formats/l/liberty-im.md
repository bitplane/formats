---
id: liberty-im
name: "Liberty IM"
also_known_as: []
kinds: ["raster"]
extensions: ["im"]
mime_types: []
platforms: ["Windows", "IRIX"]
developers: ["Chyron", "Video Design Software"]
first_released: "<=1997"
date_basis: "sourced limit: the manual of October 1997, [Chyron](https://archive.org/details/manualzilla-id-5828918)"
registry_ids:
  just_solve: "Liberty IM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "versions", "specification", "samples", "original software", "reverse engineering"]
---

# Liberty IM

The picture file of Liberty, a paint and animation program for television work. Chyron made it and Video Design Software sold it later. It ran on Windows and on SGI workstations.

## How to recognise it

By the ending `.im`. Files of masks for "undo" have the ending `.se` since release 7.0.

## Versions and variants

The program came as Liberty 32 and Liberty 64. The first saves pictures with 8 bits for each of red, green, blue and alpha, the second with 16 bits. Each can open the files of the other.

Since release 7.0 of 31 August 1999 the Save button can write TIFF files instead. On Windows NT that is the normal setting, on SGI machines it is still `.im`.

## What opens it

| Program | What it does |
|---|---|
| Liberty (Windows, IRIX) | the program itself; reads and writes |
| reQuest (Video Design Software) | a plug-in for editing machines by Quantel; imports and exports Liberty `.im` files, says its [page of 2011](https://web.archive.org/web/20111205130210/http://videodesignsoftware.com/Products/reQuest.aspx) |

No reader with public source was found.

This comes from the makers' own documents. No files have been opened to test it.

## Documentation

No description of the bytes was found.

- [Liberty Artist's Manual](https://archive.org/details/manualzilla-id-5828918), Chyron, October 1997: opening and saving files is in chapter 4, with a table of the other formats that Liberty reads and writes
- [Liberty 32/64 Technical Reference Manual](https://archive.org/details/manualzilla-id-7451735), Chyron, November 2000: installing and setting up
- [Liberty 7.0 release notes](https://web.archive.org/web/20151028183130/http://031909e.netsolhost.com/Portals/0/Brochures/release7_0.pdf), 31 August 1999 (0.7 MB), archived in 2015
- [Liberty: product page](https://web.archive.org/web/20111104034512/http://videodesignsoftware.com/Products/Liberty.aspx) of Video Design Software, archived in 2011: version 8.6 for Windows

## Samples

None recorded yet.

## Original software

No copy was found.

## Related formats

- [Quantel VPB image](../q/quantel-vpb-image.md) and [Aurora SIM](../a/aurora-sim.md): two of the formats that Liberty can also read and write

## Technical specification

The layout is not known. The release notes say that these files are always compressed, and that the colours are always multiplied by alpha already ("pre-multiplied alpha").

A picture with separate layers goes into another kind of file, the "Layers" file.

## Open questions and notes

- Looked in TrID, XnView's list, Bio-Formats, deark, dexvert and the ArchiveTeam wiki. Only the wiki mentions it.
- The first year of the program was not found.

## Sources

- Date: [Liberty Artist's Manual](https://archive.org/details/manualzilla-id-5828918), October 1997
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Liberty_IM), CC0
- [Liberty 7.0 release notes](https://web.archive.org/web/20151028183130/http://031909e.netsolhost.com/Portals/0/Brochures/release7_0.pdf), 1999
- [Liberty 32/64 Technical Reference Manual](https://archive.org/details/manualzilla-id-7451735), 2000
- Video Design Software: [Liberty](https://web.archive.org/web/20111104034512/http://videodesignsoftware.com/Products/Liberty.aspx) and [reQuest](https://web.archive.org/web/20111205130210/http://videodesignsoftware.com/Products/reQuest.aspx), 2011
