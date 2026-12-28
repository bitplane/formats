---
id: presage-ppss
name: "Presage PPSS pictures (Macintosh)"
also_known_as: ["PPSS", "Pak"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["rsrc"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Presage Software"]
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
needs: ["date", "samples", "documentation"]
---

# Presage PPSS pictures (Macintosh)

Sets of pictures inside Macintosh games that share the same code library: Flashback stores its rooms, objects, letters and people this way, and Mario Teaches Typing uses a close relative named `Pak`. The set is a resource in the program's resource fork. Each picture is a list of short commands with runs, copies and loops.

## How to recognise it

A `PPSS` resource, unpacked if needed, starts with the 16-bit number 0xC211 or 0xC103. If the first bit of the resource isn't set, the whole resource is packed.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| `PPSS`, 0xC211 | commands, with a hot spot | [`Presage.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Presage.cc) |
| `PPSS`, 0xC103 | each picture packed with LZSS, no hot spot | [`Presage.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Presage.cc) |
| `Pak`, 0x8002 | the commands of 0xC211 with another header | [`Presage.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Presage.cc) |
| `Pak`, 0x8101 | black and white, with a mask | [`Presage.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Presage.cc) |

## What opens it

| Program | What it does |
|---|---|
| REminiscence | the rebuilt Flashback engine (C++); reads the pictures from the Macintosh files |
| resource_dasm | tools for Macintosh resources (C++); `render_sprite` saves `PPSS` and `Pak` pictures. Its README says that its author wrote none of his code with AI; a few commits from others are marked so |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [REminiscence, `decode_mac.cpp`](https://github.com/cyxx/REminiscence/blob/947a4dce261aacc4f6ec0c2c90cb9d7e37712c7b/decode_mac.cpp) and [`resource_mac.cpp`](https://github.com/cyxx/REminiscence/blob/947a4dce261aacc4f6ec0c2c90cb9d7e37712c7b/resource_mac.cpp): the unpackers and the resources of Flashback
- [resource_dasm, `Presage.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Presage.cc): all four forms, with comments on the commands
- [resource_dasm, `Presage-LZSS.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/DataCodecs/Presage-LZSS.cc): the packing

## Samples

None recorded yet.

## Original software

- [Flashback](https://archive.org/details/flashback-usa-mac) (Macintosh): the American version
- [Mario Teaches Typing](https://archive.org/details/marioteachestyping_v10_dlmap025x) (Interplay, 1993, Macintosh): version 1.0 on three floppy disks

## Related formats

- [Flashback sprite](../f/flashback-sprite.md): the sprites of the Amiga and MS-DOS versions of Flashback

## Technical specification

Numbers are big-endian. Offsets don't count the 32-bit length that the resource fork puts in front of a resource.

**Packing of the whole resource.** A 32-bit unpacked length, then groups of a flag byte and up to eight items, lowest bit first:

- 0: one byte to copy as it is
- 1: a 16-bit number. The upper 4 bits + 3 are the number of bytes to copy from the data already unpacked. The lower 12 bits + 1 are the distance back, so 0 means the byte just before

There is no window with a start value: the distance counts from the point being written.

**Set.**

| Offset | Size | Meaning |
|---:|---:|---|
| 0 | 2 | 0xC211 or 0xC103 |
| 2 | 2 | number of pictures |
| 4 | 4 | not known |
| 8 | 4 each | place of each picture from the start of the set; 0 = none |

**Picture.** Width and height, 16 bits each. In 0xC211 sets *x* and *y* of the hot spot follow, 16 bits each; they are taken away from the place where the picture is drawn. Then come the pixels, from the top left.

**Commands (0xC211).** Each command is one byte. If bit 7 is set, drawing first moves to the start of the next row. The low 5 bits are a count; if they are 0, a 16-bit count follows. Bits 5 and 6 are the command:

| Bits 6–5 | Meaning |
|---|---|
| 00 | loop. Any count but 1 starts a loop: the commands up to its end are done that many times. Count 1 is the end of the loop |
| 01 | pass over that many clear pixels |
| 10 | repeat the next byte that many times. Count 1 is the end of the picture |
| 11 | that many pixels follow |

Loops can be inside loops. Nothing is added to the counts.

**0xC103.** The picture is width × height bytes, packed as described above but without the unpacked length in front.

**`Pak` sets.** The 16-bit numbers 0x8002 or 0x8101 and the number of pictures, 2 unknown bytes, then the places. A picture has 4 unknown bytes before its width and height. In 0x8101 the width is rounded up to a multiple of 16, and each 16 pixels have a 16-bit mask and 16 bits of colour. A set mask bit is clear, a set colour bit is black.

**Colours of Flashback.** A pixel is a number into groups of 16 colours that the game picks for each level. The colours are in the resource "Flashback colors": 6 bytes, a 16-bit number of colours, then for each a 16-bit number and red, green and blue of 16 bits. The reader uses the upper byte of each.

## Open questions and notes

- REminiscence reads the resource type `PPSS` by name. Its rooms are named "Level 1 Room 5", its title pictures "Title 6" and so on. In the file read for this page all kinds go through the unpacker except title pictures other than number 6.
- The name of the library comes from resource_dasm. No document by its maker was found.
- resource_dasm says that an earlier form of the commands was used in the Macintosh version of Prince of Persia. It has other command numbers, adds 1 to the counts and is used in resources named `SHPD`.

## Sources

- Date: no source
- [REminiscence, `decode_mac.cpp`](https://github.com/cyxx/REminiscence/blob/947a4dce261aacc4f6ec0c2c90cb9d7e37712c7b/decode_mac.cpp)
- [`resource_mac.cpp`](https://github.com/cyxx/REminiscence/blob/947a4dce261aacc4f6ec0c2c90cb9d7e37712c7b/resource_mac.cpp)
- [resource_dasm, `Presage.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Presage.cc)
- [resource_dasm, `Presage-LZSS.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/DataCodecs/Presage-LZSS.cc)
