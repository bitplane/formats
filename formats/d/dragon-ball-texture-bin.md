---
id: dragon-ball-texture-bin
name: "Dragon Ball texture bundle (PlayStation 2)"
also_known_as: []
kinds: ["texture"]
extensions: ["bin"]
mime_types: []
platforms: ["PlayStation 2"]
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
needs: ["date", "developer", "samples", "original software"]
---

# Dragon Ball texture bundle (PlayStation 2)

A bundle of pictures from a Dragon Ball game on the PlayStation 2. The reader doesn't say which one. The pictures are stored as they are sent to the graphics chip.

## How to recognise it

There is no signature. The first number is the count of the pictures, and the table after it must fit into the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Noesis](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/Rich/fmt_somedragonballgame_bin.py) (Windows) | shows, converts and replaces the pictures with a plugin |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Noesis plugin](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/Rich/fmt_somedragonballgame_bin.py): the only reader found

## Samples

None recorded yet.

## Original software

The reader does not name the game, so there was no program to look for.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, low byte first. The file begins with the number of pictures. The table begins at 32, with 64 bytes for each picture:

| Offset | Meaning |
|---|---|
| 0x00 | where the picture is, divided by 4 |
| 0x04 | where its palette is, divided by 4, or 0 |
| 0x08 | size of the picture in bytes |
| 0x0C | size of the palette in bytes |
| 0x10 | 48 bytes, not known |

Picture and palette both have 96 bytes in front of the data and 32 behind, which count in the size. They are probably commands for the graphics chip, but the plugin doesn't say so. In those of the picture, width and height are at 48 and 52.

- Without a palette a pixel has 4 bytes: red, green, blue, alpha
- With a palette the picture has 4 bits for a pixel, but it is sent as a picture of 32 bits. So the real width is twice the number in the commands, and the height four times. The pixels are in the mixed order that comes from this. The palette has 16 colours of 4 bytes

128 is full alpha.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Noesis plugin](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/Rich/fmt_somedragonballgame_bin.py)
