---
id: kaboom-studios-bitmap-block
name: "Kaboom Studios bitmap block"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bmb"]
mime_types: []
platforms: ["Windows"]
developers: ["Kaboom Studios"]
first_released: "?1999"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kaboomStudiosBitmapBlock"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Kaboom Studios bitmap block

A set of named textures from games by Kaboom Studios. The one game named by a source is [Private Dancer](https://www.mobygames.com/game/174922/private-dancer/).

## How to recognise it

The letters `IDX2` at offset 4, after a 32-bit count of pictures whose top three bytes are zero. The blocks `INFO` and `IMAG` follow later in the file. TrID calls it `Kaboom Studios Bitmap Block`.

## Versions and variants

Only one layout is known. Pictures may be 8-bit with a palette or have more bits per pixel, with or without smaller copies (mipmaps).

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: a full decoder |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No published description was found. The layout below comes from wuimg's source.

## Samples

- [dexvert samples: kaboomStudiosBitmapBlock](https://sembiance.com/fileFormatSamples/image/kaboomStudiosBitmapBlock/)

## Original software

None recorded yet.

## Related formats

- Kaboom Studios Model Block (`.mbk`, starts with `MD03`): the same maker's 3D model file, not an image

## Technical specification

Little-endian. The file is a count of pictures (32 bits), then blocks with a four-letter name and a length.

- `IDX2`: for each picture, a 16-bit number and its name, ending in a zero byte. `FFFF` closes the list.
- Then for each picture:
  - `INFO` (32 bytes): texture width and height, the same as powers of two, picture width and height, and bits per pixel at offset 20.
  - `MIPM` (16 bytes, optional): the last number is how many smaller copies there are.
  - `IMAG`: the raw pixels in blue, green, red order, followed by the smaller copies.
  - `CLUT`: for 8-bit pictures, up to 256 colours of 4 bytes.
  - `END `.

## Open questions and notes

- Several `INFO` and `MIPM` fields are unknown.
- When the format was first used isn't known.

## Sources

- Date: no source
- [wuimg: `src/lib/kaboom.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/kaboom.c)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html) (`bmb-kaboom`)
