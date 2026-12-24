---
id: wilcom-t09-embroidery
name: "Wilcom T09 embroidery"
also_known_as: ["Wilcom Pfaff", "Wilcom KSM"]
kinds: ["vector"]
extensions: ["t09"]
mime_types: []
platforms: []
developers: ["Wilcom"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Wilcom T09 embroidery

A pattern for a Pfaff embroidery machine, in one of the files Wilcom's software made for punching paper tapes. It has 3 bytes for each stitch.

## How to recognise it

Nothing fixed is known. The stitches start at byte 12.

## Versions and variants

`.t09` is one of a family. Wilcom's manual lists it among the older formats it still reads and writes, "to create paper tapes":

| Extension | Machine | Format on the tape |
|---|---|---|
| `.t01` | Tajima | [DST](../w/wilcom-t01-embroidery.md) |
| `.t03` | Barudan | [DSB](../b/barudan-dsb-embroidery.md) |
| `.t04` | Zangs | not said |
| `.t05` | ZSK | DSZ |
| `.t09` | Pfaff | [KSM](../p/pfaff-ksm-embroidery.md) |
| `.t10` | Plauen | not said |
| `.t15` | Saurer | not said |

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-5.htm) | in its list, to read and to write |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |

pyembroidery has no reader for it.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Wilcom's manual describes the use of the format, not the layout. One search found no other description. One reader is used here:

- [libembroidery: `format-t09.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-t09.c)
- [Wilcom EmbroideryStudio: Wilcom file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-5.htm)

## Samples

None recorded yet.

## Original software

- Wilcom's embroidery design software. [EmbroideryStudio's manual](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-5.htm) lists the format.

## Related formats

- [Pfaff KSM embroidery](../p/pfaff-ksm-embroidery.md)
- [Wilcom T01 embroidery](../w/wilcom-t01-embroidery.md): the same kind of file for Tajima machines
- [Wilcom tape codes](../w/wilcom-tape-codes.md): the same for Barudan, Zangs, ZSK, Plauen and Saurer

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | not read, so the meaning is not known |
| 12 | 3 each | stitch records |

One record is the vertical move, the horizontal move and a control byte. Moves count from the last position, in tenths of a millimetre.

| Control byte | Meaning |
|---|---|
| 0 | end |
| bit 4 (`10`) set | stop |
| bit 5 (`20`) set | the vertical move is negative |
| bit 6 (`40`) set | the horizontal move is negative |

Everything else is a stitch.

## Open questions and notes

- The control byte of an ordinary stitch must be something other than 0, since 0 is the end. The reader doesn't say what it is.

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [libembroidery: `format-t09.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-t09.c)
- [Wilcom EmbroideryStudio: Wilcom file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-5.htm)
