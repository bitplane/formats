---
id: screenshot-hack
name: "ScreenShot Hack"
also_known_as: []
kinds: ["raster"]
extensions: ["pdb"]
mime_types: []
platforms: ["Palm OS"]
developers: ["Linkesoft"]
first_released: "~2000"
date_basis: "estimate, with a sourced limit of <=2002"
registry_ids:
  just_solve: "ScreenShot Hack"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# ScreenShot Hack

ScreenShot Hack (also spelled ScreenShotHack; some versions are apparently just named ScreenShot) is a utility which makes screen shots on a Palm OS device

Some or all versions make use of an API (or something like that) supplied by an application called "Hack Master". ScreenShot Hack is one of a whole family of "Hack" programs.

ScreenShot Hack stores captured images in a file named ScreenShotDB.pdb, which is presumably the format supported by third-party utilities that support ScreenShot Hack format. This file is presumably a type of [Palm OS Database](https://fileformats.archiveteam.org/wiki/Palm_OS_Database) file, perhaps similar to the [TealPaint](../t/tealpaint.md) or [Palm Database ImageViewer](../p/palm-database-imageviewer.md) formats. ScreenShot Hack came with a Windows utility to convert the files to Windows-accessible formats.

## How to recognise it

A Palm OS database file named `ScreenShotDB.pdb`.

## Versions and variants

None recorded.

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- <http://linkesoft.com/screenshot/>
- <ftp://212.116.114.17:2121/pda/pda/p3/Collections/ScreenShot%20Hack%201.0/>
- [GraphicConverter 9](https://fileformats.archiveteam.org/wiki/GraphicConverter) (imports/exports various graphic formats including this one)

## Documentation

- [ScreenShot manual](https://linkesoft.com/screenshot/manual.html); it does not describe the file
- [Palm Review: ScreenShot Hack](http://www.geek.com/hwswrev/palmpilot/scrshothack.htm)

## Samples

None recorded yet.

## Original software

- ScreenShot Hack (2002); Palm OS; shareware
- [Copy of 2002](https://archive.org/details/tucows_34130_ScreenShot_Hack) at the Internet Archive
- The program itself converts its captures to BMP, GIF or JPEG on a memory card

## Related formats

- [TealPaint](../t/tealpaint.md) and [Palm Database ImageViewer](../p/palm-database-imageviewer.md): other pictures kept in Palm databases

## Technical specification

Not known.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://archive.org/details/tucows_34130_ScreenShot_Hack>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ScreenShot_Hack), CC0
- <https://archive.org/details/tucows_34130_ScreenShot_Hack>
- <https://linkesoft.com/screenshot/manual.html>
