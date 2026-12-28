---
id: toyota-100-embroidery
name: "Toyota 100 embroidery"
also_known_as: []
kinds: ["vector"]
extensions: ["100", "101"]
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
needs: ["date", "documentation", "original software"]
---

# Toyota 100 embroidery

A pattern for a Toyota embroidery machine, stored stitch by stitch. The file has no header, no name and no colours.

## How to recognise it

Nothing marks the file. The extension is `.100` or `.101` and the length is a multiple of 4. The `.101` samples have 2 more bytes at the end.

## Versions and variants

- `.100`: the form the two open readers were written for. No sample was found.
- `.101`: the same 4-byte records with other control bytes. Neither reader fits them; see below.

Whether `.101` belongs to Toyota isn't settled. The samples were written by a program of Wings Systems, and the related DRAWings 8 PRO calls its `.1??` files "Mitsubishi HD". Stitch Era lists `.100` and `.10O` together under the name Mitsubishi.

Toyota's [`.10o` files](../t/toyota-10o-embroidery.md) have a layout of their own, with 3 bytes per stitch.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [DRAWings 8 PRO](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ) | writes `.1??`, as "Mitsubishi HD" |
| [Stitch Era](https://www.sierra-software.com/downloads/manuals/se20/emb-io-compatibility.html) (Sierra) | in its list, to read and to write, as "Mitsubishi" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. The source of [libembroidery](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-100.c) and [pyembroidery](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/A100Reader.py) is used here. One search found no maker's description and no other open reader.

- [embroidery-ksy: `toyota_100`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/toyota_100/README.md): the records of two `.101` files. Its files and commits have no marks of AI tools

## Samples

- [EmbroidePy sample set](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT licence): five `.101` files, 522 to 1,030 bytes, made with Wings My Editor. The same designs are there in many other formats. Not opened here.

## Original software

Not found. archive.org was searched for Toyota: it has only manuals of the machines. A web search found no download of a Toyota program, and no address of a Toyota site for embroidery that answers.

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

### The `.101` files

embroidery-ksy looked at two samples. The records are the same, byte 1 is always 0, and after the last record come two zero bytes. Byte 0 is:

| Byte 0 | Meaning |
|---|---|
| `83` | move without a stitch |
| `A1`, `C1`, `E1` | stitch; what sets them apart is not known |
| `82`, then `84` | one of each at the end of a colour, probably stop and change of thread |
| `81` | not known, perhaps cut the thread |
| `1F` | end |

One sample has nine pairs of `82` and `84`, and the same design as a `.10o` file has nine changes of thread. The unit is taken to be a tenth of a millimetre.

## Open questions and notes

- Which reader is right about byte 0 in `.100` files is not settled. It needs real files. For `.101` files neither is, except that `1F` is the end, as libembroidery has it.
- The meaning of byte 1 is not known.
- Whether the `.101` samples are for Toyota or for Mitsubishi machines is not known.

## Sources

- Date: no source
- [libembroidery: `format-100.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-100.c), [`emb-format.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/emb-format.c) (the name) and [`format-10o.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-10o.c)
- [pyembroidery: `A100Reader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/A100Reader.py)
- [embroidery-ksy: `toyota_100`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/toyota_100/README.md)
- [EmbroidePy sample set](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e)
- [DRAWings 8 questions and answers](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ)
- [Stitch Era's table of formats](https://www.sierra-software.com/downloads/manuals/se20/emb-io-compatibility.html)
