---
id: hothouse-egg
name: "HotHouse picture file (EGG)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["egg"]
mime_types: []
platforms: ["Windows", "PlayStation"]
developers: ["Hothouse Creations"]
first_released: "<=2001"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "second reader"]
---

# HotHouse picture file (EGG)

A file with many pictures from the game Who Wants to Be a Millionaire? Junior Edition. The pictures aren't packed.

## How to recognise it

The file begins with `EGG` and a byte 0. Films of a game on the Sega Saturn begin in the same way; see [EGG and YQS video (Independence Day)](../i/independence-day-egg-yqs.md). The NihAV game tool takes a file for such a film if the 4 bytes at offset 4 are 00 00 03 50.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV game tool](https://nihav.org/game_tool.html) | takes the pictures out as PPM files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV game tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/archives/egg.rs` and `src/input/detect.rs`: a reader

## Samples

None recorded yet.

## Original software

- [Collection of the European versions](https://archive.org/details/MillionaireEuropeanPCCollection) for Windows, Eidos. It has disc images of the French and the German Junior Edition
- [Wer wird Millionär: Junior Edition](https://archive.org/details/wer-wird-millionar-junior-edition), PlayStation, 2001, in German

## Related formats

- [EGG and YQS video (Independence Day)](../i/independence-day-egg-yqs.md): another format with the same first bytes and ending

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `EGG`, 0 |
| 4 | 4 | size a of the first table, 4 bytes for each picture |
| 8 | 4 | size b of the second table |
| 12 | 4 | an offset, not used by the reader |
| 16 | a | first table: width (2) and height (2) of each picture |
| 16 + a | b | second table, unknown |

After the tables come the pictures one after the other, without gaps. A pixel has 3 bytes, blue, green and red. The rows go from the top down.

## Open questions and notes

- "HotHouse" is the name in the format list of the tool.
- The game came out for Windows and for the PlayStation. The tool does not say which of them the files are from.
- Still to find: content of the second table

## Sources

- Date: [PSX Data Center: the PlayStation version](https://psxdatacenter.com/games/P/W/SLES-03592.html), 6 July 2001. Also the maker
- [My Abandonware: the Windows version](https://www.myabandonware.com/game/who-wants-to-be-a-millionaire-junior-tfs), 2001
- [NihAV game tool](https://nihav.org/game_tool.html)
- [NihAV game tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
