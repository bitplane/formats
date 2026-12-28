---
id: janome-jpx-embroidery
name: "Janome JPX design"
also_known_as: ["JPX"]
kinds: ["vector", "raster"]
extensions: ["jpx"]
mime_types: []
platforms: []
developers: ["Janome"]
first_released: "<=2013"
date_basis: "sourced limit: the oldest list found that names it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "samples", "documentation", "reverse engineering"]
---

# Janome JPX design

A pattern for a Janome home machine that keeps a JPEG picture behind the stitches. Janome's programs use it for cutwork, for the quilting tool AcuFil and for designs with graphics. Wilcom's list calls it a cross stitch file.

## How to recognise it

No mark is known. `.jpx` is also an ending of [JPX](../j/jpx.md) pictures, a kind of JPEG 2000, which start with `00 00 00 0C 6A 50`.

## Versions and variants

None recorded. Janome Australia says that Digitizer MBX makes such files from version 4 on.

## What opens it

| Program | What it does |
|---|---|
| [pystitch](https://github.com/inkstitch/pystitch) and pyembroidery (Python) | read the stitches, not the picture |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm) | reads and writes |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Janome Australia: saving files for Janome machines](https://janome.com.au/saving-files-for-janome-embroidery-machines/): what it is for and which machines take it
- [pystitch: `JpxReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/JpxReader.py): the only layout found

## Samples

None found: not in the public sample sets, and not by two searches.

## Original software

- Janome Digitizer MBX

## Related formats

- [Janome JEF](../j/janome-jef-embroidery.md): the machines' usual format, with the same stitches

## Technical specification

From pystitch's reader alone. embroidery-ksy copied it into its own description and says that it was never tried on a file. Numbers have their low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the first stitch |
| 32 | 4 | number of colours, *n* |
| 60 | 4 × *n* | colour numbers |
| place of the first stitch | | stitches as in [JEF](../j/janome-jef-embroidery.md#stitches): `80 01` next thread, `80 02` move, `80 10` end |

The rest of the first 60 bytes is skipped.

## Open questions and notes

- Where the JPEG is stored isn't known. A reader could look for its first bytes, `FF D8 FF`.
- pystitch gives the threads colours at random and puts the number in the name.

## Sources

- Date: [Embird's list of formats, copy of 6 June 2013](http://web.archive.org/web/20130606152700/http://www.embird.net/sw/embird/formats.htm), has "JPX Janome"; [the copy of 2 March 2012](http://web.archive.org/web/20120302104622/http://www.embird.net/sw/embird/formats.htm) doesn't have it yet
- [Janome Australia: saving files for Janome machines](https://janome.com.au/saving-files-for-janome-embroidery-machines/)
- [pystitch: `JpxReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/JpxReader.py)
- [embroidery-ksy: `janome_jpx`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/janome_jpx/README.md)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
