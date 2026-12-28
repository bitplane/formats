---
id: photosuite-project
name: "PhotoSuite Project"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["pzp", "pspd", "pssd", "dmsp", "pza", "ctf"]
mime_types: []
platforms: ["Windows"]
developers: ["MGI Software, Roxio, Corel"]
first_released: "~1998"
date_basis: "estimate, with a sourced limit of <=1999"
registry_ids:
  just_solve: "PhotoSuite Project"
  pronom: []
  wikidata: ["Q111395829"]
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# PhotoSuite Project

MGI PhotoSuite III is image processing software often bundled with digital cameras. (source: <https://web.archive.org/web/20000824081206fw_/http://www.mgisoft.com/photo/photosuite/whybuy.asp>) MGI sold the product to Roxio in 2001. (source: <https://www.cbc.ca/news/business/roxio-buys-mgi-software-for-51-7-million-1.276688>) DMSP is PhotoSuite’s native file format for edited photos and projects. (source: <https://help.corel.com/creator/nxt9/en/help/creator/PS_GettingStarted.088.3.html>)

## How to recognise it

All are Microsoft compound files, beginning `D0 CF 11 E0 A1 B1 1A E1`. TrID also expects an entry called `Catalog` in `.pzp` files and one starting `Contents` in `.dmsp` files. An album, `.pza`, has parts called `CONTENTS`, `ITEM` and `FILE` (TrID, from 5 files).

## Versions and variants

| Extension | Program | Source |
|---|---|---|
| `.pzp` | MGI PhotoSuite III and 4 | ArchiveTeam wiki |
| `.pspd` | Roxio PhotoSuite 5 and later | same |
| `.pssd` | a slide show of Roxio PhotoSuite 5; not seen | lists of file endings |
| `.dmsp` | Roxio PhotoSuite 7 and later; same structure as `.pspd` | same |

Roxio bought MGI's program in 2001. Corel's help pages still describe `.dmsp`: it keeps layers and lets changes be undone ([Corel](https://help.corel.com/creator/nxt9/en/help/creator/PS_GettingStarted.088.3.html)).

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| XnView | takes out the pictures stored inside `.pzp` files; doesn't draw the page |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | stored pictures only: hands back the first whole PNG inside the compound file; the page itself is not drawn |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [MGI PhotoSuite III with sample PZP files](https://archive.org/details/mgi-photo-suite-iii-family-edition-1999)
- [MGI PhotoSuite 4 with sample PZP files](https://archive.org/details/MGIPhotoSuite4.02001)
- [Roxio EMC 7 with DMSP files](https://archive.org/details/roxio-emc7-content)
- [Roxio PhotoSuite 5](https://archive.org/details/RoxioPhotoSuite52003): 102 `.pspd` files in the folder `Content` (cards, calendars, collages, frames), which can be fetched one by one from the disc image. Five were looked at: all begin with the bytes of a Compound File

## Original software

- [MGI PhotoSuite SE 1.06](https://archive.org/details/mgi_photosuite_se) (1999)
- [MGI PhotoSuite SE 1.1](https://archive.org/details/photosuite_202103) (2000) for the Macintosh
- [MGI PhotoSuite III SE](https://archive.org/details/photo-cam) (1999), a disc that came with a camera
- [MGI PhotoSuite 4.0](https://archive.org/details/MGIPhotoSuite4.02001) (2001) for 32-bit Windows, the full program
- [Roxio PhotoSuite 5](https://archive.org/details/RoxioPhotoSuite52003) (2003) for Windows, an image of the disc. The program was not run for this page
- [MGI PhotoSuite 8.06](https://winworldpc.com/product/photosuite) for Windows, at WinWorld

## Related formats

- MGI PhotoSuite III Slide Show File (.pzs)
- MGI PhotoSuite III Album File (.pza)
- MGI PhotoSuite 1.0/8.0 Album File (.ctf)
- [LivePix and Live Picture project](../l/livepix-lpi.md): a project file that MGI PhotoSuite used too

## Technical specification

What the ArchiveTeam wiki says:

### File Information

The PZP format was developed by MGI as a means to store MGI PhotoSuite III project files.

PZP files are in the [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) format. 
PSPD files are for Roxio version 5+ and are also in the [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) format.
DMSP files are for Roxio version 7+ and are also in the [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) format. Structure is the same as PSPD files.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PhotoSuite_Project>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PhotoSuite_Project), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 258
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/PhotoSuiteProject/PhotoSuiteProjectReader.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PhotoSuiteProject/PhotoSuiteProjectReader.cs)
- <https://archive.org/details/MGIPhotoSuite4.02001>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Roxio/MGI PhotoSuite Project)
- [TrID: Roxio/MGI PhotoSuite Album](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pza.trid.xml)
- [List of the files on the disc of Roxio PhotoSuite 5](https://archive.org/download/RoxioPhotoSuite52003/PhotoSuite5.iso/)
