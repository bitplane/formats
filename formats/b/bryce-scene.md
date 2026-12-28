---
id: bryce-scene
name: "Bryce scene"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["br3", "br4", "br5", "br6", "obp"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["MetaTools", "MetaCreations", "Corel", "Daz 3D"]
first_released: "1994"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["documentation", "specification", "reverse engineering"]
---

# Bryce scene

Three-dimensional landscapes and scenes from Bryce, a program first released for the Macintosh in 1994. Its makers were, in turn, MetaTools, MetaCreations, Corel and Daz 3D. The extension names the program version.

## How to recognise it

- Bryce 4 and 5: the text `CCmF - Universal - Axiom - AGP - Composite File Management System`, as in other [MetaTools composite files](../m/metatools-composite-file.md)
- Bryce 5.5 and later: 94 spaces, `CCmFile::kIdentify4`, more spaces and zeros, and then the text `Resource Composite File`. This comes from a user in Daz's forum. The ArchiveTeam wiki has seen the same mark in files of Bryce 3D
- Bryce 6: TrID found `Bryce_6.0_File` at the start of 3 files

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Bryce 1.0 | 1994 | Macintosh | [Wikipedia](https://en.wikipedia.org/wiki/Bryce_(software)) |
| Bryce 2.0 | 1996 | Windows followed in 1997 | [Wikipedia](https://en.wikipedia.org/wiki/Bryce_(software)) |
| Bryce 3D, `.br3` | 1997 | Animation | [Wikipedia](https://en.wikipedia.org/wiki/Bryce_(software)) |
| Bryce 4, `.br4` | 1999 | New kinds of sky and texture | [Wikipedia](https://en.wikipedia.org/wiki/Bryce_(software)) |
| Bryce 5, `.br5` | 2001 | Trees and metaballs | [Wikipedia](https://en.wikipedia.org/wiki/Bryce_(software)) |
| Bryce 5.5 | 2005 | New header | [Wikipedia](https://en.wikipedia.org/wiki/Bryce_(software)), [Daz forum](https://www.daz3d.com/forums/discussion/101551/ccmfile-kidentify4-and-obp-file-formats) |
| Bryce 6, `.br6` | October 2006 | Import of animations | [Wikipedia](https://en.wikipedia.org/wiki/Bryce_(software)) |
| Object presets, `.obp` | not found | Single objects | [TrID](https://mark0.net/soft-trid-deflist.html) |

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| Bryce | the original program; Bryce 3 and later open `.br3` files (FileInfo) |

## Documentation

None found.

## Samples

- [Bryce 3D samples (BR3)](https://archive.org/details/Bryce3DCD)
- [Bryce 4 sample (BR4)](https://archive.org/download/bryce4content/Bryce4_Content.iso/Artists%2FBill%20Munns%2FBryce%20Scene%2FPAGODAMA.BR4)
- [Bryce 5 sample (BR5)](https://web.archive.org/web/20061007080416/http://www.daz3d.com:80/support/tutorial/files/1646/CloudsLoop.zip)

## Original software

- [Bryce 3D CD-ROM](https://archive.org/details/Bryce3DCD), archive.org
- [Bryce 3D, demonstration](https://archive.org/details/Bryce3D_demo) (1997), for Windows

It was not opened for this page.

## Related formats

- [MetaTools composite file](../m/metatools-composite-file.md): the container
- [Kai's Power Goo](../k/kai-s-power-goo.md): another program's files in the same container

## Technical specification

Not known. A user in [Daz's forum](https://www.daz3d.com/forums/discussion/101551/ccmfile-kidentify4-and-obp-file-formats) writes that all presets except leaves use the same container, and that the owner keeps its layout secret.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Bryce_(software)>
- [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Kai%27s_Power_Tools), CC0
- [Daz 3D forum: CCmFile::kIdentify4 and .obp file formats](https://www.daz3d.com/forums/discussion/101551/ccmfile-kidentify4-and-obp-file-formats)
- [FileInfo: BR3](https://fileinfo.com/extension/br3)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Bryce 6 Scene`, `Bryce Object Presets`
