---
id: zsk-usa-embroidery
name: "ZSK USA embroidery"
also_known_as: ["ZSK"]
kinds: ["vector"]
extensions: ["zsk"]
mime_types: []
platforms: []
developers: ["ZSK"]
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

# ZSK USA embroidery

A pattern for a ZSK embroidery machine, with the colours of the threads and 3 bytes for each stitch.

## How to recognise it

No signature is known. The list of colours starts at byte 560.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |

pyembroidery has the name in its list but no reader. Embird and Wilcom's manual don't list the extension.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no other description. One reader is used here:

- [libembroidery: `format-zsk.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-zsk.c)

## Samples

None recorded yet.

## Original software

- [EPCwin 7.1](https://www.zsk.de/upload/EPCwin71/EPCwin7-10-CD-Image.zip) (346,494,050 bytes), ZSK, Windows
- [EPCwin 6.0.6](https://www.zsk.de/upload/Update6x/UpdateNormal/EPCwinInstallation_060006.zip) (129,903,674 bytes)

Both stand on the maker's [download page](https://www.zsk.de/en/software/epc-win/epcwin-download/). The program needs a USB dongle. Not checked that it writes this format.

## Related formats

- [ZSK TC embroidery](../z/zsk-tc-embroidery.md): another ZSK file, with the same bits in its records

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 560 | not read |
| 560 | 76 each | colours: a number that isn't 0, red, green, blue, then 72 bytes that the reader skips |
| after the last colour | 1 | 0 |
| then | 46 | not read |
| then | 3 each | stitch records |

One record is a control byte, the horizontal move and the vertical move. Moves are in tenths of a millimetre and count from the last position.

| Bit of the control byte | Meaning |
|---|---|
| `08` | the horizontal move is negative |
| `04` | the vertical move is negative |
| `02` | move without a stitch |
| `20` | command, in the second byte: 2 cut the thread, `FF` end, any other a change of thread. The third byte is then the number of the new colour, or 0 to keep it |

## Open questions and notes

- The reader's author did not know what else the second byte of a command can mean.

## Sources

- Date: no source
- [pyembroidery: `EmbPattern.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/EmbPattern.py): the list with the name
- [libembroidery: `format-zsk.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-zsk.c)
