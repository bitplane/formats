---
id: sda-staroffice
name: "SDA (StarOffice)"
also_known_as: []
kinds: ["vector"]
extensions: ["sda"]
mime_types: ["application/vnd.stardivision.draw", "application/x-stardraw"]
platforms: []
developers: ["Star Division, later Sun Microsystems"]
first_released: "~1995"
date_basis: "estimate, with a sourced limit of >=1985"
registry_ids:
  just_solve: "SDA (StarOffice)"
  pronom: ["fmt/810", "fmt/811", "x-fmt/401"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# SDA (StarOffice)

SDA (StarOffice Draw, StarDraw) is the native vector graphics format of the StarOffice office suite, version 5.x and earlier. It is the predecessor of [SXD](../s/sxd.md). Refer to [StarOffice binary formats](https://fileformats.archiveteam.org/wiki/StarOffice_binary_formats) for more information.

## How to recognise it

There is contradictory information about the Draw file extension used by StarOffice versions 3 and 4. Some sources say it is .sdd, even though that conflicts with [StarOffice Impress](https://fileformats.archiveteam.org/wiki/SDD_(StarOffice)). Others say it is .sda, which seems more plausible.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| StarOffice Draw | 3.x | [fmt/810](https://pronom.nationalarchives.gov.uk/fmt/810) |
| StarOffice Draw | 4.x | [fmt/811](https://pronom.nationalarchives.gov.uk/fmt/811) |
| StarOffice Draw | 5.x | [x-fmt/401](https://pronom.nationalarchives.gov.uk/x-fmt/401) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| libstaroffice, used by LibreOffice Draw | reads basic shapes, bitmaps and some formatting; its authors call it incomplete |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None from the maker. [libstaroffice](https://github.com/fosnola/libstaroffice) is open source.

## Samples

- [dexvert samples: starOfficeDraw](https://sembiance.com/fileFormatSamples/document/starOfficeDraw/)

## Original software

- StarOffice 5.1 (1999); Windows; full program
- StarOffice 5.1 (1999) and the StarOffice 8 trial on archive.org
- [StarDraw](https://winworldpc.com/product/stardraw) at WinWorld, the older program that was sold on its own

## Related formats

- [SXD](../s/sxd.md): the format that replaced it
- [StarDraw 1 drawing](stardraw-1-drawing.md): the older format

## Technical specification

Not described in any document found. libstaroffice's source shows how to read the basic shapes.

What the ArchiveTeam wiki says:

### Disambiguation

StarOffice StarDraw is not to be confused with the unrelated software from Stardraw.com (see [StarDraw](https://en.wikipedia.org/wiki/StarDraw)).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/StarOffice>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SDA_(StarOffice)), CC0
- <https://raw.githubusercontent.com/fosnola/libstaroffice/master/README>
- <https://archive.org/details/cdpcw-9911-b>
