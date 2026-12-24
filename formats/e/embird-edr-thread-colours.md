---
id: embird-edr-thread-colours
name: "Embird EDR, COL and RGB thread colours"
also_known_as: ["EDR", "COL"]
kinds: ["document, catalogue or container"]
extensions: ["edr", "col", "rgb"]
mime_types: []
platforms: ["Windows"]
developers: ["Embird"]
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
needs: ["date"]
---

# Embird EDR, COL and RGB thread colours

Small lists of thread colours that lie beside a stitch file. Many stitch formats only say "next colour" and never which one, so Embird puts the colours in a second file. There is no picture in it.

## How to recognise it

`.edr` and `.rgb` have no mark: the size is a multiple of 4 and each fourth byte is 0. `.col` is text and starts with a line that holds only a number.

## Versions and variants

| Ending | Written with |
|---|---|
| `.edr` | [Mitsubishi MIT](../m/mitsubishi-mit-embroidery.md), [Pfaff 9mm](../p/pfaff-9mm-spx-stitch.md), Pfaff Maxi and every format for which Embird has no rule of its own. The samples are by Embroidery Wizard and lie beside DST files |
| `.col` | [Elna EMD](../e/elna-emd-embroidery.md) by Embird |
| `.rgb` | Embroidermodder; the same layout as `.edr` |

The `.inf` list is on the page of [Melco EXP](../m/melco-exp-embroidery.md).

## What opens it

| Program | What it does |
|---|---|
| [Embird](https://www.embird.net/manual/0300formats.htm) | reads and writes `.edr` and `.col` |
| [pystitch](https://github.com/inkstitch/pystitch) and pyembroidery (Python) | read and write `.edr` and `.col` when asked to; they don't look for them beside a design |
| [libembroidery](https://github.com/Embroidermodder/libembroidery) | reads and writes `.edr` and `.rgb` |
| [UniConvertor](https://github.com/sk1-project/uniconvertor/blob/973d5b6f8fccce7e7bf9bc88e91bc80f9f9d9472/src/uc2/formats/edr_pal/edr_model.py) (Python) | reads and writes `.edr` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [embroidery-ksy: `embird_edr`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/embird_edr/README.md): checked on five files
- [embroidery-ksy: `color_rgb`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/color_rgb/README.md): no real file was found for it

## Samples

- [EmbroidePy samples](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT): five `.edr` files and `.col` files for the same designs

## Original software

- Embird

## Related formats

- [Ursa thread palette](../u/ursa-thread-palette.md) and [XSPro thread palette](../x/xspro-thread-palette.md): lists of a maker's threads
- [SGI image](../s/sgi-image-file-format.md) and others: pictures that also end in `.rgb`
- [Technicolor Dream](../t/technicolor-dream.md), [EZ-Art](../e/ez-art.md) and others: pictures that also end in `.col`

## Technical specification

### EDR and RGB

Four bytes for each colour, in the order in which the design uses them:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | red |
| 1 | 1 | green |
| 2 | 1 | blue |
| 3 | 1 | 0 in all samples; readers skip it |

There is no count: it is the size of the file divided by 4.

### COL

Text, with a carriage return and a line feed after each line. The first line is the number of colours. Each other line has four numbers with commas: number of the thread, red, green, blue. pystitch counts the threads from 0 when it writes.

## Open questions and notes

- Whether the fourth byte of `.edr` ever has a use.

## Sources

- Date: not found
- [Embird: limits of each format](https://www.embird.net/manual/0300formats.htm)
- [embroidery-ksy: `embird_edr`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/embird_edr/README.md) and [`color_rgb`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/color_rgb/README.md)
- pystitch: [`EdrReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/EdrReader.py), [`ColReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/ColReader.py), [`ColWriter.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/ColWriter.py)
