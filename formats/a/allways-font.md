---
id: allways-font
name: "Allways font"
also_known_as: ["AFL", "ASF"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["afl", "asf"]
mime_types: []
platforms: ["DOS"]
developers: ["Funk Software"]
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# Allways font

Font files of Allways, an add-in that gave Lotus 1-2-3 for DOS better looking printouts and showed them on the screen. For a time Lotus sold it together with 1-2-3.

## How to recognise it

By TrID's lists the files start with two letters and a version number, and have `(C) 1988 Funk Software, Inc.` at 16.

| Ending | What it is | Start | Files seen by TrID |
|---|---|---|---|
| `.afl` | font library | `FL` 01 00 | 4 |
| `.asf` | screen font | `FO` 01 00 | 8 |
| `.apf` | fonts of a printer | `PF` 0A 00 | 29 |
| `.apc` | cartridge of a printer | `PC` 0A 00 | 27 |
| `.apd` | driver of a printer | `PD` 0F 00 | 126 |
| `.asd` | driver of a screen | `SD` 01 00 | 15 |

Only the first two are graphics. The others are listed here because they come with them.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Allways (DOS, closed) | the add-in itself |

## Documentation

No description was found.

- [TrID's definition of the font library](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/a/afl-allways.trid.xml)
- [TrID's definition of the screen font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/a/asf-allways.trid.xml)
- [TrID's definition of the printer fonts](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/a/apf-allways.trid.xml)

## Samples

None recorded yet.

## Original software

- [Allways 1.0](https://winworldpc.com/product/allways/10) (1988) at WinWorld
- [Lotus 1-2-3 release 2.2](https://archive.org/details/lotus-1-2-3-release-2.2) (1989) at the Internet Archive, with Allways on some of its disk images

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Only the start of the files is known.

## Open questions and notes

- How the glyphs are stored
- Date: the year is the one in the copyright line of the files

## Sources

- [TrID's definition of the font library](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/a/afl-allways.trid.xml)
- [TrID's definition of the screen font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/a/asf-allways.trid.xml)
- [TrID's definition of the printer fonts](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/a/apf-allways.trid.xml)
