---
id: toyota-100-embroidery
name: "Toyota 100 embroidery"
also_known_as: []
kinds: ["vector"]
extensions: ["100"]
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

# Toyota 100 embroidery

A pattern for a Toyota embroidery machine, stored stitch by stitch. The file has no header, no name and no colours.

## How to recognise it

Nothing marks the file. The extension is `.100` and the length is a multiple of 4.

## Versions and variants

None found. Toyota's [`.10o` files](../t/toyota-10o-embroidery.md) have a layout of their own, with 3 bytes per stitch.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. The source of [libembroidery](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-100.c) and [pyembroidery](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/A100Reader.py) is used here. One search found no maker's description and no other open reader.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Toyota 10o embroidery](../t/toyota-10o-embroidery.md): Toyota's other stitch file
- [Tajima DST embroidery](../t/tajima-dst-embroidery.md): another stitch file without colours

## Technical specification

The file is a list of 4-byte records, to the end of the file.

| Byte | Meaning |
|---|---|
| 0 | what to do |
| 1 | not used by either reader, meaning not known |
| 2 | horizontal move |
| 3 | vertical move |

Moves count from the last position, in tenths of a millimetre. The top bit is the sign: values above 128 mean minus (value − 128). So one record can move up to 12.7 mm.

The two readers do not agree on byte 0:

| Byte 0 | libembroidery | pyembroidery |
|---|---|---|
| lowest bit clear | stop, for a change of thread | change of thread, and the move is dropped |
| `1F` | end of the pattern | move without a stitch |
| `61` | stitch | stitch |
| any other odd value | stitch | move without a stitch |

A note in libembroidery's code says that telling moves from stitches still needs work. They also turn the vertical axis differently: pyembroidery flips the sign of byte 3, libembroidery does not. The two may simply count up and down in opposite ways.

libembroidery looks for the thread colours in a separate file next to the pattern.

## Open questions and notes

- Which reader is right about byte 0 is not settled. It needs real files.
- The meaning of byte 1 is not known.

## Sources

- Date: no source
- [libembroidery: `format-100.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-100.c), [`emb-format.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/emb-format.c) (the name) and [`format-10o.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-10o.c)
- [pyembroidery: `A100Reader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/A100Reader.py)
