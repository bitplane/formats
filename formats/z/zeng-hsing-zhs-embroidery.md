---
id: zeng-hsing-zhs-embroidery
name: "Zeng Hsing ZHS embroidery"
also_known_as: ["ZHS"]
kinds: ["vector"]
extensions: ["zhs"]
mime_types: []
platforms: []
developers: ["Zeng Hsing"]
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
needs: ["date", "documentation"]
---

# Zeng Hsing ZHS embroidery

A pattern for home embroidery machines by Zeng Hsing. It holds the colours of the threads with their names, and stitches whose bits are mixed over two bytes.

## How to recognise it

No mark is known. The numbers at bytes 15 and 19 are places in the file, and at the second one stands the number of colours.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [pystitch](https://github.com/inkstitch/pystitch) and pyembroidery (Python) | read. A [change that is still open](https://github.com/inkstitch/pystitch/pull/144) mends steps of 63 and more |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pystitch: `ZhsReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/ZhsReader.py): the only layout found

## Samples

- A pattern as ZHS and as DST comes with [pull request 144 for pystitch](https://github.com/inkstitch/pystitch/pull/144)

## Original software

- EZDesign, which comes with embroidery machines of the Silver brand, writes ZHS, as the author of [pull request 144](https://github.com/inkstitch/pystitch/pull/144) tells

## Related formats

None recorded.

## Technical specification

Numbers have their low byte first, but the colours are red, green, blue.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 15 | not known |
| 15 | 4 | place of the stitches |
| 19 | 4 | place of the colours |

The colours are the number of them (1 byte), 3 bytes for each, the length of a text (2 bytes) and the text in UTF-8. In it every colour starts with `&$`, and its three parts, split by `&#`, are the maker of the thread, the name and the thread's number. pystitch cuts off the last two characters of the number.

A stitch is 3 bytes: a command and two bytes with mixed bits.

- Across: bits 0, 2, 4 and 6 from the first of the two, bits 1, 3, 5 and 7 from the second.
- Up: the other way round.

Both are signed. The published reader adds 1 to steps of 63 and more, and takes 1 away from −63 and less. By pull request 144 this makes long steps one unit too long.

| Command | Meaning |
|---|---|
| `01` | move without a stitch |
| `02` | stitch |
| `04` | next thread |
| `10` | checksum; skipped |
| `41` | not known; its step is added to the next one |
| `80` | end |

## Open questions and notes

- The first 15 bytes aren't known, nor how the checksum is worked out.
- [A request for a writer](https://github.com/EmbroidePy/pyembroidery/issues/176) is open at pyembroidery.

## Sources

- Date: not found
- [pystitch: `ZhsReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/ZhsReader.py)
- [pystitch: pull request 144](https://github.com/inkstitch/pystitch/pull/144)
- [pyembroidery: request 176](https://github.com/EmbroidePy/pyembroidery/issues/176)
- [embroidery-ksy: `zeng_hsing_zhs`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/zeng_hsing_zhs/README.md)
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
