---
id: gte-vantage-gav
name: "GAV film (GTE Vantage)"
also_known_as: []
kinds: ["animation"]
extensions: []
mime_types: []
platforms: []
developers: ["GTE Vantage"]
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
needs: ["date", "platform", "extension", "samples", "original software"]
---

# GAV film (GTE Vantage)

Films with 256 colours and up to 320 × 200 pixels. They are known from a trial version of the game NCAA Championship Basketball. Each frame is packed on its own with simple runs.

## How to recognise it

The file starts with the letters `GAV` and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/gav.rs`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `GAV ` |
| 4 | 4 | number of frames |
| 8 | 2 | frames in a second, 1 to 30 |
| 10 | 2 | width |
| 12 | 2 | height |
| 14 | 1 | 0 if one palette serves for all frames |
| 15 | 1 | unknown |
| 16 | 768 | 256 colours: red, green, blue from 0 to 63 |
| 784 | | frames |

**Frame:** size (4). If the byte at offset 14 isn't 0, a palette of 768 bytes follows, which is included in the size. Then the pixels, row by row from the top left:

| Byte | Meaning |
|---|---|
| 0x00 | end of the frame. What is missing isn't defined |
| 0x01–0x7F | this many plain pixels follow |
| 0x80–0xFF | byte − 0x80 times the colour that follows |

## Open questions and notes

- The reader reads the number at offset 8 but always gives out 12 frames in a second.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
