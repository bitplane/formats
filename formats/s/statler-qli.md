---
id: statler-qli
name: "Statler Stitcher quilting path (QLI)"
also_known_as: ["QLI"]
kinds: ["vector"]
extensions: ["qli"]
mime_types: []
platforms: ["Windows"]
developers: ["Gammill"]
first_released: "<=2009"
date_basis: "sourced limit: manuals of 2009"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification"]
---

# Statler Stitcher quilting path (QLI)

The path that a quilting machine follows, first for the Statler Stitcher, the computer that drives Gammill's quilting machines. Many other machines take it too; one maker of patterns calls it the most widely supported. It isn't a list of stitches: the machine picks the stitch length itself.

No published page says how it works. **What follows is our own reading**: a QLI is a program for a motion controller by Galil, and Galil's public command reference explains its lines.

## How to recognise it

A text whose first line is `#CAD2DMC`.

## Versions and variants

| Ending | What it is |
|---|---|
| `.qli` | open text |
| `.qlix` | a locked form for Handi Quilter's Pro-Stitcher. The Pro-Stitcher manual of 2017 says that an `x` at the end of an ending means that the file is encrypted |

## What opens it

| Program | What it does |
|---|---|
| Statler Stitcher (Gammill) | reads |
| [Pro-Stitcher](https://www.sewingmachinesplus.com/media/products/handi_quilter/HQ_Pro-Stitcher_User_Manual-04-27-11-WEB.pdf) (Handi Quilter) | reads |
| [Pro-Stitcher Designer](https://prostitcher.com/prostitcher-designer/) | reads and writes |
| [QuiltDesign Creator](https://softwarehelp.mysewnet.com/ECQ/help/win/10/Topics/File_Formats.htm) (mySewnet) | writes |
| [Art and Stitch](https://cdn.sewingmachinesplus.com/media/products/handi_quilter/hq-qm20807-artnstitch-software/moreinfo/artandstitch_versionhistory.pdf) | writes, with arcs |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists it |

No open program reads it. The [pull request for pyembroidery](https://github.com/EmbroidePy/pyembroidery/pull/174) that names it has only empty functions.

This comes from the tool's own documentation or format list. Whether the programs work hasn't been tested.

## Documentation

- [Galil: command reference for the DMC-40x0](https://loen.ucolick.org/K1DM3/docs/SelectedVendorDocs/Galil/DMC40x0-CmdRef-2017-01.pdf) (PDF), for the commands. It doesn't mention quilting
- [Art and Stitch: list of changes](https://cdn.sewingmachinesplus.com/media/products/handi_quilter/hq-qm20807-artnstitch-software/moreinfo/artandstitch_versionhistory.pdf) (PDF), on arcs and pauses
- [CreativeStudio user manual V1.2.0](https://archive.org/details/manualzilla-id-5833243) (2009), [CreativeStudio V2.0.0 complete manual](https://archive.org/details/manualzilla-id-5804335) (May 2009) and [CreativeStudio 6.0 user manual](https://archive.org/details/manualzilla-id-5773291) (January 2015), by Gammill: how to use the program that drives the machine. They explain the ending as "quilt language" and list the other files it takes: `.csq`, `.csqx`, `.dxf`, `.pat` and `.patx`. The layout of the lines isn't described

## Samples

- [EmbroidePy samples](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT): 5 designs, each also in many other formats
- [Stitchables](https://github.com/kohai-ut/Stitchables/tree/e4e56a2d6f1c26fdfbaf8b65d705926d95fcc5ea) (CC BY-SA): 16 designs, each also as SVG

## Original software

None recorded yet.

## Related formats

- [IntelliQuilter](../i/intelliquilter-iqp.md), [Pro-Stitcher](../p/pro-stitcher-hqf.md), [CompuQuilter](../c/compuquilter-cqp.md), [Side Saddle](side-saddle-ssd.md), [BERNINA Q-matic](../b/bernina-q-matic-bqm.md), [Machine Quilting Robot](../m/machine-quilting-robot-mqr.md) and [Innova](../i/innova-autopilot-pat.md): paths for other quilting machines

## Technical specification

One command, or more, on each line of text. This is how the lines are used, with their meaning from Galil's reference:

| Line | Meaning |
|---|---|
| `#CAD2DMC` | a label: the name of the program |
| `CS` | clear the sequence of moves |
| `VMXY` | the moves that follow are in the plane of X and Y |
| `VP x,y` | straight line to x, y |
| `CR radius,start,sweep` | arc. The angles are in degrees, from the direction of positive X. A sweep above 0 goes anticlockwise |
| `VE` | end of the sequence |
| `BGS` | start it |
| `AMS` | wait until it is done |
| `EN` | end of the program |
| `NO text` | does nothing: a comment |

Points are counted from the start of **their own sequence**, not from the start of the file. So the end of one sequence is the origin of the next.

Galil's controller passes over comments, but the files use a few between sequences that look like orders to the quilting program: `NO NEEDLE ON` and `NO NEEDLE OFF`, and `NO PAUSE` with a text.

## Open questions and notes

- Units are the counts of the controller. How many make an inch isn't known. The samples that have an SVG beside them could tell.
- This reading rests on a few files. Other programs may write other commands from Galil's list.

## Sources

- Date, as a limit: [CreativeStudio V2.0.0 complete manual](https://archive.org/details/manualzilla-id-5804335), of May 2009
- <https://www.sewingmachinesplus.com/media/products/handi_quilter/HQ_Pro-Stitcher_User_Manual-04-27-11-WEB.pdf> (the Pro-Stitcher manual of April 2011 has it, which is a limit)
- [Galil: command reference for the DMC-40x0](https://loen.ucolick.org/K1DM3/docs/SelectedVendorDocs/Galil/DMC40x0-CmdRef-2017-01.pdf) (PDF)
- [TrID: file types by ending](https://mark0.net/soft-trid-deflist-q.html)
- [Anne Bright: which file to choose](https://annebrightdesigns.com/product/dan-de-lion/)
- [Pro-Stitcher Premium: reference manual](https://www.sewingmachinesplus.com/media/products/handi_quilter/pro-stitcher-premium/Pro-Stitcher_PREMIUM_Reference_Manual.pdf) (PDF)
- [CreativeStudio user manual V1.2.0](https://archive.org/details/manualzilla-id-5833243)
- [CreativeStudio 6.0 user manual](https://archive.org/details/manualzilla-id-5773291)
