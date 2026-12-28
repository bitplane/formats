---
id: metacard-livecode-stack
name: "MetaCard and LiveCode stack"
also_known_as: ["Runtime Revolution stack", "REV"]
kinds: ["document, catalogue or container", "raster", "vector"]
extensions: ["mc", "rev", "livecode"]
mime_types: []
platforms: ["Unix", "Windows", "Classic Mac OS"]
developers: ["MetaCard Corporation", "Runtime Revolution", "LiveCode Ltd."]
first_released: "1997"
date_basis: "release year on the ArchiveTeam wiki, for the program"
registry_ids:
  just_solve: "LiveCode"
  pronom: ["fmt/1919 fmt/1920 fmt/1921 fmt/1922 fmt/1923"]
  wikidata: ["Q105861169"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# MetaCard and LiveCode stack

Documents of MetaCard, a program like HyperCard, and of its successors Revolution and LiveCode. A stack has cards with buttons, texts, drawings and pictures. The picture data lie in the file.

## How to recognise it

Newer files start with `REVO` and four digits. Files of MetaCard start with the shell script `#!/bin/sh`, a line feed and `# MetaCard 2.4 stack`. The version number can differ. On the Mac the type code is `RSTK`.

## Versions and variants

| First bytes | Version of the format |
|---|---|
| `#!/bin/sh`, `# MetaCard` | up to 2.4 |
| `REVO2700` | 2.7 |
| `REVO5500` | 5.5 |
| `REVO7000` | 7.0; text is Unicode |
| `REVO8000` | 8.0 |
| `REVO8100` | 8.1 |

Newer versions can also keep a stack as plain text with only the scripts.

## What opens it

| Program | What it does |
|---|---|
| LiveCode | makes and opens the files; the source of the community edition is public |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Source of the LiveCode engine: [versions](https://github.com/livecode/livecode/blob/4606a10ea10b16d5071d0f9f263ccdd7ede8b31d/engine/src/stackfileformat.h), [reading a file](https://github.com/livecode/livecode/blob/4606a10ea10b16d5071d0f9f263ccdd7ede8b31d/engine/src/dispatch.cpp), [stack](https://github.com/livecode/livecode/blob/4606a10ea10b16d5071d0f9f263ccdd7ede8b31d/engine/src/stack3.cpp), [object](https://github.com/livecode/livecode/blob/4606a10ea10b16d5071d0f9f263ccdd7ede8b31d/engine/src/object.cpp), [image](https://github.com/livecode/livecode/blob/4606a10ea10b16d5071d0f9f263ccdd7ede8b31d/engine/src/image.cpp), [run-length code](https://github.com/livecode/livecode/blob/4606a10ea10b16d5071d0f9f263ccdd7ede8b31d/engine/src/irle.cpp), [flag bits](https://github.com/livecode/livecode/blob/4606a10ea10b16d5071d0f9f263ccdd7ede8b31d/engine/src/objdefs.h), [object types](https://github.com/livecode/livecode/blob/4606a10ea10b16d5071d0f9f263ccdd7ede8b31d/engine/src/filedefs.h)
- [ArchiveTeam wiki: LiveCode](http://fileformats.archiveteam.org/wiki/LiveCode)

## Samples

- [Eleven stacks](https://github.com/thorsted/PRONOM_Research/tree/1da3769e7a1c3596b0746edbaa9e67a271b8fd28/Submissions/LiveCode%20Stack/Samples), one of MetaCard (`mcdemo2.mc`), four of Revolution (`.rev`) and six of LiveCode (`.livecode`), with the version in each name

## Original software

- [Wikipedia: MetaCard](https://en.wikipedia.org/wiki/MetaCard)
- [Wikipedia: LiveCode](https://en.wikipedia.org/wiki/LiveCode)

## Related formats

- [HyperCard stack](../h/hypercard-stack.md): the program that inspired this one; LiveCode can import its stacks

## Technical specification

From the source of the LiveCode engine. All numbers are big-endian. This page covers the start of the file, the part all objects share, and the pictures.

**Text.** Before version 7.0: 16-bit length with a final zero byte counted, then the bytes. From 7.0: UTF-8 with a 15-bit length. If the top bit of the length is set, a second 16-bit word follows. The length is then the low 15 bits of the first word plus the second word × 32768.

**Start of the file**

| Size | Contents |
|---|---|
| 8 or 255 | `REVO` header, or the shell script |
| 1 | character set of the text: 1 Mac, 0 ISO Latin 1 |
| 1 | 1 home stack, 2 other stack |
| 2 + n | a text, empty |
| 1 | 3 stack, 22 encrypted stack |

Then come the stack, its cards and objects, and the stacks inside it. Each object starts with one byte for its type:

| Type | Object | Type | Object |
|---|---|---|---|
| 0 | end | 15 | scroll bar |
| 4 | card | 16 | magnifier |
| 5 | group | 17 | colour palette |
| 6 | end of group | 18 | graphic |
| 7 | reference from a card to an object | 19 | EPS picture |
| 8 | button | 20 | sound |
| 10 | field | 21 | film |
| 14 | image | 23 | player |
| | | 28 | widget |

**Part that all objects share**

| Size | Contents |
|---|---|
| 4 | object number |
| text | name |
| 4 | flags |
| 2, 2 | font number and line height, if flag bit 3 is set (versions after 1.3) |
| text | script, if flag bit 4 is set |
| 2 | flags for the colours |
| 2 | number of colours |
| per colour | red, green, blue (16 bits each), then a text with its name |
| 2 | low 4 bits: number of patterns; the other bits are flags for what follows |
| 4 each | image numbers of the patterns |
| 2, 2, 2, 2 | x, y (signed), width, height |

Then, for each of these flag bits that is set:

| Bit | Contents |
|---|---|
| 15 | custom properties, before 7.0 |
| 14 | border width, 1 byte |
| 13 | shadow offset, 1 byte |
| 12 | help text |
| 11 | second number, 2 bytes |
| 10 | way of drawing, 1 byte |
| 4 | 32-bit length and that many bytes |
| 8 | script with a 32-bit length; read only if bit 4 is not set |
| 5 | opacity, 1 byte |

From version 2.7 one more byte follows, which is no longer used.

**Image.** After the shared part, with flag bits of the object:

| Flag bits | Meaning |
|---|---|
| 15 | true colour |
| 16 | the picture is in another file; only a text with its name follows |
| 17, 18 | 0 own run-length code, 1 GIF, 2 JPEG, 3 PNG |
| 20 | a repeat count for animations is present |
| 22 | PICT |
| 23 | the size of the picture is present |
| 26 | an angle is present |

If the picture is in this file, there are two forms:

- With GIF, JPEG, PNG, PICT, true colour or more than 8 colours: signed 16-bit repeat count (if bit 20), 32-bit size, data.
- Else: for each colour a 32-bit size and the data of one plane.

Both go on with a 32-bit size and the mask (size 0 = no mask), and with 16-bit width and height if bit 23 is set. Without bit 23 the size of the object counts. An image without colours, compression and true colour has none of these fields.

Every image ends with the signed 16-bit x and y of the hot spot and, if bit 26 is set, the 16-bit angle. Custom properties follow.

**Run-length code.** The low 7 bits of a control byte are a count. With bit 7 set, the next unit is repeated that many times. Otherwise that many units follow. Rows go from top to bottom.

| Picture | Units and rows |
|---|---|
| plane, 1 to 8 colours, and the mask | bytes; 1 bit per pixel, left pixel in the highest bit, rows filled up to 4 bytes |
| 9 to 16 colours | bytes with two pixels, left pixel in the low 4 bits, rows filled up to a whole byte |
| 17 to 256 colours | bytes, one per pixel, no filling |
| true colour | 4 bytes: alpha, red, green, blue |

A plane bit of 1 sets the pixel to the colour of that plane. A mask bit of 1 means visible. The colours are those of the shared part. Only the high byte of each colour value is used.

## Open questions and notes

None recorded yet.

## Sources

- [versions](https://github.com/livecode/livecode/blob/4606a10ea10b16d5071d0f9f263ccdd7ede8b31d/engine/src/stackfileformat.h)
- [reading a file](https://github.com/livecode/livecode/blob/4606a10ea10b16d5071d0f9f263ccdd7ede8b31d/engine/src/dispatch.cpp)
- [stack](https://github.com/livecode/livecode/blob/4606a10ea10b16d5071d0f9f263ccdd7ede8b31d/engine/src/stack3.cpp)
- [object](https://github.com/livecode/livecode/blob/4606a10ea10b16d5071d0f9f263ccdd7ede8b31d/engine/src/object.cpp)
- [image](https://github.com/livecode/livecode/blob/4606a10ea10b16d5071d0f9f263ccdd7ede8b31d/engine/src/image.cpp)
- [run-length code](https://github.com/livecode/livecode/blob/4606a10ea10b16d5071d0f9f263ccdd7ede8b31d/engine/src/irle.cpp)
- [flag bits](https://github.com/livecode/livecode/blob/4606a10ea10b16d5071d0f9f263ccdd7ede8b31d/engine/src/objdefs.h)
- [object types](https://github.com/livecode/livecode/blob/4606a10ea10b16d5071d0f9f263ccdd7ede8b31d/engine/src/filedefs.h)
- [ArchiveTeam wiki: LiveCode](http://fileformats.archiveteam.org/wiki/LiveCode)
