---
id: jacquard-card-jc5
name: "Jacquard card file (JC5)"
also_known_as: ["JC3", "JC4", "JC6", "JC7"]
kinds: ["raster"]
extensions: ["jc5", "zc5", "jc4", "jc3"]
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
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples"]
---

# Jacquard card file (JC5)

A file for the controller of an electronic jacquard loom, where every warp thread, or group of threads, can be lifted by itself. Their makers call it a card. It is written by textile design programs such as NedGraphics and ArahWeave. NedGraphics connects it with controllers by Stäubli.

## How to recognise it

Only the endings are known: `.jc5`, and `.zc5`, which ArahWeave lists beside it. The list says that the file can be packed, so `.zc5` may be the packed form.

## Versions and variants

ArahWeave's list has a row of these formats:

| Name | Ending | What the list says |
|---|---|---|
| JC3 | `.jc3` | on floppy disks that aren't DOS disks, one design to a disk |
| JC4, JC4B | `.jc4` | the same, but with room for several designs |
| JC5 | `.jc5`, `.zc5` | can be packed |
| JC6, JC7 | `.jc5`, `.zc5` | as JC5, with a picture of the cloth as an icon for the loom's screen, the weft yarn count and the colours |

NedGraphics says that settings of the loom can be put in a JC5 file.

## What opens it

| Program | What it does |
|---|---|
| [ArahWeave](https://www.arahne.si/products/arahweave/) | reads and writes JC3 to JC7, in its jacquard editions |
| [NedGraphics Jacquard Connect](https://www.nedgraphics.com/product/jacquard-connect/) | sends JC5 to the loom |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One web search and the pages of the two makers gave no layout.

## Samples

None recorded yet.

## Original software

- [ArahWeave demo](https://www.arahne.si/learn-support/software-demo/), from its maker

## Related formats

- `.ep` is another card format, in the same lists. No page here yet.
- [WIF](../w/weaving-information-file.md) is the shared file for looms with shafts.

## Technical specification

No description of the layout was found.

## Open questions and notes

- A card is close to a picture of 1 bit for each point: a row for each weft thread and a column for each hook of the loom. That is our guess from what a card does, not from a file.

## Sources

- Date: not found.
- [ArahWeave: list of formats](https://www.arahne.si/products/arahweave/)
- [NedGraphics: Jacquard Connect](https://www.nedgraphics.com/product/jacquard-connect/)
