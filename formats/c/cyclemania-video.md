---
id: cyclemania-video
name: "Film of Cyclemania"
also_known_as: []
kinds: ["animation"]
extensions: ["col", "hed", "frm", "vid"]
mime_types: []
platforms: ["DOS"]
developers: ["Accolade"]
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
needs: ["date", "samples", "original software"]
---

# Film of Cyclemania

Films with 256 colours from the motorcycle game Cyclemania. A film has four files with the same name: palette, table, first frame and all other frames.

## How to recognise it

The .col file starts with the numbers 0x308 and 0xB123.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures. Any of the four files can be given |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/cyclemania.rs`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| File | Data |
|---|---|
| .col | 0x308 (4 bytes), 0xB123 (4 bytes), 256 colours, red, green, blue up to 255 |
| .hed | number of frames (4), width (2), height (2), a method from 0 to 2 that the reader doesn't use (4), then the size of each frame in the .vid file (4 each), beginning with the second frame |
| .frm | size (4), then the first frame |
| .vid | the other frames, one right after the other. It is missing if there is only one frame |

**Frame.** It goes from the top left on until all pixels are done:

| Byte | Meaning |
|---|---|
| 0x00 | nothing |
| 0x01–0x3F | this many plain pixels follow |
| 0x40–0x7F | byte − 0x40 pixels get the colour that follows |
| 0x80–0xFF | byte − 0x80 pixels stay as they were |

The reader shows 10 frames in a second.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
