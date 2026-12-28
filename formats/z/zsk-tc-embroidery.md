---
id: zsk-tc-embroidery
name: "ZSK TC embroidery"
also_known_as: ["ZXY", "Z??", "ZSK Transport Code", "Z00"]
kinds: ["vector"]
extensions: ["zxy", "z00", "z01", "z02", "z03", "z36"]
mime_types: []
platforms: []
developers: ["ZSK"]
first_released: "<=2003"
date_basis: "sourced limit: the oldest list found that names it"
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

# ZSK TC embroidery

A pattern for a ZSK embroidery machine, in the Transport Code that the machine's own disks use. It has 3 bytes for each stitch and can name the needle.

## How to recognise it

There is no signature. Bytes 1 and 2 give the distance to the stitches.

## Versions and variants

The extension is `.zxy`, or `.z` and the number of the design on the disk, from `01` to `36`. Wilcom's manual says that these files belong to "Transport Code Disks".

ZSK's own programs use the ending `.z00` today. ZSK doesn't say whether the layout is still the same.

## What opens it

| Program | What it does |
|---|---|
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm) | in its list, to read and to write |
| [ZSK TERMINAL](https://www.zsk.de/en/software/faq/) | takes `.z00` files, says ZSK |
| [DRAWings 8 PRO](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ) | writes, as "ZSK TC" |

libembroidery has no reader for it.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from ZSK. One reader is used here:

- [pyembroidery: `ZxyReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/ZxyReader.py)
- [ZSK: questions about its software](https://www.zsk.de/en/software/faq/): the ending `.z00`

## Samples

- [EmbroidePy sample set](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT licence): ten `.z01` files, 1,209 to 2,385 bytes, made with Wilcom and Wings My Editor. The same designs are there in many other formats. Not opened here.

## Original software

- [EPCwin 7.1](https://www.zsk.de/upload/EPCwin71/EPCwin7-10-CD-Image.zip) (346,494,050 bytes), ZSK, Windows
- [EPCwin 6.0.6](https://www.zsk.de/upload/Update6x/UpdateNormal/EPCwinInstallation_060006.zip) (129,903,674 bytes)

Both stand on the maker's [download page](https://www.zsk.de/en/software/epc-win/epcwin-download/). The program needs a USB dongle. Not checked that it writes this format.

## Related formats

- [GiS BasePac](../g/gis-basepac-embroidery.md): the design that ZSK's program makes this file from
- [ZSK USA embroidery](../z/zsk-usa-embroidery.md): another ZSK file, with the same bits in its records

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | not read |
| 1 | 2 | distance from byte 3 to the stitches, high byte first |
| 3 | as given | not read |
| then | 3 each | stitch records |

One record is a control byte, the horizontal move and the vertical move. Moves are 0 to 255 tenths of a millimetre and count from the last position.

| Bit of the control byte | Meaning |
|---|---|
| `08` | the horizontal move is negative |
| `04` | the vertical move is negative |
| `02` | move without a stitch |
| `20` | command: `FF` in the second byte is the end; otherwise the third byte is the number of the needle to use |

With none of the other six bits set the record is a stitch. pyembroidery looks at `02` first, then `20`, and passes over records that have neither but another bit. The reader turns the vertical axis over.

## Open questions and notes

- What the bytes before the stitches mean is not known.
- Whether a `.z00` file differs from the others is not known.

## Sources

- Date: <http://web.archive.org/web/20060820055629/http://www.wilcom.com.au/support/truesizer/faq_detail.cfm?id=219> (Wilcom, 14 April 2003: the formats of TrueSizer 8.0, with ".Z?? (ZSK TC)")
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm)
- [pyembroidery: `ZxyReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/ZxyReader.py)
- [ZSK: questions about its software](https://www.zsk.de/en/software/faq/)
- [EmbroidePy sample set](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e)
- [DRAWings 8 questions and answers](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ)
