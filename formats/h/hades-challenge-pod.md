---
id: hades-challenge-pod
name: "Hades Challenge pictures (POD, CEL)"
also_known_as: ["POD", "CEL"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["pod"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Disney Interactive Victoria"]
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
needs: ["samples"]
---

# Hades Challenge pictures (POD, CEL)

The animations of Disney's Hades Challenge (1998). A `POD` file is a small archive. One that holds an animation has the palette under the name `0` and the frames under the names `1`, `2` and so on. Palette and frames are in a format of their own that starts with `CEL`.

## How to recognise it

The archive starts with `Pod File`, `Pod`, zero, `file`, or only `Pod`, filled up to 12 bytes with zeros. The entries start with `CEL` and a space.

## Versions and variants

None found, apart from the three spellings at the start of the archive.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game from its original files |
| [scummvm-tools](https://github.com/scummvm/scummvm-tools) | `extract_hadesch` takes the archives apart, `extract_hadesch_img` turns an animation into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`pod_file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hadesch/pod_file.cpp) for the archive, [`tag_file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hadesch/tag_file.cpp) for the sections and [`pod_image.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hadesch/pod_image.cpp) for the pictures
- scummvm-tools: [`extract_hadesch_img.cpp`](https://github.com/scummvm/scummvm-tools/blob/bb4c90c16c7ae7b081f5acdc11f7ff00819ff9ce/engines/hadesch/extract_hadesch_img.cpp)
- [A thread on ZenHAX](https://www.zenhax.com/viewtopic.php@t=16957.html) about unpacking the archives

## Samples

None recorded yet.

## Original software

Disney's Hades Challenge, Windows and Macintosh, 1998.

## Related formats

None known.

## Technical specification

**Archive,** little-endian: 12 bytes with the name of the format, a 32-bit number of entries, then 16 bytes for each: a name of 12 bytes and a 32-bit size. The data of the entries follow in the same order without gaps. An entry can itself be such an archive.

**CEL,** big-endian: `CEL` and a space, the 32-bit size of the whole, then sections. Each has a name of four letters and a 32-bit size that includes these 8 bytes.

| Section | Content |
|---|---|
| `PAL ` | in entry `0`: 4 bytes for each colour, its number, red, green and blue |
| `INFO` | in a frame: 12 bytes that ScummVM doesn't use, then four 32-bit numbers: x and y, width and height |
| `DATA` | in a frame: the pixels |

The two position numbers are taken with the opposite sign to place the frame.

**Pixels.** One byte each, packed in pairs of bytes:

| First byte | Second byte | Meaning |
|---|---|---|
| n, not 0 | value | n times the value |
| 0 | n, not 0 | n plain pixels follow |
| 0 | 0 | end of the row; the rest of it stays 0 |

## Open questions and notes

None recorded yet.

## Sources

- <https://wiki.scummvm.org/index.php/Hades_Challenge>
- [`pod_file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hadesch/pod_file.cpp)
- [`tag_file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hadesch/tag_file.cpp)
- [`pod_image.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/hadesch/pod_image.cpp)
- [`extract_hadesch_img.cpp`](https://github.com/scummvm/scummvm-tools/blob/bb4c90c16c7ae7b081f5acdc11f7ff00819ff9ce/engines/hadesch/extract_hadesch_img.cpp)
- [A thread on ZenHAX](https://www.zenhax.com/viewtopic.php@t=16957.html)
