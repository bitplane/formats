---
id: toyota-10o-embroidery
name: "Toyota 10o embroidery"
also_known_as: ["10O", "Toyota Embroidery Format"]
kinds: ["vector"]
extensions: ["10o"]
mime_types: []
platforms: []
developers: ["Toyota"]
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

# Toyota 10o embroidery

A pattern for a Toyota embroidery machine, stored stitch by stitch, with 3 bytes for each. It has no name and no colours.

## How to recognise it

Nothing fixed is known. The extension is `.10o`, with the letter o at the end. A first record with the control byte `8A` is a start marker, according to one reader.

## Versions and variants

None found. Toyota's [`.100` files](../t/toyota-100-embroidery.md) have a layout of their own, with 4 bytes per stitch.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found nothing from Toyota. The source of two readers is used here:

- [pyembroidery: `A10oReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/A10oReader.py)
- [libembroidery: `format-10o.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-10o.c)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Toyota 100 embroidery](../t/toyota-100-embroidery.md): Toyota's other stitch file
- [Tajima DST embroidery](../t/tajima-dst-embroidery.md): another stitch file without colours

## Technical specification

The file is a list of 3-byte records, from its first byte to an end record.

| Byte | Meaning |
|---|---|
| 0 | control |
| 1 | vertical move, 0 to 255 |
| 2 | horizontal move, 0 to 255 |

Moves count from the last position, in tenths of a millimetre. Bit 5 of the control byte (`20`) makes the horizontal move negative, bit 6 (`40`) the vertical one. pyembroidery turns the vertical axis over, libembroidery does not.

The two readers differ on the rest of the control byte:

| Control byte | pyembroidery | libembroidery |
|---|---|---|
| lowest 5 bits 0 | stitch | stitch |
| lowest 5 bits `10` | move without a stitch | stitch |
| `81` | cut the thread | cut the thread |
| `82` | stop | stitch |
| `85` | change of thread | stop |
| `87` | end | end |
| `8A` | start | stitch |
| `91`, `F8` | not known, so it ends the pattern | end |
| other values with bit 0 set | not known, so it ends the pattern | cut the thread, or stop if bit 2 is set too |
| any other | not known, so it ends the pattern | stitch |

libembroidery looks for the thread colours in a separate file next to the pattern.

## Open questions and notes

- pyembroidery names more of the control bytes. Which reader is right has not been checked with real files.

## Sources

- Date: no source
- [pyembroidery: `A10oReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/A10oReader.py)
- [libembroidery: `format-10o.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-10o.c)
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
