---
id: intelliquilter-iqp
name: "IntelliQuilter quilting path (IQP)"
also_known_as: ["IQP"]
kinds: ["vector"]
extensions: ["iqp"]
mime_types: []
platforms: ["Windows"]
developers: ["IntelliQuilter"]
first_released: ""
date_basis: "in a program's list of February 2012, which is a limit; no first date found"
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

# IntelliQuilter quilting path (IQP)

The path that a quilting machine follows, for IntelliQuilter, a computer that can be added to quilting machines of several makers. It holds lines, not stitches: the machine picks the stitch length itself.

## How to recognise it

The text `StitchV2`, 8 spaces and 8 zero bytes.

## Versions and variants

The start says version 2. Nothing was found on a version 1.

## What opens it

| Program | What it does |
|---|---|
| [IntelliQuilter](https://www.intelliquilter.com/) | reads and writes |
| [pystitch](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/IqpReader.py) (Ink/Stitch, MIT) | reads the lines only |
| [Pro-Stitcher Designer](https://prostitcher.com/prostitcher-designer/) | reads and writes |
| [Art and Stitch](https://cdn.sewingmachinesplus.com/media/products/handi_quilter/hq-qm20807-artnstitch-software/moreinfo/artandstitch_versionhistory.pdf) | reads and writes |
| [QuiltDesign Creator](https://softwarehelp.mysewnet.com/ECQ/help/win/10/Topics/File_Formats.htm) (mySewnet) | writes |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pystitch: `IqpReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/IqpReader.py), a reader

## Samples

- Urban Elementz has three free patterns, [Pansies](https://www.urbanelementz.com/pansies-free.html), [Heatwave](https://www.urbanelementz.com/heatwave-free.html) and [Plumeria](https://www.urbanelementz.com/plumeria-free.html). The page of each says that the download for quilting machines has IQP beside the files for other machines. The files themselves were not checked: the site refuses automated readers. The copyright is the designer's.

Sellers of quilting patterns, like [Anne Bright](https://annebrightdesigns.com/product/dan-de-lion/), have it in their sets.

## Original software

- [IntelliQuilter](https://www.intelliquilter.com/)

## Related formats

- [Statler QLI](../s/statler-qli.md), and the other paths listed there

## Technical specification

Numbers have their low byte first. After the 24 bytes at the start come records:

| Size | Meaning |
|---|---|
| 4 | kind |
| 4 | a number *n* |
| varies | contents |

| Kind | Contents |
|---|---|
| 2 | end of the file. No number and no contents |
| 4, 8 | a text of *n* bytes |
| 7 | a line through points: *n* × 2 bytes, which is *n* ÷ 4 points. A point is x and y, each a 4-byte floating point number, in inches |

Y goes up.

## Open questions and notes

- What the texts say isn't known. pystitch skips them.
- pystitch joins all lines into one, with no jump between them. A design with gaps then has stitches across the gaps.

## Sources

- Date: <https://embrilliance.com/archives/tag/machine-quilting> (a notice of 6 February 2012 has it among the files that the Thumbnailer takes, which is a limit)
- [pystitch: `IqpReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/IqpReader.py)
- [TrID: file types by ending](https://mark0.net/soft-trid-deflist-i.html)
- [Urban Elementz: Pansies](https://www.urbanelementz.com/pansies-free.html)
