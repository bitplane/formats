---
id: print-artist
name: "Print Artist"
also_known_as: ["Instant Artist"]
kinds: ["raster", "vector"]
extensions: ["gfx", "pa", "pra", "hcdx", "ban", "bc", "cal", "cer", "crf", "env", "gc", "lbl", "lth", "pc", "qot", "sgn", "dsy", "sbk", "gfs", "pts"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS"]
developers: ["The Pixellite Group", "Sierra", "Nova Development"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Print Artist"
  pronom: []
  wikidata: ["Q105857130"]
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "reverse engineering"]
---

# Print Artist

Print Artist (originally named Instant Artist) is a line of graphics/productivity software. This article is partly about its native .gfx format, and partly about the software, and its other formats.

## How to recognise it

| Kind | Start of the file |
|---|---|
| Up to version 6 | `F0 0D 03 00`, the same for clip art (`.gfx`) and for every sort of project |
| Versions 8 to 22 | `D0 CF 11 E0 A1 B1 1A E1`, a Microsoft compound file. The parts inside have random names, so they don't help |
| From version 23 on | XML text that begins with `<PADocumentRoot Version=` |

On the Mac, projects of version 4 have no extension but the type `PALH` and the creator `SOPA`. All this is from [Tyler Thorsted's article](https://preservation.tylerthorsted.com/2026/12/18/print-artist/); TrID has the first signature too, from 24 files.

## Versions and variants

| Program version | Date | How files are stored |
|---|---|---|
| 1.0 to about 6.0 | 1992-1999 | the maker's own layout, `F0 0D 03 00` |
| 8.0 to 22 | 1999-2007 | Microsoft compound file |
| 23 to 27 | 2010-2026 | XML |

A summary of the wiki's full table, further down this page. There seems to have been no version 7. Files of 4.0 and 4.5 have to be converted before version 6 can use them, so there are differences inside the first kind; they are not described.

## What opens it

| Program | What it does |
|---|---|
| Print Artist (Windows, closed) | the original program; version 27 is still sold by Nova Development. Whether it opens the oldest files was not found |

No open reader was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Some downloads of disk images of Instant Artist](http://trusted22.blogspot.com/2011/04/welcome-to-instant-artist_01.html)
- [Print Artist CD Edition](https://archive.org/details/Print_Artist_CD_Edition_The_Pixellite_Group_0040-031-0601A_1994) (1995)
- [Print Artist Classic 3.0](https://archive.org/details/printartist3classic) (1997)
- [Print Artist 4 for Windows](https://archive.org/details/PrintArtist4) (1999)
- [Print Artist 12.0 Special Edition](https://archive.org/details/PrintArtist12.0SpecialEdition2000) (2000)
- [Print Artist Craft Factory](https://archive.org/details/PrintArtistCraftFactory)

## Documentation

### More links

- [Sierra Print Artist](https://en.wikipedia.org/wiki/Sierra_Print_Artist)
- [Some info on Instant Artist](https://winworldpc.com/product/instant-artist-print)
- [The Sierra Chest:  Print Artist 4](http://sierrachest.com/index.php?a=games&id=413&title=print-artist-4&fld=general) → [Walkthrough](http://sierrachest.com/index.php?a=games&id=413&title=print-artist-4&fld=walkthrough)
- <https://www.printartist.com/>
- <https://preservation.tylerthorsted.com/2026/12/18/print-artist/>

## Samples

- [dexvert samples: printArtist](https://sembiance.com/fileFormatSamples/archive/printArtist/)
- [Print Artist bonus CD](https://archive.org/details/print-artist-bonus-cd-windows-1994) (1994) → `GRAPHICS`: 103 `.gfx` files
- [Print Artist for Epson](https://archive.org/details/sierra-print-artist-epson_202501) → `GFX`: 230 `.gfx` files of 1996
- [Print Artist Classic 3.0](https://archive.org/details/printartist3classic) (1997): 189 `.gfx` files
- [Print Artist 4, Italian](https://archive.org/details/PrintArtist4) (1997) → `GFX`: 93 `.gfx` files; `System/Data`: 23 `.qot` files

- [Tyler Thorsted's samples](https://github.com/thorsted/PRONOM_Research/tree/1da3769e7a1c3596b0746edbaa9e67a271b8fd28/Submissions/PrintArtist/Samples): 37 files, among them versions 1, 4 for the Mac, 4.5, 6, 8, 15, 21, 22, 23, 25 and 27, so all three kinds. `.gfs` and `.pts` are there too; his article says that the CardsPlus programs Gift Sets and Party Sets used the same format

## Original software

- [Instant Artist 1.0](https://archive.org/details/autodeskinstantartist10) (1992), DOS, by Autodesk; [another copy with two bonus disks](https://archive.org/details/autodesk-instant-artist-v-1.0-install-disk-2)
- [Print Artist 2.0 for DOS](https://archive.org/details/print-artist-2) (1994)
- [Print Artist 2.0 for Windows](https://archive.org/details/printartist2.0) (1995)
- [Print Artist 4.0](https://archive.org/details/print-artist-4) (1996) and [4.02 Gold](https://archive.org/details/print-artist-gold) (1998)
- [Print Artist 6, German](https://archive.org/details/cd1_20260314) (1999)
- [Print Artist 8, German](https://archive.org/details/print-artist-8), the first with compound files
- [Print Artist 12](https://archive.org/details/print-artist-12-sierra) (2000)
- [Print Artist Gold 21](https://archive.org/details/pagold-21) (2005)
- [Print Artist Platinum 23](https://archive.org/details/installation-dvd.-7z) (2010), the first with XML

None of them was opened for this page.

## Related formats

None known.

## Technical specification

The oldest kind is described only by examples, in [a file format researcher's article](https://preservation.tylerthorsted.com/2026/12/18/print-artist/).

What the ArchiveTeam wiki says:

### Formats

GFX is a library of clip art. WinWorld says that the clip art is made of vectors.

Many other file extensions have reportedly been used by Print Artist, including:
- .ban - banner
- .bc - business card
- .cal - calendar
- .cer - certificate
- .crf - craft
- .env - envelope
- .gc - greeting card
- .lbl - labels
- .lth - letterhead
- .pc - postcard
- .qot - quote
- .sgn - sign

### History

Instant Artist was developed by The Pixellite Group, and published by Autodesk around 1992. It was soon acquired by Maxis, and renamed Print Artist. In 1995, it was acquired by Sierra On-Line. As of 2019, it is maintained by Nova Development.

There were also educational offshoots, ca. 1998, named Print Artist Junior and Print Artist Craft Factory. The latter was apparently developed in partnership with Knowledge Adventure. These versions apparently use quite different file formats, based on [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) format, including a different .gfx format, .pa, .lyx, jpx.

| Year | Name | Version | Vendor | Extension | Platform | Type | Notes |
|---|---|---|---|---|---|---|---|
| 1992 | Instant Artist | 1.0 | AutoDesk | Multi | DOS | Binary |  |
| 1992 | Instant Artist | 1.0 | AutoDesk | Multi | Windows | Binary |  |
| 1994 | Instant Artist / Print Artist | 2.0 | Maxis | Multi | DOS | Binary |  |
| 1994 | Print Artist | 2.0 | Maxis | Multi | Windows | Binary |  |
| 1994 | Print Artist | 3.0 | Sierra | Multi | Windows | Binary |  |
| 1996 | Print Artist | 1500 | Sierra | Multi | Windows | Binary |  |
| 1997 | Print Artist | 4.0 | Sierra | Multi | Windows | Binary |  |
| 1998 | Print Artist | 4.0 | Sierra | Multi | Macintosh | Binary |  |
| 1998 | Print Artist Junior | 1.0 | Sierra | Multi | Windows | Binary |  |
| 1998 | Cards Plus |  | Sierra | Multi | Windows | Binary |  |
| 1998 | Print Artist Craft Factory | 1.0 | Sierra | Multi | Windows | Binary |  |
| 1999 | Print Artist | 6.0 | Sierra | Multi | Windows | Binary |  |
| 1999 | Print Artist | 8.0 | Sierra | pa | Windows | OLE |  |
| 2000 | Print Artist | 12 | Sierra | pa | Windows | OLE |  |
| 2001 | Print Artist | 15 | Sierra | pa | Windows | OLE | 2002 |
| 2001 | Disney Print Creations |  | Sierra |  |  |  |  |
| 2001 | Print Artist Disney Mickey & Friends | 1.0 | Sierra | dsy | Windows | OLE |  |
| 2002 | Print Artist | 18 | Sierra | pa | Windows | OLE | 2003 |
| 2005 | Print Artist | 21 | Sierra | pra | Windows | OLE |  |
| 2006 | Print Artist Craft & Party Maker | 21 | Creative HOME | pra | Windows | OLE |  |
| 2007 | Print Artist Express | 1.0 | Nova | pra | Windows | OLE |  |
| 2007 | Print Artist | 22 | Nova | pra | Windows | OLE |  |
| 2010 | Print Artist | 23 | Nova | pra | Windows | XML |  |
| 2012 | Print Artist | 24 | Nova | pra | Windows | XML |  |
| 2017 | Print Artist | 25 | Nova | pra | Windows | XML |  |
| 2026 | Print Artist | 27 | Nova | hcdx | Windows | XML |  |

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 949](https://github.com/Hawkynt/PNGCrushCS/issues/949)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Print_Artist>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Print_Artist), CC0
- <https://archive.org/details/print-artist-4>
- [WinWorld: Instant Artist/Print Artist](https://winworldpc.com/product/instant-artist-print)
- [TrID definition: Print / Instant Artist](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/g/gfx-pa.trid.xml)
- <https://preservation.tylerthorsted.com/2026/12/18/print-artist/>
