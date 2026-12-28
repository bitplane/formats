---
id: goosebumps-gvd
name: "Goosebumps film (GVD)"
also_known_as: []
kinds: ["video"]
extensions: ["gvd"]
mime_types: []
platforms: ["Windows"]
developers: ["DreamWorks Interactive"]
first_released: "1996"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Goosebumps:_Escape_from_Horrorland) names the game's year"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "second reader"]
---

# Goosebumps film (GVD)

The films of the game Goosebumps: Escape from Horrorland. A film is much like an AVI file with a simpler head. The films are in archives with the ending `.cfs`.

## How to recognise it

The film begins with four bytes 0xFF. The archive around it begins with `FSH2`.

## Versions and variants

- Films in Indeo 3, by far the most
- A few films with the compression 1, for which no decoder is known. This isn't the run length packing that Windows bitmaps mean by 1

## What opens it

| Program | What it does |
|---|---|
| [NihAV game tool](https://nihav.org/game_tool.html) | takes the films out of the archive and turns them into AVI files. It doesn't decode the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV game tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/archives/gbumps.rs`: a reader
- Kostya Shishkov's blog, [na_game_tool: more FLICy formats](https://codecs.multimedia.cx/2025/12/na_game_tool-more-flicy-formats): which codecs the films use

## Samples

None recorded yet.

## Original software

- [Goosebumps: Escape from Horrorland](https://archive.org/details/goosebumps-escape-from-horrorland-0mhz): 1996, both discs as images, prepared for the MiSTer: `gbhland_cd1.chd` (487,813,641 bytes) and `gbhland_cd2.chd` (498,271,342 bytes)

The files are not visible in the file lists.

## Related formats

- [BMP](../b/bmp.md): the head of the pictures is the one of a Windows bitmap

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0xFFFFFFFF |
| 4 | 4 | unknown |
| 8 | 4 | number n of pictures |
| 12 | 8 | unknown |
| 20 | 4 × n | offset of each picture from the start of the film. The highest bit isn't part of it |
| | | head of the pictures, up to the first picture |

**Head of the pictures.** It has the layout of the head in a Windows bitmap: width at 4, height at 8, compression at 16. With the palette it has 0x42C bytes. If there is more, the head of the sound comes at 0x42C, as in a WAV file: kind of sound (2, 1 for plain samples), channels (2), samples per second (4) and so on.

**Picture:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size s of the sound |
| 4 | 4 | size of the picture data |
| 8 | 4 | unknown |
| 12 | s | sound |
| 12 + s | | picture data |

**Archive** (`.cfs`): `FSH2`, and at 0x2D the offset of the first file (4). At each file there is the size of a head (4), and then the head: start of the content (4), its end (4), 16 unknown bytes and the name, with a 0 at its end. Offsets count from the start of the archive. The next file comes after the end of the content.

## Open questions and notes

- The tool writes 15 pictures per second into the AVI file. This is a number in its code and not read from the film.
- Still to find: the codec of the films with compression 1
- Still to find: the unknown numbers in the head and in each picture
- Still to find: where the game keeps the speed of the film

## Sources

- [NihAV game tool](https://nihav.org/game_tool.html)
- [NihAV game tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- [Kostya's Boring Codec World, na_game_tool: more FLICy formats](https://codecs.multimedia.cx/2025/12/na_game_tool-more-flicy-formats)
- [Goosebumps: Escape from Horrorland, Wikipedia](https://en.wikipedia.org/wiki/Goosebumps:_Escape_from_Horrorland)
