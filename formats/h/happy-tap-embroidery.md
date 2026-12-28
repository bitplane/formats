---
id: happy-tap-embroidery
name: "Happy TAP embroidery"
also_known_as: ["TAP"]
kinds: ["vector"]
extensions: ["tap", "mon", "hp1"]
mime_types: []
platforms: []
developers: ["Happy"]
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

# Happy TAP embroidery

A pattern for a Happy embroidery machine. It has no real header, and the stitches are those of a [Tajima DST](../t/tajima-dst-embroidery.md) file.

## How to recognise it

In the third byte of every record, bits 0 and 1 are set. The last record is `00 00 F3`. Files by Wilcom begin with six zero bytes.

## Versions and variants

Wilcom's manual says that its software writes a `.tap` together with a `.mon` file: the `.tap` is for the machine and the `.mon` holds the header. Its Web API gives a third file with the ending `.hp1`, with the numbers of the needles.

| Ending | Holds, says Wilcom | Size in the samples |
|---|---|---|
| `.tap` | the stitches | |
| `.mon` | header data | always 1,024 bytes |
| `.hp1` | needle numbers | always 3,072 bytes |

The layouts of `.mon` and `.hp1` aren't described anywhere we looked.

Wilcom's manual also lists `.tap` for Tajima and Barudan machines; whether those are the same records isn't said.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads and writes |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm) | in its list, to read and to write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from Happy. The source of two readers is used here:

- [pyembroidery: `TapReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/TapReader.py), which uses [`DstReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/DstReader.py)
- [libembroidery: `format-tap.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-tap.c)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm): the `.mon` file
- [Wilcom Embroidery Web API guide](https://wilcom.com/web-api/developers/guide): the `.mon` and `.hp1` files
- [embroidery-ksy: `happy_tap`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/happy_tap/README.md): the records, compared with four samples. Its files and commits have no marks of AI tools

## Samples

- [EmbroidePy sample set](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT licence): `.tap` files made with Wilcom and Wings My Editor, `.mon` files made with Wilcom and `.hp1` files made with Wings My Editor. The same designs are there in many other formats. Not opened here.

## Original software

Not found. The titles of archive.org were searched for "Happy" together with "embroidery". The maker's site, happyjpn.com, shows no program on its embroidery page. A search of the web names a program HappyLink; archive.org has no title with that name.

## Related formats

- [Tajima DST embroidery](../t/tajima-dst-embroidery.md): the same stitches after a header
- [Wilcom T01 embroidery](../w/wilcom-t01-embroidery.md): the same stitches, also without a header

## Technical specification

The file is a list of 3-byte records. In files by Wings My Editor they start at the first byte. Wilcom puts six zero bytes in front and three behind the end record. A move is a sum of 1, 3, 9, 27 and 81 tenths of a millimetre, each added, taken away or left out. The [table of the bits](../w/wilcom-t01-embroidery.md#technical-specification) is on the page of the T01 file, which has the same records.

The top two bits of the third byte are the command:

| Third byte, without the moves | Meaning |
|---|---|
| `03` | stitch |
| `83` | move without a stitch |
| `43` | sequin mode on or off (pyembroidery only). While it is on, `83` places a sequin |
| `C3` | change of thread |
| `F3` | end |

libembroidery looks for the thread colours in a separate file next to the pattern.

## Open questions and notes

- What the zero bytes in Wilcom's files are for is not known.
- The layouts of the `.mon` and `.hp1` files are not known.

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [pyembroidery: `TapReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/TapReader.py)
- [`DstReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/DstReader.py)
- [libembroidery: `format-tap.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-tap.c)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm)
- [Wilcom Embroidery Web API guide](https://wilcom.com/web-api/developers/guide)
- [embroidery-ksy: `happy_tap`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/happy_tap/README.md)
- [EmbroidePy sample set](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e)
