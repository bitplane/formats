---
id: pfaff-9mm-spx-stitch
name: "Pfaff 9MM and SPX decorative stitch"
also_known_as: ["9MM", "SPX"]
kinds: ["vector"]
extensions: ["9mm", "spx"]
mime_types: []
platforms: []
developers: ["Pfaff"]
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
needs: ["date", "specification", "samples", "documentation", "original software", "reverse engineering"]
---

# Pfaff 9MM and SPX decorative stitch

A decorative stitch for a Pfaff sewing machine, one that the machine sews along a seam, not in a hoop. Embird's list has both endings. Its table of limits puts `.9mm` and `.spx` with the [`.pcd`](../p/pfaff-pc-designer-embroidery.md) files, and `.spx` once more with the wide MAXI stitches.

## How to recognise it

Only the endings are known.

## Versions and variants

| Endings in one group | Limits by Embird |
|---|---|
| `.pcd`, `.9mm`, `.spx` | one thread, 65,535 stitches, 33 × 9 mm |
| `.pcq`, `.max`, `.spx` | one thread, 65,535 stitches, 166.5 × 60 mm |

Whether `.9mm` is a `.pcd` under another name isn't known.

## What opens it

| Program | What it does |
|---|---|
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists both; keeps the colours in an [`.edr`](https://www.embird.net/manual/0300formats.htm) file |
| [pystitch](https://github.com/inkstitch/pystitch) and pyembroidery (Python) | read `.spx` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pystitch: `SpxReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/SpxReader.py): the only layout found, for `.spx`

Two searches found nothing on `.9mm`.

## Samples

None found.

## Original software

- [PC-Designer 3.0a](https://archive.org/details/pfaff-pc-designer-software-3.0a) (Pfaff, 1994, DOS)
- [PC-Designer 2.2](https://archive.org/details/pfaff_pc_designer_2.2) (Pfaff, 1998, Windows)
- [Pfaff demo CD](https://archive.org/details/PFAFF_DEMO_CD) (VSM Group, 2003)

These are Pfaff's own programs of the time. Whether they have files of this kind isn't known.

## Related formats

- [Embird EDR](../e/embird-edr-thread-colours.md): the thread colours
- [Pfaff PC-Designer](../p/pfaff-pc-designer-embroidery.md) and [Pfaff MAX](../p/pfaff-max-embroidery.md)

## Technical specification

For `.spx`, from pystitch's reader alone. embroidery-ksy describes the same and says that it was never tried on a file. Numbers have their high byte first.

The first 286 bytes are skipped. Then come records of 9 bytes:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 2 | skipped |
| 2 | 2 | step up, signed |
| 4 | 2 | step across, signed |
| 6 | 1 | signed; added to the step up |
| 7 | 2 | skipped |

Every record is a stitch. There is no end mark.

## Open questions and notes

- The header isn't known, nor the unit, nor the bytes that are skipped.

## Sources

- Date: not found
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm); [limits](https://www.embird.net/manual/0300formats.htm)
- [pystitch: `SpxReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/SpxReader.py)
- [embroidery-ksy: `pfaff_spx`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/pfaff_spx/README.md)
