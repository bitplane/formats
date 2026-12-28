---
id: tajima-tbf-embroidery
name: "Tajima TBF embroidery"
also_known_as: ["TBF", "Tajima Binary Format"]
kinds: ["vector"]
extensions: ["tbf", "ct0", "dgf", "lt0"]
mime_types: []
platforms: []
developers: ["Tajima"]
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

# Tajima TBF embroidery

A pattern for a Tajima embroidery machine that can be told which needle to use. It holds the colours of the threads and the order of the needles, which a [DST](../t/tajima-dst-embroidery.md) file doesn't.

## How to recognise it

The file starts with a version number as text, `3.00` or `03.00`, filled up with spaces to 8 bytes. At byte 128 is `LA:`. The stitches start at byte 1536 and each record's third byte is one of `80`, `81`, `90`, `40`, `86` and `8F`.

## Versions and variants

The version text is `3.00` in files by Wilcom and `03.00` in files by Wings My Editor. No other was seen.

Wilcom's Web API gives more files beside the pattern:

| Ending | Goes with | Holds, says Wilcom | Size in the samples |
|---|---|---|---|
| `.ct0` | TBF | condition file | always 1,936 bytes |
| `.dgf` | TBF | design icon bitmap | always 9,358 bytes |
| `.lt0` | [DST](../t/tajima-dst-embroidery.md) | supporting information for TBF | always 1,697 bytes |
| `.dgt` | DST | design icon bitmap | always 9,358 bytes |

The layouts of these files aren't described there. The two pictures have [a page of their own](../w/wilcom-dgt-icon.md).

## What opens it

| Program | What it does |
|---|---|
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads and writes |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm) | in its list, to read and to write |

libembroidery has no reader for it.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from Tajima. One reader is used here:

- [pyembroidery: `TbfReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/TbfReader.py)
- [Wilcom EmbroideryStudio: supported machine types](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-2.htm): the full name, and what it is for
- [embroidery-ksy: `tajima_tbf`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/tajima_tbf/README.md): the header and the records, compared with ten samples. Its files and commits have no marks of AI tools
- [Wilcom Embroidery Web API guide](https://wilcom.com/web-api/developers/guide): the files beside the pattern

## Samples

- [EmbroidePy sample set](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT licence): ten `.tbf` files made with Wilcom and Wings My Editor, and five each of `.ct0`, `.dgf`, `.lt0` and `.dgt` made with Wilcom. Not opened here.

## Original software

Not found. Two programs of Tajima are known, but neither was found as a download that writes this format:

- [Tajima's own software](https://sai.tajima.com/en/software/index.html): a trial version of Tajima Writer PLUS for Windows can be had there. By the page it can't save or put out data, and the page doesn't name `.tbf`
- [Tajima DG/ML by Pulse](https://dgml14.pulsemicro.com/pulse-products.htm), Windows: every level supports the `.tbf` format by the maker's table; there is no download

archive.org was searched too.

## Related formats

- [Tajima DST embroidery](../t/tajima-dst-embroidery.md): Tajima's older format, without colours

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | version |
| 8 | 4 | not known |
| 12 | 116 | spaces |
| 128 | 3 + 16 | `LA:` and the name |
| 147 | 119 | more fields, below |
| 266 | 256 | order of the needles, one byte for each change |
| 522 | 4 | end of the field before, and `DA:` |
| 526 | 5 each | colours: `45`, red, green, blue, `20`. The list ends at the first record that doesn't begin with `45` |
| 1536 | 3 each | stitch records |

From byte 128 on, the header has fields that are a mark of three characters, a value of fixed length and a byte `0D`. pyembroidery reads only the name and the needles. The rest is from embroidery-ksy:

| Mark | Length of the value | Meaning |
|---|---|---|
| `LA:` | 16 | name |
| `ST:` | 7 | number of records with the end record |
| `CO:` | 3 | number of colours, or of changes; the programs count differently |
| `+X:` `-X:` `+Y:` `-Y:` | 5 each | size on each side of the start, in tenths of a millimetre |
| `AX:` `AY:` | 6 each | last position; Wings My Editor writes 0 |
| `TP:` | 32 | not known, `EG/` in all samples |
| `JC:` | 1 | not known, `3` in all samples |
| `DO:` | 256 | order of the needles |
| `DA:` | | the colours |

The numbers are decimal text.

One record is the horizontal move, the vertical move and a control byte. The moves are signed bytes in tenths of a millimetre and count from the last position. The reader turns the vertical axis over.

| Control byte | Meaning |
|---|---|
| `80` | stitch |
| `81` | take the next needle from the list; 0 in the list is a stop |
| `90` | move without a stitch; with both moves 0 it is a cut |
| `40` | stop |
| `86` | cut the thread |
| `8F` | end |

## Open questions and notes

- `40`, the stop, is in none of the samples.
- The layouts of the `.ct0`, `.dgf`, `.lt0` and `.dgt` files are not known. The two icon files have the same size in all samples, so the picture seems to have a fixed size.

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm)
- [pyembroidery: `TbfReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/TbfReader.py)
- [Wilcom EmbroideryStudio: supported machine types](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-2.htm)
- [embroidery-ksy: `tajima_tbf`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/tajima_tbf/README.md)
- [Wilcom Embroidery Web API guide](https://wilcom.com/web-api/developers/guide)
- [EmbroidePy sample set](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e)
