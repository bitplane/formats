---
id: icn-fm-towns
name: "ICN (FM Towns)"
also_known_as: []
kinds: ["raster"]
extensions: ["icn"]
mime_types: []
platforms: ["FM Towns"]
developers: ["Fujitsu"]
first_released: "~1989"
date_basis: "sourced"
registry_ids:
  just_solve: "ICN (FM Towns)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fmTownsIcons"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# ICN (FM Towns)

ICN (FM Towns) refers to a set of icon image formats apparently associated with FM Towns computer systems.

Three formats have been identified -- see the Identification section below. The "ICNFILE" format seems to be the newest, and the most common.

More research is needed, e.g. to figure out the names and relationships of these formats.

## How to recognise it

One format starts with ASCII "`CRI-FUJI`".

Another starts with "`CRI-FJ2 `" (with a trailing space).

Another starts with "`ICNFILE`".

Names other tools give it: `Towns OS Icon (ICNFILE)`, `Towns OS Icon`, `deark: fmtowns_icn`.

## Versions and variants

Three kinds are known; see the signatures above.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: two layouts, with a standard set of colours that is not always right |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

CRI-FUJI:
- [FM Towns Free Software Collection 3](https://archive.org/details/FMTownsFreeSoftwareCollection3) → FREEWARE.BIN → gearware/next/next.icn
CRI-FJ2:
- [FM Towns Free Software Collection 3](https://archive.org/details/FMTownsFreeSoftwareCollection3) → FREEWARE.BIN → gearware/laycle/b_disk.lzh/ICN.ICN
ICNFILE:
- [FM Towns Free Software Collection 10](https://archive.org/details/fm-towns-free-software-collection-10) → .../*.icn (most such files)
- [dexvert samples: fmTownsIcons](https://sembiance.com/fileFormatSamples/image/fmTownsIcons/)

## Original software

- [FM Towns Free Software Collection 11](https://archive.org/details/fm-towns-free-software-collection-11), archive.org: `ICNDAT`, tools with source code

## Related formats

None recorded yet.

## Technical specification

From deark: the `ICNFILE` kind has lists of icons. Each icon has its width, height, number of colours and size, and the place of its pixels. In the two older kinds the byte order differs: `CRI-FJ2` is little-endian and `CRI-FUJI` is big-endian.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ICN_(FM_Towns)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ICN_(FM_Towns)), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
