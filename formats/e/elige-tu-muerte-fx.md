---
id: elige-tu-muerte-fx
name: "FX film (Elige Tu Muerte)"
also_known_as: []
kinds: ["animation"]
extensions: []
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
needs: ["date", "developer", "platform", "extension", "samples", "original software"]
---

# FX film (Elige Tu Muerte)

Films with 256 colours and up to 320 × 200 pixels from the game Elige Tu Muerte. The pixels are stored for the four planes of the VGA card.

## How to recognise it

The file starts with the letters `FX`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/fx.rs`

## Samples

None recorded yet.

## Original software

No copy of the game was found. The items of the Internet Archive were searched by title, and a web search was made.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `FX` |
| 2 | 2 | place on the screen, from the left |
| 4 | 2 | place on the screen, from the top |
| 6 | 2 | width, can be divided by 4 |
| 8 | 2 | height, can be divided by 4 |
| 10 | 6 | unknown |
| 16 | 4 | size of the file without these 32 bytes |
| 20 | 12 | unknown |
| 32 | | frames: size (4) and data |

**Planes.** Plane 0 has the pixels of columns 0, 4, 8 and so on, plane 1 those of columns 1, 5, 9 and so on. In a plane the pixels go on from row to row, so each plane has width × height / 4 bytes.

**Frame.** The first byte:

| Byte | Meaning |
|---|---|
| 0x00 | nothing changes |
| 0x30 | palette: first colour (1), last colour (1), the colours (red, green, blue from 0 to 63). Then comes the byte for the picture |
| 0x24 | picture with copies, then a second pass |
| 0x25 | picture |

There are two pictures in memory which change places before each new one is unpacked. So pixels that are skipped keep the colour they had two pictures ago.

Orders then follow. At first they write to all four planes at once, from position 0 on:

| Byte | Meaning |
|---|---|
| 0x00 | end |
| 0x01 | n (1): n + 1 plain bytes |
| 0x02 | n (1): the byte that follows n + 1 times |
| 0x03 | n (1): skip n + 1 |
| 0x11, 0x12, 0x13 | the same three with n in 2 bytes |
| 0x20–0x23 | go back to position 0 and write only to plane 0, 1, 2 or 3 |
| 0x25 | only in a picture that began with 0x24: go back to position 0, write to all planes again, and go on without copies |
| 0x40–0x7F | byte − 0x3F plain bytes |
| 0x80–0xBF | the byte that follows (byte − 0x7F) times |
| 0xC0–0xFF | skip byte − 0xBF |

In a picture that began with 0x24, a copy follows after each order until 0x25 comes: a byte n. If it is below 0x40, the length is n × 64 + (next byte and 63) + 1, otherwise (n and 63) + 1. That many bytes are copied in all four planes from the picture before, at the same position, and the position moves on.

The reader shows 10 frames in a second.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
