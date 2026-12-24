---
id: animaster-sprite-bank
name: "Animaster sprite bank (ASB)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["asb"]
mime_types: []
platforms: ["Atari ST"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "no known tool"
status: researched
needs: ["date", "developer", "samples", "original software", "specification"]
---

# Animaster sprite bank (ASB)

Frames of a moving figure, made with the program Animaster for the Atari ST. They are for its low resolution with 16 colours.

## How to recognise it

There is no mark. The first number is the number of frames less 1, and the second the size of a frame. The number of planes at the start of each frame is always 4, so it is at 42.

## Versions and variants

None recorded.

## What opens it

None known.

## Documentation

- [Description on the Atari-Forum wiki](https://temlib.org/AtariForumWiki/index.php?title=Animaster_Sprite_Bank_file_format&action=raw)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DEGAS image](../d/degas-image.md): has the same kind of pixels

## Technical specification

Numbers have 2 bytes and the high byte first, unless said otherwise.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of frames less 1 |
| 2 | 2 | size of a frame in bytes, with its header of 6 bytes |
| 4 | 1 | largest width in pixels |
| 5 | 1 | largest height in pixels |
| 6 | 32 | palette: 16 colours of the Atari ST |
| 38 | | frames |

A frame is its width less 1, its height less 1, the number of planes (4) and the pixels as they are in the memory of the screen: for each 16 pixels four numbers of 2 bytes, one for each plane.

## Open questions and notes

- The page rests on one short description. It doesn't say what fills the rest of a frame that is smaller than the largest one.

## Sources

- Date: no source
- [Description on the Atari-Forum wiki](https://temlib.org/AtariForumWiki/index.php?title=Animaster_Sprite_Bank_file_format&action=raw)
