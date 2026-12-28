---
id: metatools-composite-file
name: "MetaTools composite file (CCmF)"
also_known_as: ["Kai's Power Tools", "KPT", "CCmF", "Resource Composite File", "Composite File Management System"]
kinds: ["document, catalogue or container"]
extensions: ["sfp", "shp", "brc"]
mime_types: []
platforms: []
developers: ["Kai Krause", "HSC Software", "MetaTools", "MetaCreations"]
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: "Kai's Power Tools"
  pronom: []
  wikidata: ["Q105850631"]
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "reverse engineering", "samples"]
---

# MetaTools composite file (CCmF)

A container that MetaTools, and later MetaCreations, used for the files of many of their programs. Among them are Kai's Power Tools (KPT), a set of plug-in filters for Photoshop started by Kai Krause in 1992, [Kai's Power Goo](../k/kai-s-power-goo.md) and [Bryce](../b/bryce-scene.md). It can hold pictures, 3D scenes or presets. Andrea Pessino wrote it in December 1995, says the text in the files.

## How to recognise it

Many files begin with this text:

`CCmF - Universal - Axiom - AGP - Composite File Management System (Universal) - Created by Andrea Pessino, December 1995 (vers. 5) - Copyright(c) 1995-96 by MetaTools, Inc. - Proudly made in the USA, land of the free, home of the brave.`

Later files have `CCmFile::kIdentify4` near the start instead. TrID found the text `Resource Composite File` too.

## Versions and variants

| Extension | What is inside | Source |
|---|---|---|
| `.goo` | [Kai's Power Goo](../k/kai-s-power-goo.md) pictures | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Kai%27s_Power_Tools) |
| `.br3`, `.br4`, `.br5`, `.obp` | [Bryce](../b/bryce-scene.md) scenes and presets | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Kai%27s_Power_Tools), [TrID](https://mark0.net/soft-trid-deflist.html) |
| `.brc` | not explained | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Kai%27s_Power_Tools) |
| `.sfp`, `.shp` | not explained | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Kai%27s_Power_Tools) |

The text names version 5 of the container. KPT itself had versions 3, 5, 6 and X ([Wikipedia](https://en.wikipedia.org/wiki/Kai%27s_Power_Tools)).

## What opens it

No open reader for the full picture was found.

## Documentation

- [A comment by Andrea Pessino](https://twitter.com/AndreaPessino/status/1216225936724520960), who wrote the container. It was not opened here.

## Samples

See the pages for Power Goo and Bryce.

## Original software

- [Kai's Power Tools 3 demo](https://archive.org/details/KPT3DEMO_zip), MetaTools, 1996
- [Final version for Corel Painter](https://www.paintshoppro.com/en/support/free-downloads.html)
- [Kai's Power Tools 3 for the Macintosh](https://archive.org/details/KPT3CD) (1995)
- [Kai's Power Tools 3.0.2 for Windows](https://archive.org/details/KPT302) (1996)
- [KPT 5](https://archive.org/details/kpt-5) (1998)

These three discs were not opened for this page.

## Related formats

- [Kai's Power Goo](../k/kai-s-power-goo.md)
- [Bryce scene](../b/bryce-scene.md)
- [Painter RIFF](../p/painter-riff.md): the format of another MetaCreations program

## Technical specification

Not known. A Bryce user writes in [Daz's forum](https://www.daz3d.com/forums/discussion/101551/ccmfile-kidentify4-and-obp-file-formats) that its layout is kept secret by the owner.

## Open questions and notes

None recorded yet.

## Sources

- Date: the text at the start of the files (December 1995), quoted in the ArchiveTeam wiki
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Kai%27s_Power_Tools), CC0
- <https://archive.org/details/KPT3DEMO_zip>
- [Daz 3D forum: CCmFile::kIdentify4 and .obp file formats](https://www.daz3d.com/forums/discussion/101551/ccmfile-kidentify4-and-obp-file-formats)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `CCmF / Resource Composite File`
