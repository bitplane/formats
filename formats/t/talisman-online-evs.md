---
id: talisman-online-evs
name: "Talisman Online model (EVS)"
also_known_as: ["TZ Online EVS"]
kinds: ["3D model or scene"]
extensions: ["evs"]
mime_types: []
platforms: ["Windows"]
developers: ["Mira Game"]
first_released: "<=2007"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Talisman Online model (EVS)

Models of an online role-playing game that appeared under several names, among them Talisman Online and TZ Online. The format is known only in part. Textures are DDS files, movements are in `.eva` files.

## How to recognise it

The file starts with two zero bytes, a length of one byte and a text of that length.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows a part of the corners as points, without triangles, with an unfinished plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_TzOnline_evs.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_TzOnline_evs.py)
- Forum topic from 2012 with a template by the same author: [Tz Online](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Tz%20Online_9426.md)

## Samples

None recorded yet.

## Original software

- [Talisman Online 1578](https://archive.org/details/talisman-online-1578-setup), 11 June 2009, Windows, the installer of the client (265,655,646 bytes)

archive.org also has later versions, up to 2000 of 2013.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Lengths of names have 4 bytes, except in the first field.

| Part | Content |
|---|---|
| start | two zero bytes, length (1 byte) and text, the number −1, one byte, name, one zero byte, number of groups |
| groups | for each group the name of the mesh, the name of the material, the number of corner numbers, the corner numbers with 2 bytes each, and one byte |
| materials | a head, number of materials; for each a head, its name, the name of its texture, the name of its light map, and 48 floating-point numbers with further fields |
| corners | two numbers and a byte, the number of corners, one more number, then the corners |

A corner has no fixed size:

| Size | Meaning |
|---|---|
| 12 | not known |
| 4 | number of entries, b |
| b × 30 | one or more entries: a byte, 28 bytes that start with a position, and a byte |
| 8 | two floating-point numbers, probably texture coordinates |
| 1 | not known |

## Open questions and notes

- The entries of a corner may belong to its bones; the plug-in shows the position of every entry as a point. It breaks off when it has read 100 points fewer than the file has corners, so its author did not understand all of it.
- No second description was found by a web search, a search of the repositories on GitHub and in the topics of the old XeNTaX forum. That Talisman Online and TZ Online are the same game is taken from [a topic of 2020](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Talismann%20Online%20%28TZOnline%29%20.evs.eva_22290.md).

## Sources

- Date: <https://mmos.com/review/talisman-online>
- [XeNTaX forum, topic of 2020 about the same files](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Talismann%20Online%20%28TZOnline%29%20.evs.eva_22290.md)
- [`fmt_TzOnline_evs.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_TzOnline_evs.py)
- [Tz Online](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Tz%20Online_9426.md)
