---
id: stardock-sdv
name: "SDV video (Stardock)"
also_known_as: ["VID02"]
kinds: ["animation"]
extensions: ["sdv", "vdo"]
mime_types: []
platforms: ["Windows"]
developers: ["Stardock"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game Entrepreneur"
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

# SDV video (Stardock)

Films of the business game Entrepreneur by Stardock. They have 256 colours and are packed with plain runs.

## How to recognise it

The file starts with the text `VID02`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/sdv.rs`: a reader

## Samples

None recorded yet.

## Original software

- [Entrepreneur, demo](https://archive.org/details/entdemo), Windows, 1997

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 5 | `VID02` |
| 5 | 4 | width |
| 9 | 4 | height |
| 13 | 4 | number of frames |
| 17 | 768 | palette, red, green, blue up to 255 |

Then for each frame: kind (1 byte), size of the data (4 bytes), data. The runs go through the picture without regard to rows.

| Kind | Data |
|---|---|
| 0 | plain pixels |
| 1 | runs for the whole picture |
| 2 | the same runs, but they can end early; the rest stays as it was |
| 3 | runs with gaps |
| 4 | as 2, but first the place of the first pixel, row × width + column (4 bytes) |
| 5 | as 3, with such a place |

| Byte | Kinds 1, 2, 4 | Kinds 3, 5 |
|---|---|---|
| 0x00–0x3F | byte + 1 plain pixels follow | the same |
| 0x40–0x7F | byte + 1 plain pixels follow | byte − 0x3F pixels get the colour that follows |
| 0x80–0xFF | byte − 0x7F pixels get the colour that follows | byte − 0x7F pixels stay as they were |

The tool shows 10 frames in a second.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Entrepreneur_(video_game)>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
