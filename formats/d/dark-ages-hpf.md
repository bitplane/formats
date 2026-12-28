---
id: dark-ages-hpf
name: "Dark Ages HPF image"
also_known_as: ["HPF"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["hpf"]
mime_types: []
platforms: ["Windows"]
developers: ["Nexon"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Dark Ages HPF image

Pictures of walls and other fixed objects in the online game Dark Ages. They are strips 28 pixels wide with 8 bits per pixel, mostly packed with a tree of bits that changes after every byte.

## How to recognise it

A packed file starts with `55 AA 02 FF`. Other files are not packed and have no mark. Names look like `stc00001.hpf`, or `sts00001.hpf` for the snowy versions.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [dalib](https://github.com/eriscorp/dalib) | library that reads and writes the files; some commits (7 of 187) are marked as written with Claude |
| [Talos](https://github.com/adambraly/Talos) | reads the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [darkages-741-re, `hpf.md`](https://github.com/ewrogers/darkages-741-re/blob/ebb35fe397e0f0153c836690fa4e3a3a85107c5f/docs/file-formats/hpf.md): the packing step by step and the picture; the repository has files for AI helpers (`CLAUDE.md`, `AGENTS.md`)
- [dalib, `HpfFile.cs`](https://github.com/eriscorp/dalib/blob/e4dee8b67d7b4e54c3bea83b8a582d2b828cdaf9/DALib/Drawing/HpfFile.cs): the picture
- [Talos, `HPF.cs`](https://github.com/adambraly/Talos/blob/4034d9e6e043a5b6e1b83d24ba1eb5cfe34e835f/Capricorn/Drawing/HPF.cs): the packing and the picture

## Samples

None recorded yet.

## Original software

- [Client 7.41](https://www.darkages.com/download/client.html) at the site of the game (Windows)
- [Clients 7.39, 7.40 and 7.41](https://archive.org/details/DarkAgesKruSetups)

None of them was opened for this page.

## Related formats

- [EPF image (Nexus: The Kingdom of the Winds, Dark Ages)](../n/nexustk-epf.md): pictures of creatures and of the screen
- [Dark Ages ground tiles](../d/dark-ages-tile-bank.md): the ground

## Technical specification

**After unpacking**, the first 8 bytes have no known meaning. The rest is one byte per pixel, 28 pixels per row, top row first. The height is the length of the rest divided by 28. Palettes are files of 768 bytes; the table `stcpal.tbl` chooses one by the number of the picture. Colour 0 is clear.

**Packing.** A packed file has the 4 bytes `55 AA 02 FF` and then a stream of bits. The bits of each byte are used from the lowest up.

The tree has 256 inner nodes, numbered 0 to 255, and 257 leaves, numbered 256 to 512. At the start the children of node *i* are 2*i* + 1 (bit 0) and 2*i* + 2 (bit 1). Node 0 is the root. To read a value:

1. Start at the root and follow one bit at a time until a leaf is reached.
2. The value is the number of the leaf less 256. A value of 256 is the end of the data. Any other value is a byte of output.
3. Change the tree, as follows.

The change moves the leaf that was just used nearer to the root. Take that leaf as *a*, its parent as *b* and the parent of *b* as *c*. The other child of *c*, the brother of *b*, is *d*. Swap *a* and *d*: *a* becomes a child of *c* in the place of *d*, and *d* becomes a child of *b* in the place where *a* was. Each keeps its own subtree. Then take *c* as the new *a* and do the same again. Stop when *a* is the root or the parent of *a* is the root.

All three readers use the same tree and the same change.

## Open questions and notes

- darkages-741-re counts 23,506 files in the game's archive, of which 841 are not packed.
- Talos accepts only packed files.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dark_Ages_(1999_video_game)>
- [darkages-741-re, `hpf.md`](https://github.com/ewrogers/darkages-741-re/blob/ebb35fe397e0f0153c836690fa4e3a3a85107c5f/docs/file-formats/hpf.md)
- [dalib, `HpfFile.cs`](https://github.com/eriscorp/dalib/blob/e4dee8b67d7b4e54c3bea83b8a582d2b828cdaf9/DALib/Drawing/HpfFile.cs)
- [Talos, `HPF.cs`](https://github.com/adambraly/Talos/blob/4034d9e6e043a5b6e1b83d24ba1eb5cfe34e835f/Capricorn/Drawing/HPF.cs)
