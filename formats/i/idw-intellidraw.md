---
id: idw-intellidraw
name: "IDW (IntelliDraw)"
also_known_as: []
kinds: ["vector"]
extensions: ["idw"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Aldus"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "IDW (IntelliDraw)"
  pronom: ["x-fmt/327"]
  wikidata: ["Q48912069"]
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "reverse engineering"]
---

# IDW (IntelliDraw)

Aldus IntelliDraw Drawing (.IDW) is a vector graphics format associated with Aldus IntelliDraw, a vector graphics application for Windows and Macintosh.

## How to recognise it

The IDW files included with the software start with bytes (hex) `06 69 46 70 53 77 02 77 05 78 00 78 00` (which contains ASCII "`iFpSw`" at offset 1), and end with ASCII "`C4`". More research is needed, as it seems unlikely that all of this can be relied on as a signature.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| IntelliDraw Vector Graphics | not given | [x-fmt/327](https://pronom.nationalarchives.gov.uk/x-fmt/327) |

## What opens it

| Program | What it does |
|---|---|
| Aldus IntelliDraw (Windows, Classic Mac OS; closed) | the program itself |

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Aldus IntelliDraw 2.0 for Windows](https://archive.org/details/disk-2_202104), at Internet Archive
- [Aldus IntelliDraw](https://winworldpc.com/product/intellidraw/10), at WinWorld
- [Aldus IntelliDraw 1.x](https://www.macintoshrepository.org/80608-aldus-intellidraw-1-x), at Macintosh Repository
- [Aldus IntelliDraw 2.0](https://www.macintoshrepository.org/364-aldus-intellidraw-2-0), at Macintosh Repository

## Documentation

### More links

- [Aldus IntelliDraw - Adobe Fandom Wiki article](https://adobe.fandom.com/wiki/Aldus_IntelliDraw)

## Samples

- On the disks of [IntelliDraw 2.0](https://archive.org/details/disk-2_202104), packed by the installer: files with the ending `.ID_`, such as `BASICDRW.ID_` in `DISK1.zip`
- In the collection [pronom-research](https://github.com/glepore70/pronom-research/tree/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/i/idw): [`PASTELS.IDW`](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/i/idw/PASTELS.IDW) (16,838 bytes), [`PICTFRM2.IDW`](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/i/idw/PICTFRM2.IDW) (19,308 bytes), [`FOLDEDCO.IDW`](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/i/idw/FOLDEDCO.IDW) (19,854 bytes), [`WALLTPLT.IDW`](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/i/idw/WALLTPLT.IDW) (21,481 bytes)

## Original software

- [Aldus IntelliDraw 2.0](https://archive.org/details/disk-2_202104) (1993), Windows, archive.org; writes the format
- [Aldus IntelliDraw 1.0](https://winworldpc.com/product/intellidraw/10), WinWorld

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/IDW_(IntelliDraw)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IDW_(IntelliDraw)), CC0
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Aldus IntelliDraw Drawing)
- File list of the disks of [IntelliDraw 2.0](https://archive.org/details/disk-2_202104)
