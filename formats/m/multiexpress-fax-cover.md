---
id: multiexpress-fax-cover
name: "MultiExpress fax cover"
also_known_as: ["CVR", "MIN"]
kinds: ["vector"]
extensions: ["cvr", "min"]
mime_types: []
platforms: ["Windows"]
developers: ["Multi-Tech Systems"]
first_released: "<=1995"
date_basis: "sourced limit: version 3.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# MultiExpress fax cover

Cover pages for faxes, and small previews of them, from MultiExpress Data and Fax, a Windows program by Multi-Tech Systems that sends and receives faxes and also works as a terminal.

## How to recognise it

| Ending | What it is | Start, by TrID's list |
|---|---|---|
| `.cvr` | cover page | `MT` |
| `.min` | small picture of a cover | 05 22 01 90 00 A0 00 (hexadecimal) |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| MultiExpress Data and Fax (Windows, closed) | the program itself; it has a tool for drawing cover pages |

## Documentation

No description was found.

- [TrID's definition of the cover](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cvr-medf.trid.xml), from 4 files
- [TrID's definition of the small picture](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/min-medf.trid.xml), from 4 files
- [WinWorld](https://winworldpc.com/product/multiexpress-data-and-fax): what the program is

## Samples

None recorded yet.

## Original software

- [MultiExpress Data and Fax 3.0](https://winworldpc.com/product/multiexpress-data-and-fax) (1995) at WinWorld
- [MultiExpress 2.0](https://archive.org/details/multi-tech-multi-express-v-2.0) at the Internet Archive

- [MultiExpress 1.03A](https://archive.org/details/multi-tech-multi-express-v-1.03-a) (1992) and [MultiExpress 2.1](https://archive.org/details/mewfax-210) (1994) at the Internet Archive

They were not opened for this page.

## Related formats

None known.

## Technical specification

Only the first bytes are known. In the small picture 01 90 and 00 A0 would be 400 and 160 as 16-bit numbers with the high byte first; as 90 00 and A0 00 with the low byte first they would be 144 and 160. A preview of a page could well be 144 dots wide, but that is a guess.

## Open questions and notes

None recorded yet.

## Sources

- Date: [WinWorld](https://winworldpc.com/product/multiexpress-data-and-fax), which dates version 3.0 to 1995
- [TrID's definition of the cover](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cvr-medf.trid.xml)
- [TrID's definition of the small picture](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/min-medf.trid.xml)
- [MultiExpress 1.03A](https://archive.org/details/multi-tech-multi-express-v-1.03-a)
- [MultiExpress 2.1](https://archive.org/details/mewfax-210)
