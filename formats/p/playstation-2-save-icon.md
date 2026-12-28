---
id: playstation-2-save-icon
name: "PlayStation 2 save icon"
also_known_as: ["icon.sys", "ICN", "PS2D"]
kinds: ["icon or cursor", "texture"]
extensions: ["sys", "icn", "ico"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Sony"]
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
needs: ["date"]
---

# PlayStation 2 save icon

The icon that the PlayStation 2 shows for a saved game on a memory card. It is a small 3D model with a picture on it. A second file, `icon.sys`, holds the title, the colours of the background and the lights.

## How to recognise it

`icon.sys` has 964 bytes and starts with `PS2D`. The model usually starts with the bytes `00 00 01 00`, but the reader's author notes that this is not always so.

## Versions and variants

- **icon.sys**: title, background, lights and the names of three models
- **Model** (`.icn`, `.ico` or any other name): shapes, movement and one texture of 128 × 128 pixels, plain or compressed

## What opens it

| Program | What it does |
|---|---|
| [Apollo Save Tool](https://github.com/bucanero/apollo-ps3) (PlayStation 3) | reads the models and their textures |
| [PS2 IconSys Library & Tools](https://ghulbus-inc.de/projects/ps2iconsys/) (Windows, C++) | reads, shows and writes models and `icon.sys`; converts from and to OBJ |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libmc.h](https://github.com/ps2dev/ps2sdk/blob/eea1c68f4cd08c4b9da2c1764d466e462e1f6f03/ee/rpc/memorycard/include/libmc.h), layout of `icon.sys` in the free PS2 development kit
- [mc_example.c](https://github.com/ps2dev/ps2sdk/blob/eea1c68f4cd08c4b9da2c1764d466e462e1f6f03/ee/rpc/memorycard/samples/mc_example.c), example that writes an `icon.sys`
- [ps2icon.c](https://github.com/bucanero/apollo-ps3/blob/34c474176480ca0a129c1bde80a3ad78af6cbf5d/source/ps2icon.c) and [ps2icon.h](https://github.com/bucanero/apollo-ps3/blob/34c474176480ca0a129c1bde80a3ad78af6cbf5d/include/ps2icon.h), reader of the models, by Andreas Weis, as used in Apollo

## Samples

- [Apollo Save Tool, sample saves](https://archive.org/details/apollosavemanagerps2): `apollo-save-ps2-sample-save-pack.zip`, saved games of the PlayStation 2
- [A save of Power Rangers: Super Legends](https://archive.org/details/baslus-21679): `BASLUS-21679.PSV`, a saved game in one file

## Original software

- [PlayStation 2 SDK 2.4](https://archive.org/details/sce_ps2_sdk_24.7z) (Sony, 2001)
- [PlayStation 2 SDK 3.0.2](https://archive.org/details/ps2-sdk-3.0.2) (Sony, July 2004)
- [PlayStation 2 SDK, CDs](https://archive.org/details/PS2_SDK_CD-ROM_DUMPS): four discs of the kit

## Related formats

- [PlayStation memory card icon](../p/playstation-memory-card-icon.md): the flat icon of the first PlayStation
- [Dreamcast VMS icon and eyecatch](../d/dreamcast-vms-icon.md): the same purpose on the Dreamcast

## Technical specification

Numbers are little-endian. The layout of `icon.sys` is from the header file of the development kit, that of the model from the reader by Andreas Weis.

**icon.sys, 964 bytes:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PS2D` |
| 4 | 2 | kind: 0 saved data, 1 program for the PS2, 2 program for the PocketStation, 3 settings, 4 system driver |
| 6 | 2 | place in the title where the second line begins |
| 8 | 4 | not known |
| 12 | 4 | transparency of the background |
| 16 | 64 | colours of the four corners of the background, four 32-bit numbers each |
| 80 | 48 | directions of three lights, four floating-point numbers each |
| 128 | 48 | colours of the three lights, the same way |
| 176 | 16 | colour of the general light |
| 192 | 68 | title in Shift JIS |
| 260 | 64 | name of the model for the list |
| 324 | 64 | name of the model while copying |
| 388 | 64 | name of the model while deleting |
| 452 | 512 | not known |

**Model, header of 20 bytes:** five 32-bit numbers.

| Offset | Meaning |
|---|---|
| 0 | 0x010000 |
| 4 | number of shapes for the animation |
| 8 | kind of texture |
| 12 | 0x3F800000 |
| 16 | number of corners, a multiple of 3. Three corners make a triangle |

**For each corner:** one place per shape, then one direction (normal), each with four 16-bit numbers, x, y, z and one more. Then come two 16-bit numbers for the place in the texture and 4 bytes of colour (red, green, blue, alpha). The 16-bit numbers have a sign and are divided by 4096.

**Animation:** 20 bytes with a mark, the length in frames, the speed (floating point), an offset and the number of frames. Then for each frame the number of its shape and the number of its keys, followed by the keys: time and value, both floating point.

**Texture:** 128 × 128 pixels of 16 bits, with 5 bits each for red (lowest), green and blue. When the kind is 7 or less, there are 32,768 bytes as they are, or nothing at all. Above 7 the texture is compressed: a 32-bit size, then 16-bit codes. A code of 0x8000 or more means 0x10000 − code pixels as they are. A lower code means that the next pixel is repeated that many times.

## Open questions and notes

- The header file calls the 48 bytes at 80 and 128 directions and colours of lights, but gives no unit.

## Sources

- Date: no source
- [libmc.h](https://github.com/ps2dev/ps2sdk/blob/eea1c68f4cd08c4b9da2c1764d466e462e1f6f03/ee/rpc/memorycard/include/libmc.h)
- [mc_example.c](https://github.com/ps2dev/ps2sdk/blob/eea1c68f4cd08c4b9da2c1764d466e462e1f6f03/ee/rpc/memorycard/samples/mc_example.c)
- [ps2icon.c](https://github.com/bucanero/apollo-ps3/blob/34c474176480ca0a129c1bde80a3ad78af6cbf5d/source/ps2icon.c)
- [ps2icon.h](https://github.com/bucanero/apollo-ps3/blob/34c474176480ca0a129c1bde80a3ad78af6cbf5d/include/ps2icon.h)
