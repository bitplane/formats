---
id: raster-master-raw
name: "Raster Master RAW"
also_known_as: []
kinds: ["raster"]
extensions: ["raw"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Nick Onoufriou", "Blueview Software"]
first_released: "<=1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Raster Master RAW"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples"]
---

# Raster Master RAW

Small pictures from Raster Master, a program for DOS and later Windows to draw icons and sprites for games. The format came with version 3.0.

## How to recognise it

It cannot be recognised by its contents. The extension is `.raw`.

## Versions and variants

Only one is known.

## What opens it

No open program that reads it was found, besides Raster Master itself, whose [source is public](https://github.com/RetroNick2020/raster-master-dos).

## Documentation

- [rmast50.zip](https://www.sac.sk/download/graph/rmast50.zip): the file `rm.doc` inside has a section "THE 'RAW' FORMAT". It is the manual of version 5.0 (1996)

## Samples

None recorded yet.

## Original software

- [Raster Master 3.5](https://archive.org/details/RM09_ZIP), DOS, 1993, on archive.org
- [3.6](http://cd.textfiles.com/svgold/CDR15/RMASTR36.ZIP), [3.7A](http://cd.textfiles.com/ems/emspro1/PASUTIL/RMAST37A.ZIP), [4.0](http://cd.textfiles.com/ems/emspro20/disk1/PASUTIL/RMAST40.ZIP) and [5.0](https://www.sac.sk/download/graph/rmast50.zip) for DOS
- [Raster Master for Windows](https://github.com/RetroNick2020/raster-master), with source

A right click on "Open" or "Save" changes the format.

## Related formats

- [Young Picasso](../y/young-picasso.md): from the same author
- [Raw bitmap](../r/raw-bitmap.md): a different thing in spite of the extension

## Technical specification

From the manual of version 5.0. It counts the bytes from 1.

| Bytes | Meaning |
| --- | --- |
| 1, 2 | width |
| 3, 4 | height |
| 5, 6 | number of colours; 0 means that there is no palette |
| from 7 | the palette, if there is one: red, green and blue of each colour, 0 to 63 |
| after it | the picture, row by row from the top left. Every dot takes one byte, no matter how many colours there are |

The manual doesn't say which of the two bytes of a number comes first.

Version 5.0 also uses this form to talk to other programs. It writes a file `RM$$.RAW` and starts a converter that is named in the text file `RM.FIL`, and it reads pictures back in the same way.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Raster_Master_RAW>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Raster_Master_RAW), CC0
- <https://archive.org/details/RM09_ZIP>
- `rm.doc` in [rmast50.zip](https://www.sac.sk/download/graph/rmast50.zip)
