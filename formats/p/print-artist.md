---
id: print-artist
name: "Print Artist"
also_known_as: []
kinds: ["raster and vector"]
extensions: ["gfx", "pa", "pra"]
mime_types: []
platforms: []
developers: []
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Print Artist"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# Print Artist

Print Artist (originally named Instant Artist) is a line of graphics/productivity software. This article is partly about its native .gfx format, and partly about the software, and its other formats.

## How to recognise it

The GFX files we've examined all begin with bytes `f0 0d 03 00` (not counting the ones based on [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File)).

## Versions and variants

| Program version | Date | How files are stored |
|---|---|---|
| 1.0 to about 6.0 | 1992-1999 | the maker's own layout, `F0 0D 03 00` |
| 8.0 to 22 | 1999-2007 | Microsoft compound file |
| 23 to 27 | 2010-2026 | XML |

A summary of the wiki's full table, further down this page.

## What opens it

No open reader for the full picture was found.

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

## Original software

- Print Artist 4.0 (1996); Windows; full program
- Where: Print Artist Version 4.0 (PC) | Disc Dump and Scans on archive.org
- Best starting point available: a program that writes it

## Related formats

None known.

## Technical specification

The oldest kind is described only by examples, in [a file format researcher's article](https://preservation.tylerthorsted.com/2026/12/18/print-artist/).

What the ArchiveTeam wiki says:

### Formats

GFX is apparently a (vector based?) clip art library format, though it might have other uses.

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

- Other work: PNGCrushCS open issue #949 (Print Artist / Instant Artist graphic (GFX))

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Print_Artist>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Print_Artist), CC0
- <https://archive.org/details/print-artist-4>
- <https://preservation.tylerthorsted.com/2026/12/18/print-artist/>
