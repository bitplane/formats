---
id: toyota-10o-embroidery
name: "Toyota 10o embroidery"
also_known_as: ["10O", "Toyota Embroidery Format"]
kinds: ["vector"]
extensions: ["10o", "00o"]
mime_types: []
platforms: []
developers: ["Toyota"]
first_released: "<=2002"
date_basis: "sourced limit: the oldest list found that names it"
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

# Toyota 10o embroidery

A pattern for a Toyota embroidery machine, stored stitch by stitch, with 3 bytes for each. It has no name and no colours.

## How to recognise it

Nothing fixed is known. The extension is `.10o`, with the letter o at the end. Most files begin with the start record `8A 00 00`, but those of the program Premier+ don't. The last record is `87 00 00`.

## Versions and variants

A `.10o` file can come with a second file of the same name and the ending `.00o`. Wilcom calls it "header data" and writes both together. The layout isn't known: the samples are 257, 558 or 816 bytes long, mostly zeros, with some blocks of spaces.

Toyota's [`.100` files](../t/toyota-100-embroidery.md) have a layout of their own, with 4 bytes per stitch.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm) and [Web API](https://wilcom.com/web-api/developers/guide) | read and write; the Web API also gives the `.00o` file |
| [DRAWings 8 PRO](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ) | writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found nothing from Toyota. The source of two readers is used here:

- [pyembroidery: `A10oReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/A10oReader.py)
- [libembroidery: `format-10o.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-10o.c)
- [embroidery-ksy: `toyota_10o`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/toyota_10o/README.md): the records, compared with samples of three programs. Its files and commits have no marks of AI tools
- [Wilcom Embroidery Web API guide](https://wilcom.com/web-api/developers/guide): the `.00o` file

## Samples

- [EmbroidePy sample set](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT licence): `.10o` files made with Wilcom, Wings My Editor and Premier+, and `.00o` files. The same designs are there in many other formats. Not opened here.

## Original software

Not found. archive.org was searched for Toyota: it has only manuals of the machines. A web search found no download of a Toyota program, and no address of a Toyota site for embroidery that answers.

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

- embroidery-ksy compared the records with real files. They fit pyembroidery's table: `8A` is the start, `85` the change of thread and the lowest 5 bits `10` a move, while `82` was in none of them. Bit 7 of the control byte is always set there, and its meaning is not known.
- The layout of the `.00o` file is not known.

## Sources

- Date: <http://web.archive.org/web/20060820055949/http://www.wilcom.com.au/support/truesizer/faq_detail.cfm?id=179> (Wilcom, 23 October 2002: the formats of TrueSizer 7.1, with ".10O (Toyota)")
- [pyembroidery: `A10oReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/A10oReader.py)
- [libembroidery: `format-10o.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-10o.c)
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [embroidery-ksy: `toyota_10o`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/toyota_10o/README.md)
- [EmbroidePy sample set](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e)
- [Wilcom Embroidery Web API guide](https://wilcom.com/web-api/developers/guide)
- [Wilcom: supported machine files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)
- [DRAWings 8 questions and answers](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ)
