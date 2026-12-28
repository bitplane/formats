---
id: elna-emd-embroidery
name: "Elna EMD embroidery"
also_known_as: ["EMD", "Elna Embroidery Design"]
kinds: ["vector"]
extensions: ["emd"]
mime_types: []
platforms: []
developers: ["Elna"]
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

# Elna EMD embroidery

A pattern for Elna's embroidery machines, among them the Xquisite. The file has a short header and the stitches. The colours aren't in it: Embird keeps them in a [`.col` file](../e/embird-edr-thread-colours.md) next to it.

## How to recognise it

The file starts with `JEMD0`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [pystitch](https://github.com/inkstitch/pystitch) and pyembroidery (Python) | read the stitches |
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its header numbers are each taken 2 to 4 bytes too early |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm) | reads and writes |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists it, and names it for the memory cards of the Elna Xquisite and the Singer XL-5000 and XL-6000 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description by Elna was found.

- [embroidery-ksy: `elna_emd`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/elna_emd/README.md): worked out from five files

## Samples

- [EmbroidePy samples](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT): 5 files, all made with Wilcom

## Original software

None found. In December 2026 archive.org was searched for Elna and nothing fitting was found. The maker's [page of updates of 2001](https://web.archive.org/web/20010301210455/http://www.elna.com/updates/updates.html) has only DreamVision and EnVision, which use other formats. One web search named the programs Xquisit II and Xpressive II but gave no copy.

## Related formats

- [Singer XXX](../s/singer-xxx-embroidery.md)
- [Janome JEF](../j/janome-jef-embroidery.md): Elna's other machines take this one

## Technical specification

Numbers have their low byte first. Lengths are in tenths of a millimetre.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 5 | `JEMD0` |
| 5 | 1 | 0 |
| 6 | 2 | 101 in every sample |
| 8 | 2 | 10 in every sample |
| 10 | 2 | width |
| 12 | 2 | height |
| 14 | 2 | number of colours |
| 16 | 2 | close to the number of stitches, but not equal to it |
| 18 | 10 | zeros |
| 28 | 2 | −24 in every sample |
| 30 | 18 | zeros |
| 48 | | stitches |

A stitch is 2 signed bytes, across and up, from the last position. A first byte of `80` is a command:

| Bytes | Meaning |
|---|---|
| `80 2A` | next thread |
| `80 80` *x y* | move without a stitch |
| `80 7D` | not known; the first record in every sample |
| `80 90`, `80 AD` | cut, as the readers take it; `90` was seen once, `AD` never |
| `80 FD` | end |

Added up from 0, the moves run from 0 to the width and from 0 to the height.

## Open questions and notes

- Only files by one program were looked at for this layout.

## Sources

- Date: not found
- [embroidery-ksy: `elna_emd`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/elna_emd/README.md)
- [pystitch: `EmdReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/EmdReader.py)
- [libembroidery: `format-emd.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-emd.c)
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm); [limits](https://www.embird.net/manual/0300formats.htm)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)
