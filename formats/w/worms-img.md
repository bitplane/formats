---
id: worms-img
name: "Team17 picture (Worms IMG)"
also_known_as: ["Worms 2 IMG"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["img"]
mime_types: []
platforms: ["Windows"]
developers: ["Team17"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "documentation"]
---

# Team17 picture (Worms IMG)

Pictures of the game Worms 2 (1997) by Team17, as single files and inside the game's `.dir` archives. They have a palette or plain colours, and the pixels can be packed.

## How to recognise it

The file starts with `IMG` and the byte 0x1A.

## Versions and variants

| Flag | Meaning |
|---|---|
| 0x40 | the pixels are packed |
| 0x80 | the picture has a palette |

## What opens it

| Program | What it does |
|---|---|
| [Syroot.Worms](https://github.com/Carlmundo/Worms2-Game-Server) | a library that reads and writes the pictures, here as part of a game server for Worms 2 |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.dir` archives and shows some of the pictures; it takes parts of the header for fixed values |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Syroot.Worms, `Img.cs`](https://github.com/Carlmundo/Worms2-Game-Server/blob/086150f80926421272cd4818bf728cab1413671c/src/library/Syroot.Worms/Img.cs): the header, the palette and the pixels
- [Syroot.Worms, `Team17Compression.cs`](https://github.com/Carlmundo/Worms2-Game-Server/blob/086150f80926421272cd4818bf728cab1413671c/src/library/Syroot.Worms/Graphics/Team17Compression.cs): the packing
- [Game Extractor, `Viewer_DIR_DIR_IMG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DIR_DIR_IMG.java): an incomplete reading
- <https://worms2d.info/Image_file> (not checked: the site refuses automated readers)

## Samples

None recorded yet.

## Original software

- [Worms 2, demo](https://archive.org/details/Worms2_1020): September 1997, `worms2demo05sepa.zip` (14,270,026 bytes)
- [Worms 2](https://archive.org/details/Worms_2_Microprose_Team_17_0-524-47-101): the full game, disc image

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Size | Meaning |
|---|---|
| 4 | `IMG`, 0x1A |
| 4 | length of the file |
| | description, a text that ends with a zero; it can be missing |
| 1 | bits per pixel |
| 1 | flags |
| 2 | only with a palette: number of colours, without colour 0 |
| 3 each | the colours: red, green, blue |
| 2 | width |
| 2 | height |
| | pixels, top row first; their unpacked length is width × height × bits / 8 |

The byte after the length shows whether there is a description: a value above 32 is its first letter, 0 is an empty description, and any other value is already the number of bits. Colour 0 is always black and isn't stored. Inside another file the pixels can start at the next multiple of 4.

**Packing:** the data are a chain of codes that fill the picture from the start.

| Code | Meaning |
|---|---|
| a byte below 128 | this byte as it is |
| two bytes, the first 128 or more | a 16-bit number with the high byte first: the highest bit is 1, the next 4 bits are n, the lowest 11 bits are d |

If n isn't 0, n + 2 bytes are copied from d + 1 bytes before the current place. If n is 0 and d is 0, the picture ends. If n is 0 and d isn't, a third byte c follows, and c + 18 bytes are copied from d bytes before the current place. In this case nothing is added to d. The copied part may run into the bytes that it has just written. There is no window that has to be filled first.

Only values below 128 can be stored as they are, so packed pictures with a palette use at most 128 colours.

## Open questions and notes

- The author of Syroot.Worms notes that some of the game's files need up to 3 bytes more room than the picture has.
- Game Extractor skips the flags and the number of colours and always reads the same number of colours.

## Sources

- <https://en.wikipedia.org/wiki/Worms_2>
- [Syroot.Worms, `Img.cs`](https://github.com/Carlmundo/Worms2-Game-Server/blob/086150f80926421272cd4818bf728cab1413671c/src/library/Syroot.Worms/Img.cs)
- [Syroot.Worms, `Team17Compression.cs`](https://github.com/Carlmundo/Worms2-Game-Server/blob/086150f80926421272cd4818bf728cab1413671c/src/library/Syroot.Worms/Graphics/Team17Compression.cs)
- [Game Extractor, `Viewer_DIR_DIR_IMG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DIR_DIR_IMG.java)
