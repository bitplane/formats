---
id: mrf-monochrome-recursive-format
name: "MRF (Monochrome Recursive Format)"
also_known_as: []
kinds: ["raster"]
extensions: ["mrf"]
mime_types: []
platforms: []
developers: ["Russell Marks"]
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: "MRF (Monochrome Recursive Format)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["monochromeRecursiveFormat"]
opened_by: "library"
status: researched
needs: []
---

# MRF (Monochrome Recursive Format)

A small format for black-and-white pictures by Russell Marks. It cuts the picture into smaller and smaller squares until each has one colour.

## How to recognise it

Files begin with a 4-byte ASCII signature: "`MRF1`".

Names other tools give it: `Monochrome Recursive Format`, `Mrf :mrf:`.

## Versions and variants

Only one version is known.

## What opens it

| Program | What it does |
|---|---|
| [Netpbm `mrftopbm`](https://netpbm.sourceforge.net/doc/mrftopbm.html) and `pbmtomrf` | read and write; made from the author's own programs, which are in the public domain |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MRF format](https://netpbm.sourceforge.net/doc/mrf.html), the full specification by the author

## Samples

- [dexvert samples: monochromeRecursiveFormat](https://sembiance.com/fileFormatSamples/image/monochromeRecursiveFormat/)

## Original software

- [Netpbm](https://netpbm.sourceforge.net/): `pbmtomrf` writes the format

## Related formats

- [PRF (Polychrome Recursive Format)](../p/prf-polychrome-recursive-format.md): a later format for grey and colour
- [Meta Raster Format](../m/meta-raster-format.md): another format with the extension `.mrf`; not related

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `MRF1` |
| 4 | 4 | width, big-endian |
| 8 | 4 | height, big-endian |
| 12 | 1 | always 0 |
| 13 | | packed pixels, to the end of the file |

The picture is cut into squares of 64×64. For each square, a 1 bit means "all one colour" and the next bit gives it: 0 black, 1 white. A 0 bit means that the square is cut into four, and each quarter is treated the same way. The order is top left, top right, bottom left, bottom right. Single pixels have only the colour bit. The squares go from left to right and from top to bottom, and the bits of a byte are used from the highest down. Where the picture doesn't fill the last squares, the extra pixels are thrown away.

## Open questions and notes

- The author's text says that the name stands for "monochrome recursive format". Some lists have a different story, based on the author's name.
- Netpbm's copy of the text is dated 1991. The ArchiveTeam wiki gives 1997. The text mentions JPEG 2000 and PNG, so it was changed later than 1991.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MRF_(Monochrome_Recursive_Format)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MRF_(Monochrome_Recursive_Format)), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/monochromeRecursiveFormat.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/monochromeRecursiveFormat.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 267
- [MRF format](https://netpbm.sourceforge.net/doc/mrf.html)
