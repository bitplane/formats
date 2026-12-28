---
id: quiltez-qcc
name: "QuiltEZ quilting path (QCC)"
also_known_as: ["QCC"]
kinds: ["vector"]
extensions: ["qcc"]
mime_types: []
platforms: []
developers: []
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
needs: ["date", "specification", "samples", "original software"]
---

# QuiltEZ quilting path (QCC)

The path that a quilting machine follows, as plain text: a list of points in inches. Sellers of quilting designs offer QCC for QuiltEZ machines. Other programs name it after QuiltSewClever, Quilt Artist or Shirley Stitcher.

## How to recognise it

The file is text. In what [pystitch](https://github.com/inkstitch/pystitch) writes, the first line is `c s` and every other line is like `p X1.2500 Y-0.5000`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| QuiltEZ | uses it, by a [seller of designs](https://annebrightdesigns.com/product/doggie-treats/) |
| [pystitch](https://github.com/inkstitch/pystitch) (Python, open source, MIT licence) | reads and writes |
| [Embroidery programs supported by OESD](https://support.oesd.com/article/152-formats-supported) | open and save |
| [Pro-Stitcher Designer](https://www.sewingmachinesplus.com/media/products/handi_quilter/pro-stitcher-designer/manual.pdf) (Windows) | opens and saves |
| [PREMIER+ ECQ](https://softwarehelp.mysewnet.com/ECQ/help/win/10/Topics/File_Formats.htm) (Windows) | writes |
| [mySewnet Digitizing](https://softwarehelp.mysewnet.com/MSW/140/Digitizing/Topics/File_Formats.htm) (Windows) | loads as a background drawing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- pystitch: [`QccReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/QccReader.py) and [`QccWriter.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/QccWriter.py)

Two searches found no description by the maker.

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for QuiltEZ, Quilt Artist, Shirley Stitcher and QuiltSewClever, and one web search was made. The [site of Quilt EZ](https://www.quiltez.com/downloads) offers the app of its present machines, but [says](https://www.quiltez.com/long-arm-automation-patterns) that they take `.QLI` and `.DXF`; QCC isn't named there.

## Related formats

Other quilting paths:

- [Statler QLI](../s/statler-qli.md)
- [Pro-Stitcher HQF](../p/pro-stitcher-hqf.md)
- [IntelliQuilter IQP](../i/intelliquilter-iqp.md)
- [CompuQuilter CQP](../c/compuquilter-cqp.md)
- [PC Quilter path](../p/pc-quilter-path.md)
- [X/Y quilting path](../x/xy-quilting-path.md)
- [Machine Quilting Robot MQR](../m/machine-quilting-robot-mqr.md)
- [Innova AutoPilot PAT](../i/innova-autopilot-pat.md)
- [QuiltDesign Creator 4QB](../q/quiltdesign-creator-4qb.md)

## Technical specification

This is only what pystitch does. It isn't a full description.

One point to a line. A point is a number after `X` and a number after `Y`, both in inches and with a decimal point. Y goes up.

**Reading.** The reader takes every line that has exactly two such numbers and leaves out the rest. A number behind a comma counts as well. It stops at a line with `M02` in it, the end mark of machine-tool programs. The words in front of the numbers aren't looked at, so moves without a stitch can't be told from stitches: every point becomes a stitch.

**Writing.** The first line is `c s`. Each point follows as `p X… Y…` with four decimals. The first point is moved to 0, 0. Stitches and jumps look the same, and no `M02` is written at the end.

## Open questions and notes

- What `c`, `s` and `p` mean isn't said in the code.
- How the file marks a jump or a cut of the thread isn't known.

## Sources

- Date: not found
- [pystitch: `QccReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/QccReader.py)
- [pystitch: `QccWriter.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/QccWriter.py)
- [mySewnet Digitizing: file formats](https://softwarehelp.mysewnet.com/MSW/140/Digitizing/Topics/File_Formats.htm): the three other names
- [PREMIER+ ECQ: file formats](https://softwarehelp.mysewnet.com/ECQ/help/win/10/Topics/File_Formats.htm)
- [OESD: formats supported](https://support.oesd.com/article/152-formats-supported)
- [Anne Bright Designs: a design's page](https://annebrightdesigns.com/product/doggie-treats/): QCC is for QuiltEZ
- [Pro-Stitcher Designer manual](https://www.sewingmachinesplus.com/media/products/handi_quilter/pro-stitcher-designer/manual.pdf)
