---
id: microsoft-actor
name: "Microsoft Actor (Office 97 assistants, Microsoft Bob)"
also_known_as: ["ACT", "ACP", "Office Assistant actor"]
kinds: ["animation"]
extensions: ["act", "acp", "ani"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "1995"
date_basis: "sourced: Microsoft Bob came out on 10 March 1995 (Wikipedia)"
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

# Microsoft Actor (Office 97 assistants, Microsoft Bob)

The moving helpers of Microsoft Bob and of Office 97, such as the paper clip Clippit. A file has the pictures, the sounds, the movements and some texts of one figure. Office 2000 replaced it with [Microsoft Agent](../m/microsoft-agent-character.md).

## How to recognise it

Begins with `LP`, then 1 (Bob) or 2 (Office 97) as a number of 2 bytes, low byte first.

## Versions and variants

| Version | Used by | Differences |
|---|---|---|
| 1.0 | Microsoft Bob | texts in the code page of Windows |
| 2.2 | Office 97, and later programs with such figures | texts in UTF-16; tables with colours and with movements between two poses |

`.acp` files are small previews with the same layout. Bob also has `.ani` files of this kind for things in its rooms. The [animated cursors](../w/windows-animated-cursor.md) of Windows have the same ending, but are another format.

## What opens it

| Program | What it does |
|---|---|
| [robert.js](https://github.com/Treeki/robert.js) (web page) | plays the figures made of metafiles |
| [bentwire](https://github.com/mschabhuettl/bentwire) (Linux) | changes all figures to its own form. Its description says that it was built with the help of AI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Ash Wolf: [`robert.js`](https://github.com/Treeki/robert.js/blob/58c135f0ab23811590766dc8ed27c2fc83ce0d76/robert.js), a reader of 2018
- bentwire: [`act-format.md`](https://github.com/mschabhuettl/bentwire/blob/90fb5bef63ab9ed5f9bd8d47514dcd475d6408f9/docs/research/act-format.md), a long description from a study of Microsoft's program and 55 files, and the reader [`act.rs`](https://github.com/mschabhuettl/bentwire/blob/90fb5bef63ab9ed5f9bd8d47514dcd475d6408f9/crates/agent-formats/src/act.rs) with [`lz.rs`](https://github.com/mschabhuettl/bentwire/blob/90fb5bef63ab9ed5f9bd8d47514dcd475d6408f9/crates/agent-formats/src/act/lz.rs)

## Samples

None recorded yet.

## Original software

- [Microsoft Bob](https://archive.org/details/Microsoft_Bob_OEM_57835OEM_CDRM1281770) (1995, Windows): disc for makers of computers
- [Microsoft Bob, installer](https://archive.org/details/msbobinstallaio) (1995)
- [Office 97 Professional, upgrade](https://archive.org/details/office-97-pro_202602) (Windows), Korean
- [Earl the Cat](https://archive.org/details/earl_20200322): an extra assistant for Office 97

None of them was opened for this page.

## Related formats

- [Microsoft Agent character](../m/microsoft-agent-character.md): the format after it, with the same packing
- [Windows Metafile](../w/windows-metafile.md): the format of the drawn parts

## Technical specification

Numbers have the low byte first.

**File**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `LP` |
| 2 | 2 | version, 1 or 2 |
| 4 | 2 | second part of the version |
| 6 | 2 | number of figures *n*, always 1 |
| 8 | 2 | size of the names |
| 10 | 4 × (*n* + 1) | where each figure starts in the file. The last number is the size of the file |
| | | names, each with a zero at the end, then the figures |

**Header of a figure**, 70 bytes. All places in a figure count from its start.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | 0x46, the size of the header |
| 0x02 | 2 | kind: 7 Office, 1 or 2 Bob |
| 0x04 | 2 | number of the pose at rest |
| 0x06 | 2 | number of the movement at rest, 1 |
| 0x08 | 4 | width and height of the drawing area (2 each), mostly 2880 × 2160 |
| 0x0C | 4 | width and height of the window in pixels (2 each) |
| 0x10 | 22 | other values, partly unknown |
| 0x26 | 8 | pictures: data, list |
| 0x2E | 8 | sounds: data, list |
| 0x36 | 8 | movements: data, list |
| 0x3E | 8 | texts: data, list |

Each of the last four lines has two places of 4 bytes. The parts follow each other in this order.

In version 2.2 two tables follow the header:

- colours of the metafiles: number *n* (4), *n* × red, green, blue, 0, then *n* × 2 bytes FF FF
- movements between poses: number *m* (4), pose at rest (2), *m* × pose before, pose after, movement (2 each)

**Lists of pictures and sounds.** A row of numbers with 4 bytes: where each entry starts, counted from the start of its data. One more number at the end gives the end of the last entry. For pictures the two highest bits are a number from 0 to 3, which picture of a pack is meant. Neighbours can then have the same place.

**Pictures.** The first bytes say what it is:

- **14 00**: a pose made of parts. The number of parts (2), then for each part the number of a picture (2) and left, top, right, bottom in the drawing area (2 each, with a sign). The first part is at the back.
- **D7 CD C6 9A**: a Windows metafile with the header of 22 bytes for its size
- `DCIK` or `MNAK`: one bitmap, or a pack of several

**Bitmaps.** After the four letters comes the unpacked size (4). `MNAK` then has the number of pictures (4) and where the second and all later ones start in the unpacked data (4 each). The rest is packed.

The packed data starts with a byte 0. After it come bits, the lowest bit of each byte first. In a number the first bit is the lowest, too.

1. A bit 0: the next 8 bits are one byte.
2. A bit 1: copy from what was unpacked before. Count the bits 1 that follow, up to three. A 0 after fewer than three is used up.

| Bits 1 | Distance | Shortest copy |
|---|---|---|
| 0 | 6 bits + 1 | 2 |
| 1 | 9 bits + 65 | 2 |
| 2 | 12 bits + 577 | 2 |
| 3 | 20 bits + 4673 | 3 |

3. The distance counts back from the next free place, so 1 is the last byte. If all 20 bits are 1, the data ends.
4. For the length count the bits 1 up to the next 0, at most 11. Call this *j*. Read a number of *j* bits. The length is the shortest copy + this number + 2^*j* − 1.

An unpacked picture has width, height and flags (4 bytes each), then the pixels. Flag 1 means runs, flag 2 plain bytes. In runs a byte from 1 to 127 means that the next byte comes that many times. From 128 on, the lower 7 bits are the number of plain bytes that follow. 0 is the end.

A pixel is one byte. The rows go from the bottom to the top, each filled up to a multiple of 4 bytes. The runs also cover the filling. The 256 colours aren't in the file. They are fixed, in the program file `MSO97.DLL`, and bentwire's description lists them. Colour 10 is transparent.

**Sounds** are whole WAV files.

**Lists of movements and texts**: number of groups *g* (4), then *g* × number of the group, how many entries, first entry (2 each). After the groups come the entries: place in the data (4) and size (2). A group with several entries has variants, and one is chosen by chance.

**A movement**: 2 bytes (00 01), number of steps (2), then steps with 6 bytes: kind, *a*, *b* (2 each).

| Kind | Meaning |
|---|---|
| 0 | show pose *a* for *b* milliseconds. *a* = 65535 shows nothing |
| 1 | go to step *a* with a chance of *b* in 32768 |
| 2 | play sound *a* |
| 3 | go to step *a* if a value of the program is *b* |
| 4 | go to step *a* at a time of day: 0 morning, 1 day, 2 evening, 3 night |

Steps count from 0. A step 1 with a chance of 0 is the way out when the program wants to end the movement early.

## Open questions and notes

- robert.js and bentwire agree on the parts of the file, the poses and the kinds 0 to 2. Only bentwire reads bitmaps, the two tables of version 2.2 and the kinds 3 and 4.
- robert.js takes the entries of the groups in the order of the groups. bentwire uses the number of the first entry, and says that the order differs in many files.
- bentwire's description says that the size inside some metafiles is wrong, so the size from the list counts.

## Sources

- Date: <https://en.wikipedia.org/wiki/Microsoft_Bob>
- <https://github.com/Treeki/robert.js/blob/58c135f0ab23811590766dc8ed27c2fc83ce0d76/README.md>
- <https://en.wikipedia.org/wiki/Office_Assistant>
- [`robert.js`](https://github.com/Treeki/robert.js/blob/58c135f0ab23811590766dc8ed27c2fc83ce0d76/robert.js)
- [`act-format.md`](https://github.com/mschabhuettl/bentwire/blob/90fb5bef63ab9ed5f9bd8d47514dcd475d6408f9/docs/research/act-format.md)
- [`act.rs`](https://github.com/mschabhuettl/bentwire/blob/90fb5bef63ab9ed5f9bd8d47514dcd475d6408f9/crates/agent-formats/src/act.rs)
- [`lz.rs`](https://github.com/mschabhuettl/bentwire/blob/90fb5bef63ab9ed5f9bd8d47514dcd475d6408f9/crates/agent-formats/src/act/lz.rs)
