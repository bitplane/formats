---
id: brownie-ngc
name: "Brownie NGC picture"
also_known_as: ["NGC", "NG/B"]
kinds: ["raster"]
extensions: ["ngc"]
mime_types: []
platforms: ["Windows"]
developers: ["Brownie"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Brownie NGC picture

A picture in full colour of the visual novel maker Brownie. Each row is packed on its own, in one of four ways.

## How to recognise it

The file starts with `NG/B`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageNGC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Brownie/ImageNGC.cs): header and unpacking
- [GARbro, `ArcNAF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Brownie/ArcNAF.cs): the archive of the same games; the date comes from here

## Samples

None recorded yet.

## Original software

- [On Air](https://archive.org/details/brownie-on-air), Brownie, 1999, for Windows, a visual novel for adults. Changed copy: its description says that it was patched to run without its CD and without being installed, on newer versions of Windows and with some menus in English; no unchanged copy was found. Whether it holds files of this kind was not checked

It was not opened for this page.

## Related formats

- [Brownie NGW bitmap](../b/brownie-ngw.md): the other picture format of the same maker

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `NG/B` |
| 0x04 | 16 | not known |
| 0x14 | 4 | width |
| 0x18 | 4 | height |
| 0x1C | 4 | length of the bit mask of one row, in bytes |
| 0x20 | | rows |

The bottom row comes first. A pixel is blue, green, red. Each row starts with a byte that says how it is packed:

| Byte | Row |
|---|---|
| 0 | the same as the row before |
| 2 | a bit mask, then the changed bytes. The highest bit comes first, one bit for each byte of the row: 1 = a new byte, 0 = the byte of the row before |
| 3 | runs, separately for blue, green and red |
| other | plain bytes |

**Runs.** A count and a value: write the value that many times, to each third byte. A count of 0 means that another count follows, with that many plain values behind it. 0 and 0 ends the colour.

## Open questions and notes

- The year is that of the game named in GARbro's source for the archive.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageNGC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Brownie/ImageNGC.cs)
- [GARbro, `ArcNAF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Brownie/ArcNAF.cs)
