---
id: jazz-jackrabbit-2-sprites
name: "Jazz Jackrabbit 2 sprites (.j2a)"
also_known_as: ["J2A", "Anims.j2a", "ALIB"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["j2a"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Epic MegaGames"]
first_released: "<=1998"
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

# Jazz Jackrabbit 2 sprites (.j2a)

The file `Anims.j2a` with all moving figures, letters and sounds of Jazz Jackrabbit 2 (1998). It is a row of sets, one for each enemy, weapon or player, and a set has animations with their frames.

## How to recognise it

The file starts with the letters `ALIB` and the bytes 00 BA BE 00. Each set in it starts with `ANIM`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Jazz² Resurrection](https://github.com/deathkiller/jazz2-native) (a new engine for the game) | loads and converts the file |
| [j2a-extract](https://github.com/FOTMarut/j2a-extract) | takes the frames out of the file, and builds a new file from them |
| [OpenJazz](https://github.com/AlisterT/openjazz) | loads the frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Jazz2Online: J2A File Format](https://www.jazz2online.com/wiki/J2A_File_Format): the whole layout, with a worked example
- Source: Jazz² Resurrection's [`JJ2Anims.cpp`](https://github.com/deathkiller/jazz2-native/blob/38149ab8fd0ed1409358bf8a6ab93d046bdbbc5b/Sources/Jazz2/Compatibility/JJ2Anims.cpp), which also reads the sounds; OpenJazz's [`jj2levelload.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj2/level/jj2levelload.cpp)

## Samples

None recorded yet.

## Original software

Jazz Jackrabbit 2 by Epic MegaGames, 1998, for Windows and later for the Macintosh.

## Related formats

- [Jazz Jackrabbit 2 tile set (.j2t)](../j/jazz-jackrabbit-2-tiles.md): the tiles, with the palette of a level
- [Jazz Jackrabbit 2 picture](../j/jazz-jackrabbit-2-picture.md): still pictures of the game
- [Jazz Jackrabbit sprites](../j/jazz-jackrabbit-sprites.md): the sprites of the first game, a different format

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `ALIB` |
| 4 | 4 | 00 BA BE 00 |
| 8 | 4 | size of the header |
| 12 | 2 | version, 200 hex |
| 14 | 2 | 1808 hex, meaning not known |
| 16 | 4 | size of the file |
| 20 | 4 | checksum (CRC-32) of what follows the header |
| 24 | 4 | number of sets |
| 28 | 4 each | place of each set |

**A set**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `ANIM` |
| 4 | 1 | number of animations |
| 5 | 1 | number of sounds |
| 6 | 2 | number of frames in all animations |
| 8 | 4 | number of sounds in the sets before |
| 12 | 32 | for each of four blocks: packed size (4 bytes) and unpacked size (4 bytes) |
| 44 | | the four blocks, each packed with zlib |

**Block 1** has 8 bytes for each animation: number of frames (2 bytes), frames in a second (2 bytes) and 4 bytes that are 0.

**Block 2** has 24 bytes for each frame:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2, 2 | width and height |
| 4 | 2, 2 | "coldspot", x and y, from the hotspot |
| 8 | 2, 2 | "hotspot", x and y: where to draw the frame's corner, seen from the figure's place. Mostly negative |
| 12 | 2, 2 | "gunspot", x and y, from the hotspot |
| 16 | 4 | place of the pixels in block 3 |
| 20 | 4 | place of the mask in block 3, or −1 for none |

**Block 3** has the pixels. A picture starts on a multiple of 8, with its width and height again (2 bytes each). The top bit of the width means that the game draws it half clear, the top bit of the height that a pixel has 4 bytes (red, green, blue, alpha) and not one. Codes follow, row by row:

| Code | Meaning |
|---|---|
| 0 to 127 | leave out that many pixels |
| 128 | end of the row. The pixels left in it are clear. It also follows a row that is already full, and then no row is left out |
| 129 to 255 | copy code − 128 pixels |

The mask has one bit for each pixel. The order of its bits isn't certain: Jazz² Resurrection only has code for it that is switched off, with the highest bit first. The palette comes from the level.

**Block 4** has the sounds.

## Open questions and notes

- OpenJazz starts to read the codes at the place given in block 2 and doesn't step over the 4 bytes with width and height. The other two sources do.
- The Jazz2Online page mentions a palette of 1,024 bytes after a set's header that is only there for a set called Melk. It isn't clear how a reader can tell.
- Not checked: a list of file endings gives `.anm` for pictures of Jazz Jackrabbit 2.

## Sources

- [Jazz2Online: J2A File Format](https://www.jazz2online.com/wiki/J2A_File_Format)
- [`JJ2Anims.cpp`](https://github.com/deathkiller/jazz2-native/blob/38149ab8fd0ed1409358bf8a6ab93d046bdbbc5b/Sources/Jazz2/Compatibility/JJ2Anims.cpp)
- [`jj2levelload.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj2/level/jj2levelload.cpp)
