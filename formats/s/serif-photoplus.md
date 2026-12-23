---
id: serif-photoplus
name: "Serif PhotoPlus"
also_known_as: []
kinds: ["raster"]
extensions: ["spp"]
mime_types: []
platforms: ["Windows"]
developers: ["Serif"]
first_released: "1999"
date_basis: "sourced"
registry_ids:
  just_solve: "Serif PhotoPlus"
  pronom: ["fmt/1517", "fmt/1518"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering", "samples"]
---

# Serif PhotoPlus

The picture format of PhotoPlus, a Windows paint program by Serif. PhotoPlus has been replaced by [Affinity Photo](../a/affinity.md), which cannot open these files.

## How to recognise it

| Version | Start of the file | Mark |
|---|---|---|
| 5 to X2 | `D0 CF 11 E0 A1 B1 1A E1` | an OLE2 file with a part named `SCFFPreview` |
| X3 and later | `50 4B 03 04` | a ZIP file with parts such as `Document.xml`, `Flattened.png` and `Preview.jpg` |

From PRONOM and TrID.

## Versions and variants

| Kind | Written by | PRONOM |
|---|---|---|
| OLE2 | versions 5 (1999) to X2 (2007) | [fmt/1517](https://pronom.nationalarchives.gov.uk/fmt/1517) |
| ZIP with XML | versions X3 (2009) to X8 (2015) | [fmt/1518](https://pronom.nationalarchives.gov.uk/fmt/1518) |

The years are from Wikipedia.

## What opens it

No open program that reads the full picture was found. In the later kind, unpacking the ZIP file gives a flattened PNG and a preview JPEG.

## Documentation

- Notes: PRONOM: OLE2 container for versions 5 to X2, ZIP with XML from X3; no pixel-level notes

### More links

- [Serif PhotoPlus | Wikipedia](https://en.wikipedia.org/wiki/Serif_PhotoPlus)
- [Serif PhotoPlusX4 DVD](https://archive.org/details/dvdrom-photoplus-x4)
- [Serif PhotoPlus SE download](https://web.archive.org/web/20090527191614/http://www.freeserifsoftware.com/software/photoplus/default.asp)
- [Sample Files](https://github.com/thorsted/pronom-research-week/tree/master/Serif/Samples/PhotoPlus)
- Affinity forum: [opening DrawPlus and PhotoPlus files](https://forum.affinity.serif.com/index.php?/topic/21473-open-drawplusphotoplus-files-and-export-to-smf/) and [Affinity does not read `.spp`](https://forum.affinity.serif.com/index.php?/topic/29606-affinity-does-not-read-or-understand-native-photoplus-spp-files/)

## Samples

None recorded yet.

## Original software

- PhotoPlus 6 (1999); Windows 32-bit; full program, freeware
- Serif PhotoPlus 6 (2005) on archive.org

## Related formats

- [Serif DrawPlus](../d/drawplus.md): a drawing program by the same maker

## Technical specification

What the ArchiveTeam wiki says:

### Format Information

Early versions to around 2007 are based on the [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) format. Similar to the other Serif titles such as [Serif PagePlus](https://fileformats.archiveteam.org/wiki/Serif_PagePlus) and [DrawPlus](../d/drawplus.md).

File format was changed around 2007 to an [XML](https://fileformats.archiveteam.org/wiki/XML) based format. <SerifXML>

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Serif_PhotoPlus>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Serif_PhotoPlus), CC0
- <https://pronom.nationalarchives.gov.uk/fmt/1517>
- <https://archive.org/details/serif-photo-plus-6>
- <https://en.wikipedia.org/wiki/Serif_PhotoPlus>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
