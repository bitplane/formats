---
id: brother-fcm-cutting
name: "Brother FCM cutting data"
also_known_as: ["FCM", "VCM", "ScanNCut cutting data"]
kinds: ["vector"]
extensions: ["fcm"]
mime_types: []
platforms: []
developers: ["Brother"]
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
needs: ["date", "original software", "versions"]
---

# Brother FCM cutting data

The drawing that a Brother cutting machine such as ScanNCut follows. It holds outlines made of lines and curves, and says for each whether to cut, draw, emboss or something else. It also has a small preview picture. Brother's program Canvas Workspace writes it.

## How to recognise it

The file starts with `#FCM`, or `#VCM` for a second form. Four characters of version follow: TrID knows files with `0100`.

Other files end in `.fcm` too, among them the recorded movies of the game emulator FCE Ultra.

## Versions and variants

`#FCM` and `#VCM` have the same layout in the open library. What sets them apart isn't said.

Canvas Workspace keeps its own work in another file, `.cwprj`, with everything that is needed for editing. It is turned into FCM when the drawing goes to the machine. How a CWPRJ file is built was not found.

## What opens it

| Program | What it does |
|---|---|
| Canvas Workspace (Brother) | writes |
| [fcmlib](https://github.com/justjanne/fcmlib/tree/c0f6e5e4ce990c48a6a2f521bc66fc65ea2178fc) (Rust, open source, MPL 2.0) | reads and writes |
| [Embird](https://www.embird.net/sw/embird/formats.htm) (Windows, Mac) | has it in its list of formats |
| [Embroidery programs supported by OESD](https://support.oesd.com/article/152-formats-supported) | open and save |
| [Pro-Stitcher Designer](https://www.sewingmachinesplus.com/media/products/handi_quilter/pro-stitcher-designer/manual.pdf) (Windows) | imports |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [fcmlib's source](https://github.com/justjanne/fcmlib/tree/c0f6e5e4ce990c48a6a2f521bc66fc65ea2178fc/src): its author aims at the same bytes that Canvas Workspace writes
- [TrID: definition of the file type](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28fcm%29%20%28application_octet-stream%29%20Brother%20Cutting%20Machine%20data.yaml): the first eight bytes
- [What file format can be used in CanvasWorkspace?](https://support.brother.com/g/b/faqend.aspx?c=au&faqid=faqh00100943_000&lang=en&prod=hf_sdx2250deas), Brother's list, with the difference between CWPRJ and FCM

## Samples

- [fcmlib's test files](https://github.com/justjanne/fcmlib/tree/c0f6e5e4ce990c48a6a2f521bc66fc65ea2178fc/tests/samples/brother): more than 1,000 files. The library's licence doesn't cover them

## Original software

- [CanvasWorkspace](https://canvasworkspace.brother.com/en), a web service of Brother. Only its first page was looked at
- [Brother's page on its formats](https://support.brother.com/g/b/faqend.aspx?c=au&faqid=faqh00100943_000&lang=en&prod=hf_sdx2250deas), which leads to the program for the computer. The way to the installer refuses automated readers

In December 2026 archive.org was searched for the program too, without a result.

## Related formats

None recorded yet.

## Technical specification

All of this is from fcmlib's code. Numbers have their low byte first and are 32 bits wide if nothing else is said. A point is two signed 32-bit numbers, x and y. The code doesn't give the unit.

A file is a header, the cutting data and a table of pieces.

### Header

| Size | Meaning |
|---|---|
| 4 | `#FCM` or `#VCM` |
| 4 | version, as text |
| 4 | number of the content |
| 4 | length of the rest of the header |
| 8 | short name, filled up with zeros |
| 1 + 2 each | long name: a count, then UTF-16 |
| 1 + 2 each | author, the same way |
| 1 + 2 each | copyright, the same way |
| 1 | width of a block of the preview |
| 1 | height of a block |
| 4 + data | preview: length, then the bytes. Their coding isn't worked out |
| 8 | what made the file: `1APP` or `1WEB` and a version, or the number of a machine and a version |
| 4 | print-to-cut, 0 or 1. May be missing |

### Cutting data

| Size | Meaning |
|---|---|
| 4 | 0x10 to cut, 0x38 to print and cut |
| 4 | number of the mat |
| 4 | width |
| 4 | height |
| 4 | width of the seam allowance |

A print-and-cut file goes on with a number that says if the marks for lining up are needed, a count of marks, and a point for each mark.

### Table of pieces

| Size | Meaning |
|---|---|
| 4 | count of pieces |
| 4 each | place of each piece, counted from the end of this table |
| 4 | length of all pieces |
| 4 | count again |
| 2 each | number of each piece |

### Piece

| Size | Meaning |
|---|---|
| 8 | 0 |
| 4 | width |
| 4 | height |
| 4 | 1 if six 32-bit floats of a transform follow |
| 0 or 24 | the transform |
| 4 | limit for making it bigger |
| 4 | limit for making it smaller |
| 4 | restrictions, see below |
| 4 | length of the label, 4 |
| 4 | the label: 1 and three characters, or all 0 |
| 4 | count of paths |

Each path has its length in front.

| Restriction | Meaning |
|---|---|
| 0x1 | licensed design |
| 0x2 | seam allowance |
| 0x4 | the seam allowance can't be set |
| 0x20 | the code has two names for it: one about keeping the proportions, one about automatic layout |
| 0x40 | test pattern |
| 0x80 | no editing |
| 0x100 | the tool can't be changed |

### Path

| Size | Meaning |
|---|---|
| 4 | length of the next field, 4 |
| 4 | tool, see below |
| 4 | count of outlines |
| 4 | count of rhinestones |
| 4 | diameter of the rhinestones; 0x3F000000 if there are none |
| 8 | the starting point, only if there are outlines |
| varies | the outlines |
| 8 each | a point for each rhinestone |

An outline is a kind, a count and that many parts. Kind 0 is straight lines, and each part is the end point. Kind 1 is Bézier curves, and each part is two control points and the end point. Every part starts where the last one ended.

| Tool | Meaning |
|---|---|
| 0x1 | open path |
| 0x2 | cut |
| 0x4 | draw |
| 0x8 | seam allowance |
| 0x10 | rhinestones |
| 0x20 | fill |
| 0x40 | line up automatically |
| 0x1000 | draw only |
| 0x2000 | emboss |
| 0x4000 | foil |
| 0x8000 | perforate |

## Open questions and notes

- The preview picture's coding and the unit of the points aren't known.
- fcmlib's writer counts a name in UTF-8 bytes but stores it as UTF-16, so a name with other than plain ASCII letters gets a wrong count.

## Sources

- Date: not found
- [fcmlib](https://github.com/justjanne/fcmlib/tree/c0f6e5e4ce990c48a6a2f521bc66fc65ea2178fc): version of 25 February 2024
- [fcmlib: `file_header.rs`](https://github.com/justjanne/fcmlib/blob/c0f6e5e4ce990c48a6a2f521bc66fc65ea2178fc/src/file_header.rs), [`cut_data.rs`](https://github.com/justjanne/fcmlib/blob/c0f6e5e4ce990c48a6a2f521bc66fc65ea2178fc/src/cut_data.rs), [`piece_table.rs`](https://github.com/justjanne/fcmlib/blob/c0f6e5e4ce990c48a6a2f521bc66fc65ea2178fc/src/piece_table.rs), [`piece.rs`](https://github.com/justjanne/fcmlib/blob/c0f6e5e4ce990c48a6a2f521bc66fc65ea2178fc/src/piece.rs), [`path.rs`](https://github.com/justjanne/fcmlib/blob/c0f6e5e4ce990c48a6a2f521bc66fc65ea2178fc/src/path.rs)
- [TrID: definition of the file type](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28fcm%29%20%28application_octet-stream%29%20Brother%20Cutting%20Machine%20data.yaml)
- [Embird: supported formats](https://www.embird.net/sw/embird/formats.htm)
- [OESD: formats supported](https://support.oesd.com/article/152-formats-supported)
- [Brother: file formats of CanvasWorkspace](https://support.brother.com/g/b/faqend.aspx?c=au&faqid=faqh00100943_000&lang=en&prod=hf_sdx2250deas)
- [What file format can be used in CanvasWorkspace?](https://support.brother.com/g/b/faqend.aspx?c=au&faqid=faqh00100943_000&lang=en&prod=hf_sdx2250deas)
