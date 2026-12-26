---
id: energraphics-chart
name: "EnerGraphics chart"
also_known_as: ["ENG", "CTL", "GED", "SPF"]
kinds: ["vector"]
extensions: ["eng", "ctl", "ged", "spf"]
mime_types: []
platforms: ["DOS"]
developers: ["Enertronics Research"]
first_released: "<=1985"
date_basis: "sourced limit: the copy at the Internet Archive"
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

# EnerGraphics chart

Files of EnerGraphics, a program of the 1980s for business charts, drawings and slide shows on the IBM PC.

## How to recognise it

All three known kinds have their name in clear text near the start, by TrID's lists.

| Ending | What it is | Start |
|---|---|---|
| `.eng` | chart | `<E` at the start, `G` at 5, ` file-` at 17 |
| `.ctl` | several charts merged | `<ENERGRAPHICS CTL FILE - v` |
| `.ged` | drawing of the graphic editor | `<ENERGRAPHICS GED FILE - V` |

Lists of file endings also name `.spf` for a slide presentation. No file of that kind was found.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| EnerGraphics (DOS, closed) | the program itself |

## Documentation

WinWorld has a manual of version 2 beside the program. It was not opened for this page.

- [TrID's definition of the chart](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/eng-eg.trid.xml), from 7 files
- [TrID's definition of the merged charts](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/ctl-eg.trid.xml), from 3 files
- [TrID's definition of the drawing](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/g/ged-eg.trid.xml), from 5 files

## Samples

None recorded yet.

## Original software

- [EnerGraphics](https://winworldpc.com/product/energraphics) (version 2, 1988) at WinWorld, with a manual
- [EnerGraphics](https://archive.org/details/ENERGRAPHICS) (1985) at the Internet Archive

The programs were not run.

## Related formats

None known.

## Technical specification

The chart is at least partly text. By TrID's list its files have headings such as `CHART TYPE`, `CHART LOCATION--X1`, `TITLE LINES`, `X-AXIS LABELS`, `HORIZONTAL LABEL`, `LEGEND ENTRIES`, `PIE THICKNESS`, `OF DATA GROUPS` and `DESCRIPTION LINES`. What stands behind them is not described.

The copy at the Internet Archive has sets of symbols, `SYM*.TMP`, made of drawing records. Numbers have the low byte first.

| Position | Size | Meaning |
|---|---|---|
| 0 | 1 | number of symbols, 30 to 38 in these files |
| 1 | 3 each | for every symbol, its letter and the size of its record, 2 bytes |
| 121 | | the records, one after another to the end of the file. The table before them is filled up to this place |

This holds for all 15 sets of that copy. What the bytes of a record mean is not known; each starts with 04 03 00.

## Open questions and notes

- The records of the symbols, and the fonts `FONT1.DAT` to `FONT4.DAT`
- A chart to look at. The disks above were made for use, and no chart was seen on the one that was opened

## Sources

- Date: [EnerGraphics](https://archive.org/details/ENERGRAPHICS), dated 1985
- [TrID's definition of the chart](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/eng-eg.trid.xml)
- [TrID's definition of the merged charts](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/ctl-eg.trid.xml)
- [TrID's definition of the drawing](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/g/ged-eg.trid.xml)
