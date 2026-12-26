---
id: hothouse-egg
name: "HotHouse picture file (EGG)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["egg"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "date", "specification", "second reader"]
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

None recorded yet.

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
- Still to find: whether HotHouse is the developer of the game
- Still to find: content of the second table

## Sources

- Date: no source
- [NihAV game tool](https://nihav.org/game_tool.html)
- [NihAV game tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
