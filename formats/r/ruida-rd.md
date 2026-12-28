---
id: ruida-rd
name: "Ruida laser cutter job"
also_known_as: ["RD", "RDWorks output"]
kinds: ["vector"]
extensions: ["rd"]
mime_types: ["application/x-rd"]
platforms: ["Ruida laser controllers", "Windows"]
developers: ["Ruida"]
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
needs: ["date", "developer", "samples"]
---

# Ruida laser cutter job

Jobs for laser cutters with a controller made by Ruida. The file is a list of moves and cuts with speed and power, so it can be drawn as a picture of lines. MeerK40t calls it the "RDWorks File", after the Windows program that writes it.

## How to recognise it

No fixed first bytes. All bytes are scrambled, and the key depends on the controller, see below.

## Versions and variants

| Key | Controller |
|---|---|
| `88` | what MeerK40t uses if it is told nothing else |
| `11` | 634XG |
| `38` | other controllers, not named |

## What opens it

| Program | What it does |
|---|---|
| [MeerK40t](https://github.com/meerk40t/meerk40t/blob/d511944e08788e88077727f682957759884ff5ca/meerk40t/ruida/loader.py) (Python) | opens the file and lists its commands. Its reader also turns them into moves and cuts for a laser |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MeerK40t: `rdjob.py`](https://github.com/meerk40t/meerk40t/blob/d511944e08788e88077727f682957759884ff5ca/meerk40t/ruida/rdjob.py), source of the reader and writer
- [MeerK40t: notes on Ruida](https://github.com/meerk40t/meerk40t/blob/d511944e08788e88077727f682957759884ff5ca/meerk40t/ruida/README.md)
- [Ruida, manuals](http://www.rd-acs.com/download?type=manual), in Chinese: the manual of RDWorks 8 is among them

## Samples

None recorded yet.

## Original software

- [RDWorks V8](http://www.rd-acs.com/download?type=software) (Windows): Ruida's own page, with version 8.01.72 in December 2026

The page has other programs by Ruida too.

## Related formats

- [HP-GL](../h/hp-gl.md): a language for plotters, which also lists moves and lines

## Technical specification

From MeerK40t's source.

**Unscrambling.** For each byte: take 1 away (0 becomes 255), XOR with the key, then swap the highest and the lowest bit.

**Finding the key.** About half of the bytes in a job are 0. A 0 is stored as the key plus 1. So the key is the most common byte less 1.

**Commands.** A byte of `80` or more starts a command. The bytes after it are below `80` and hold seven bits each, the high ones first.

| Argument | Bytes | Meaning |
|---|---|---|
| position | 5 | the low 32 bits, with sign, in micrometres |
| step | 2 | 14 bits with sign, in micrometres |
| power | 2 | 14 bits. 16383 is 100 % |
| speed | 5 | micrometres per second |
| time | 5 | microseconds |
| colour | 5 | red in the lowest eight bits, then green, then blue |
| layer | 1 | number of the layer |

| Command | Arguments | Meaning |
|---|---|---|
| `88` | position x, y | move |
| `89` | step x, y | move by a step |
| `8A`, `8B` | step | move in x, in y only |
| `A8` | position x, y | cut |
| `A9` | step x, y | cut by a step |
| `AA`, `AB` | step | cut in x, in y only |
| `C6 01`, `C6 02` | power | least and most power of laser 1 |
| `C6 31`, `C6 32` | layer, power | the same for one layer |
| `C9 02` | speed | speed |
| `C9 04` | layer, speed | speed of one layer |
| `CA 01 00` | | end of a layer |
| `CA 02` | layer | the layer that follows |
| `CA 05` | colour | colour |
| `CA 06` | layer, colour | colour of one layer |
| `CA 22` | layer | highest layer |
| `D8 00` | | start |
| `D8 10`, `D8 11`, `D8 12` | | positions count from the machine's zero, from the anchor point, from the present position |
| `E7 03`, `E7 07` | position x, y | top left and bottom right of the job |
| `E7 52`, `E7 53` | layer, position x, y | smallest and largest point of a layer |
| `EB` | | end of a group |
| `E7 00` | | end of a block |
| `D7` | | end of the file |

There are many more commands in the source, for delays, further lasers and repeated copies.

## Open questions and notes

- MeerK40t's notes call its support for these machines incomplete.
- Some commits in the MeerK40t project are marked as written with an AI program. Whether that touches this reader was not checked.

## Sources

- Date: no source
- [MeerK40t: `rdjob.py`](https://github.com/meerk40t/meerk40t/blob/d511944e08788e88077727f682957759884ff5ca/meerk40t/ruida/rdjob.py)
- [MeerK40t: `loader.py`](https://github.com/meerk40t/meerk40t/blob/d511944e08788e88077727f682957759884ff5ca/meerk40t/ruida/loader.py): MIME type and ending
- [MeerK40t: notes on Ruida](https://github.com/meerk40t/meerk40t/blob/d511944e08788e88077727f682957759884ff5ca/meerk40t/ruida/README.md)
