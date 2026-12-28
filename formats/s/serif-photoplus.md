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
opened_by: "closed program only"
status: researched
needs: ["specification", "reverse engineering"]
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

| Program | What it does |
|---|---|
| Serif PhotoPlus (Windows, closed) | the original program, no longer made |
| Konvertor (Windows, closed) | reads it, by [its own list](https://www.logipole.com/formats-g-en.htm) |

No open program that reads the full picture was found. In the later kind, unpacking the ZIP file gives a flattened PNG and a preview JPEG.

## Documentation

No description of the layout was found.

- [User guide of PhotoPlus X3](https://archive.org/details/manualzilla-id-7155631) and [of X8](https://archive.org/details/manualzilla-id-5669237)

### More links

- [Serif PhotoPlus | Wikipedia](https://en.wikipedia.org/wiki/Serif_PhotoPlus)
- [Serif PhotoPlusX4 DVD](https://archive.org/details/dvdrom-photoplus-x4)
- [Serif PhotoPlus SE download](https://web.archive.org/web/20090527191614/http://www.freeserifsoftware.com/software/photoplus/default.asp)
- Affinity forum: [opening DrawPlus and PhotoPlus files](https://forum.affinity.serif.com/index.php?/topic/21473-open-drawplusphotoplus-files-and-export-to-smf/) and [Affinity does not read `.spp`](https://forum.affinity.serif.com/index.php?/topic/29606-affinity-does-not-read-or-understand-native-photoplus-spp-files/)

## Samples

In [a file format researcher's repository](https://github.com/thorsted/pronom-research-week/tree/fe8c1b4d785744833ed45f98ef28ffd7c3d66957/Serif/Samples/PhotoPlus):

- `PhotoPlusv6-Circles.Spp` and `PhotoPlusX2-Sample.Spp`, of the older kind
- `PhotoPlusX4-Circles.Spp` and `PhotoPlusX4-Sample.Spp`, of the later kind

## Original software

- [PhotoPlus 6](https://archive.org/details/serif-photo-plus-6) (1999), given away by Serif from 2005 on
- [PhotoPlus 7](https://archive.org/details/serif-photo-plus-7) (2001)
- [PhotoPlus X4](https://archive.org/details/dvdrom-photoplus-x4) (2010)
- [PhotoPlus X7](https://archive.org/details/serif-photo-plus-x-7-v-17.0.1.20)
- [PhotoPlus X8](https://archive.org/details/esdpk-hpx-8-photo-plus-x-8-en-us) (2015), the last version

None of them was opened for this page.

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
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
- [Sample files of PhotoPlus](https://github.com/thorsted/pronom-research-week/tree/fe8c1b4d785744833ed45f98ef28ffd7c3d66957/Serif/Samples/PhotoPlus): list of the files
