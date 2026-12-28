---
id: innova-autopilot-pat
name: "Innova AutoPilot quilting path (PAT)"
also_known_as: ["ABM Innova PAT"]
kinds: ["vector"]
extensions: ["pat"]
mime_types: []
platforms: ["Innova quilting machines"]
developers: ["ABM Innova"]
first_released: ""
date_basis: "written by Art and Stitch in 2010, which is a limit; no date for the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Innova AutoPilot quilting path (PAT)

A pattern for a longarm quilting machine by ABM Innova with the AutoPilot computer. It isn't a set of stitches but the path the machine moves along while it sews. The file is a text like the G-code of machine tools.

## How to recognise it

A text file. The first line starts with `N1G00X`, and each line after it has the next number after the `N`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [pat-tools](https://github.com/textiles-lab/pat-tools) (Python) | turns it into SVG and back. Straight lines only |
| [Embird](https://www.embird.net/machine-embroidery-formats/) | in its list of quilting formats |
| [Art and Stitch](https://cdn.sewingmachinesplus.com/media/products/handi_quilter/hq-qm20807-artnstitch-software/moreinfo/artandstitch_versionhistory.pdf) | writes, with arcs |
| [Pro-Stitcher Designer](https://prostitcher.com/prostitcher-designer/) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pat-tools: `pat2svg.py`](https://github.com/textiles-lab/pat-tools/blob/d9add280ec169042fb62ec7bc3358e289e6cd163/pat2svg.py) and [`svg2pat.py`](https://github.com/textiles-lab/pat-tools/blob/d9add280ec169042fb62ec7bc3358e289e6cd163/svg2pat.py)

One search found no description by the maker.

## Samples

- Urban Elementz has three free patterns, [Pansies](https://www.urbanelementz.com/pansies-free.html), [Heatwave](https://www.urbanelementz.com/heatwave-free.html) and [Plumeria](https://www.urbanelementz.com/plumeria-free.html). The page of each says that the download for quilting machines has PAT beside the files for other machines. The files themselves were not checked: the site refuses automated readers. The copyright is the designer's.

## Original software

- [INNOVA software](https://www.innovalongarm.com/pages/software): the maker's page on AutoPilot Mach 3, the present version. The updates can only be fetched by customers

No copy to download was found on archive.org.

## Related formats

- [PC Quilter path](../p/pc-quilter-path.md) and [XY quilting path](../x/xy-quilting-path.md): paths for other machines
- [Statler QLI](../s/statler-qli.md): the path of Statler machines, which can also hold arcs

## Technical specification

Lines end with CR LF. One line is one move:

`N12G01X3.250Y-1.500`

| Part | Meaning |
|---|---|
| `N` | number of the line, from 1 |
| `G00` | move to this point without sewing; a new path starts here |
| `G01` | sew a straight line to this point |
| `X`, `Y` | the point, in inches. Y goes up |

The last line is its number and `M02`.

pat-tools writes three digits after the point and cuts a curve into lines of at most 1/8 inch. The file has no colours, name or size.

## Open questions and notes

- Art and Stitch's list of changes says that this format can hold arcs, and that the program writes them. pat-tools knows no arcs, and no description of them was found. In G-code they are `G02` and `G03`; whether that is so here isn't known. A reader that skips lines it doesn't know would lose parts of the drawing.
- [PCStitch](../p/pcstitch-pattern.md), [Saurer SHC](../s/saurer-shc-embroidery.md), [DesignaKnit](../d/designaknit-stitch-pattern.md) and [Jane Greenoff's program](../j/jane-greenoff-cross-stitch.md) have other `.pat` files, and so do [GIMP](../g/gimp-pattern.md), [CorelDRAW](../c/coreldraw.md) and [Paint Shop Pro](../p/paintshop-pro.md).

## Sources

- Date: no source
- [pat-tools: `pat2svg.py`](https://github.com/textiles-lab/pat-tools/blob/d9add280ec169042fb62ec7bc3358e289e6cd163/pat2svg.py)
- [pat-tools: `svg2pat.py`](https://github.com/textiles-lab/pat-tools/blob/d9add280ec169042fb62ec7bc3358e289e6cd163/svg2pat.py)
- [Embird: machine embroidery formats](https://www.embird.net/machine-embroidery-formats/)
- [Art and Stitch: list of changes](https://cdn.sewingmachinesplus.com/media/products/handi_quilter/hq-qm20807-artnstitch-software/moreinfo/artandstitch_versionhistory.pdf)
- [Quiltworx: digital design formats](https://www.quiltworx.com/?p=7381)
- [Urban Elementz: Pansies](https://www.urbanelementz.com/pansies-free.html)
