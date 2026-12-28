---
id: dark-ages-mpf
name: "Dark Ages MPF creature"
also_known_as: ["MPF"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["mpf"]
mime_types: []
platforms: ["Windows"]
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
needs: ["date", "samples"]
---

# Dark Ages MPF creature

The frames of one creature in the online game Dark Ages, with 8 bits per pixel. The header says which frames belong to walking, standing and attacking.

## How to recognise it

There is no fixed signature. Some files start with `FF FF FF FF`. The pixel part is at the end of the file, and its length is in the header.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [dalib](https://github.com/eriscorp/dalib) | library that reads and writes the files; some commits (7 of 187) are marked as written with Claude |
| [Talos](https://github.com/adambraly/Talos) | reads the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [dalib, `MpfFile.cs`](https://github.com/eriscorp/dalib/blob/e4dee8b67d7b4e54c3bea83b8a582d2b828cdaf9/DALib/Drawing/MpfFile.cs): the header in both versions and the frames
- [Talos, `MPF.cs`](https://github.com/adambraly/Talos/blob/4034d9e6e043a5b6e1b83d24ba1eb5cfe34e835f/Capricorn/Drawing/MPF.cs): the same, with other names for some fields

## Samples

None recorded yet.

## Original software

- [Dark Ages 7.39, 7.40 and 7.41](https://archive.org/details/DarkAgesKruSetups), installers of the game, Kru Interactive, for Windows

It was not opened for this page.

## Related formats

- [EPF image (Nexus: The Kingdom of the Winds, Dark Ages)](../n/nexustk-epf.md): players and pictures of the screen
- [Microsoft Clip Gallery package](../m/microsoft-clip-gallery.md) shares the ending `.mpf`

## Technical specification

Numbers are stored with the low byte first.

A file may start with a signed number of 4 bytes with the value −1. Another number of 4 bytes follows it. In dalib this holds flags: if bit 2 (value 4) is set, a count of 4 bytes and that many numbers of 4 bytes come next. Then the header proper begins. If the first number isn't −1, the header proper begins at offset 0.

| Size | Meaning |
|---|---|
| 1 | number of frames |
| 2 | width |
| 2 | height |
| 4 | length of the pixel part |
| 1 | first frame of walking |
| 1 | number of frames of walking |
| 2 | −1 in files with several attacks |

If the last number is −1, 10 bytes follow: first frame and number of frames of standing, two bytes explained below, then first frame and number of frames of three attacks.

In other files that number isn't there. Six bytes stand in its place: first frame and number of frames of the attack, the same two of standing, and the two bytes explained below.

The two bytes are, in dalib, the number of extra frames for standing and how often they are shown. Talos calls them the speeds of standing and walking.

Then comes the frame table, 16 bytes for each frame:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | left |
| 2 | 2 | top |
| 4 | 2 | right |
| 6 | 2 | bottom |
| 8 | 2 | x of the centre |
| 10 | 2 | y of the centre |
| 12 | 4 | place of the pixels in the pixel part |

An entry whose left and top are both −1 isn't a frame. Its last number is the number of the palette: 85 means the file `mns085.pal`.

The pixels of a frame are one byte each, (right − left) in a row, top row first. They aren't packed. Colour 0 is clear. The palette has 256 colours of three bytes: red, green, blue.

## Open questions and notes

- The entry with the palette number is included in the number of frames.

## Sources

- Date: no source
- [dalib, `MpfFile.cs`](https://github.com/eriscorp/dalib/blob/e4dee8b67d7b4e54c3bea83b8a582d2b828cdaf9/DALib/Drawing/MpfFile.cs)
- [Talos, `MPF.cs`](https://github.com/adambraly/Talos/blob/4034d9e6e043a5b6e1b83d24ba1eb5cfe34e835f/Capricorn/Drawing/MPF.cs)
