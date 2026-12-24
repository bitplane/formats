---
id: sinclair-ql-screen
name: "Sinclair QL screen"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Sinclair QL"]
developers: ["Sinclair Research"]
first_released: "1984"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: "Sinclair QL screen"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Sinclair QL screen

The Sinclair QL screen format was used on the Sinclair QL computer, released in the 1980s.

## How to recognise it

No signature. A full screen is 32,768 bytes long.

## Versions and variants

| Mode | Size | Colours |
|---|---|---|
| 4 | 512x256 | 4: black, red, green, white |
| 8 | 256x256 | 8, and flashing |

## What opens it

| Program | What it does |
|---|---|
| Sinclair QL SCR viewer | reads both modes in a web browser and saves PNG; it guesses the mode |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

- [convert-image](https://soulsphere.org/hacks/ql/scripts/convert-image): a Python script that saves PNG

## Documentation

- [Notes on the layout](https://github.com/javguerra/sinclair-ql-scr-viewer), in the viewer's README

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

A copy of the screen memory, top line first. In mode 4, two bytes hold eight pixels: first the green bits, then the red bits. Green and red together give white. In mode 8, two bytes hold four pixels. The first byte has green and flash bits in turn, the second red and blue. The leftmost pixel is in the highest bits: green before flash, red before blue. Nothing in the file says which mode it is.

What the ArchiveTeam wiki says:

### Link

- [Python script to convert images from this format to PNG](https://soulsphere.org/hacks/ql/scripts/convert-image)
- [Sinclair QL info](https://soulsphere.org/hacks/ql/)

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Sinclair_QL>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sinclair_QL_screen), CC0
- <https://github.com/javguerra/sinclair-ql-scr-viewer>
- <https://soulsphere.org/hacks/ql/scripts/convert-image>
