---
id: ability-graphic
name: "Ability graphic"
also_known_as: ["XGR"]
kinds: ["vector"]
extensions: ["xgr"]
mime_types: []
platforms: ["DOS"]
developers: ["Migent", "Xanaro"]
first_released: "<=1986"
date_basis: "sourced limit: Ability 1.2"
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

# Ability graphic

Charts of Ability, an early office suite for DOS with a word processor, a spreadsheet, a database, graphs and slide shows. Xanaro sold it first, then Migent, later as Ability Plus.

## How to recognise it

The file starts with `--HDR1.0-- `, and ` GR;` stands at 13, by TrID's list. In the files that TrID saw, the first line is `--HDR1.0-- 34 GR;`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Ability, Ability Plus (DOS, closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/x/xgr-ability.trid.xml), from 4 files
- [WinWorld](https://winworldpc.com/product/ability): the history of the program

## Samples

None recorded yet.

## Original software

- [Ability 1.2](https://winworldpc.com/product/ability) (1986) at WinWorld
- [Xanaro Ability, trial version](https://archive.org/details/xanaro-ability-demo-360k) (1985) at the Internet Archive
- [Migent Ability Plus 1.0](https://archive.org/details/migent-ability-plus) (1987, British edition) at the Internet Archive

They were not opened for this page.

## Related formats

- [Ability Office PhotoPaint](../a/ability-office-photopaint.md): a picture of the much later Ability Office for Windows

## Technical specification

At least the start is text. TrID's list names these words, which look like the settings of a graph: `LIMITLEFT`, `LIMITRIGHT`, `LIMITTOP`, `LIMITBOT`, `PGWIDTH`, `PGBOTTOM`, `BORDER`, `CURLINE` and `SERIE1`. A text editor should show the rest. No file was seen.

## Open questions and notes

None recorded yet.

## Sources

- Date: [WinWorld](https://winworldpc.com/product/ability), which dates version 1.2 to 1986. It says that the first release was in 1984
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/x/xgr-ability.trid.xml)
