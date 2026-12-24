---
id: dark-moon-um
name: "UM video (Dark Moon)"
also_known_as: []
kinds: ["animation"]
extensions: ["um"]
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
needs: ["date", "developer", "platform", "samples", "original software"]
---

# UM video (Dark Moon)

Very plain videos from the game Dark Moon: whole frames with 256 colours, one after another, without a header or any packing.

## How to recognise it

There is no signature. The length of the file is a multiple of 33,536 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the file into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/um.rs`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

A frame has 256 × 128 pixels and 33,536 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8192 | pixels 0, 4, 8 and so on of each row, top row first |
| 0x2000 | 8192 | pixels 1, 5, 9 and so on |
| 0x4000 | 8192 | pixels 2, 6, 10 and so on |
| 0x6000 | 8192 | pixels 3, 7, 11 and so on |
| 0x8000 | 768 | palette: 256 colours of red, green and blue from 0 to 63 |

The frames go on to the end of the file.

## Open questions and notes

- The reader shows 10 frames a second. The file doesn't say how fast it is.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
