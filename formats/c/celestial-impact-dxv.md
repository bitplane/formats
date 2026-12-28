---
id: celestial-impact-dxv
name: "DXV film (Celestial Impact)"
also_known_as: []
kinds: ["animation"]
extensions: ["dxv"]
mime_types: []
platforms: ["Windows"]
developers: ["Celestial Impact Team"]
first_released: "<=2008"
date_basis: "sourced limit: the year of the game"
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

# DXV film (Celestial Impact)

The opening film of the game Celestial Impact: 256 colours, 400 × 300 pixels, each frame packed on its own.

## How to recognise it

There is no signature. The file starts with the number of frames.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/dxv.rs`

## Samples

None recorded yet.

## Original software

No copy of the game was found. The items of the Internet Archive were searched by title and maker. It has the [manual](https://archive.org/details/manualzilla-id-5773127). The page of the game at ModDB refuses automated readers.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, low byte first. The file starts with the number of frames. Each frame is its packed size and the packed data.

| Byte | Meaning |
|---|---|
| 0x00–0x7F | this many plain bytes follow |
| 0x80–0xFF | byte − 0x80 times the byte that follows |

An unpacked frame has always 141,172 bytes: 256 colours (768 bytes: red, green, blue up to 255), 120,000 pixels, row by row from the top left, and 20,404 bytes that the reader doesn't use.

The reader shows 10 frames in a second.

## Open questions and notes

- The format has nothing to do with the DXV codec of the firm Resolume.

## Sources

- Date: [RAWG: Celestial Impact](https://rawg.io/games/celestial-impact), 15 May 2008. Also the maker and the platform
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
