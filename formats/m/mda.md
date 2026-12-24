---
id: mda
name: "MDA"
also_known_as: ["MicroDesign Area", "MicroDesign Page", "MDP"]
kinds: ["raster"]
extensions: ["mda", "mdp"]
mime_types: []
platforms: ["Amstrad PCW"]
developers: ["Creative Technology"]
first_released: "<=1992"
date_basis: "sourced"
registry_ids:
  just_solve: "MDA"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["microDesign"]
opened_by: "library"
status: researched
needs: ["samples"]
---

# MDA

Black-and-white pictures from MicroDesign, a family of page design programs for the Amstrad PCW by Creative Technology. An "area" (`.mda`) can have any size. A "page" (`.mdp`) has one of a few fixed paper sizes. On the PCW's screen each pixel is twice as tall as wide.

## How to recognise it

Begins with `.MDA` or `.MDP`, followed by `MicroDesignPCW` and a version.

Names other tools give it: `MicroDesign data`, `MicroDesign Area bitmap`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Area, `v1.00` | not found | MicroDesign 2, ProSCAN and Tweak. Only solid black and white are shortened | [Creative Technology](http://www.chiark.greenend.org.uk/~jacobn/cpm/mdaspec.html) |
| Area, `v1.30` | 1992 or earlier | MicroDesign 3. Each row is packed in the best of three ways | [Creative Technology](http://www.chiark.greenend.org.uk/~jacobn/cpm/mdaspec.html) |
| Page | 1992 or earlier | MicroDesign 3. As above, with the paper size | [Creative Technology](http://www.chiark.greenend.org.uk/~jacobn/cpm/mdaspec.html) |

## What opens it

| Program | What it does |
|---|---|
| MicroDesign 3 | reads and writes all kinds |
| [Netpbm `mdatopbm`](https://netpbm.sourceforge.net/doc/mdatopbm.html) and [`pbmtomda`](https://netpbm.sourceforge.net/doc/pbmtomda.html) | read areas and pages; write areas |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Page and area file specifications](http://www.chiark.greenend.org.uk/~jacobn/cpm/mdaspec.html), Creative Technology, 1992, with added notes; also as [a scan of the original](http://www.chiark.greenend.org.uk/~jacobn/cpm/mdaspec.pdf)
- [CPCWiki: MicroDesign](http://www.cpcwiki.eu/index.php/MicroDesign) and [MicroDesign Plus](http://www.cpcwiki.eu/index.php/MicroDesign_Plus) (not checked: the site refuses automated readers)

## Samples

- [dexvert samples: microDesign](https://sembiance.com/fileFormatSamples/image/microDesign/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Little-endian. The first 128 bytes are a "stamp" of text: `.MDA` or `.MDP`, `MicroDesignPCW`, the version, and the user's serial number. In a page, byte 34 gives the resolution (0 = 240, 1 = 360, 2 = 300 dots per inch) and byte 35 the paper size (0 = A5 upright, 1 = A5 sideways, 2 = A4 upright, 3 = A4 sideways, 4 and 5 = A5 upright and sideways in high resolution).

| Offset | Size | Meaning |
|---|---|---|
| 128 | 2 | height, a multiple of 4 |
| 130 | 2 | width in bytes |
| 132 | | rows of pixels, the leftmost in the highest bit; 1 is white |

The top row comes first. In the old kind, a `00` or `FF` byte is followed by a count of these bytes, itself included, where 0 means 256. Such a run can go on into the next rows.

In the new kind, each row begins with a byte: 0 = one value for the whole row, 1 = run lengths, 2 = run lengths of the difference (XOR) from the row above. In the run lengths, a byte N from 0 to 127 is followed by N + 1 plain bytes. From 129 to 255 the next byte is repeated 257 − N times. The document says nothing about 128.

## Open questions and notes

- Whether the Amstrad CPC program MicroDesign uses a similar format is an open question on the ArchiveTeam wiki.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MDA>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MDA), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/microDesign.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/microDesign.js)
- [Page and area file specifications](http://www.chiark.greenend.org.uk/~jacobn/cpm/mdaspec.html)
