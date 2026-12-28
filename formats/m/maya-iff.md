---
id: maya-iff
name: "Maya IFF"
also_known_as: []
kinds: ["raster"]
extensions: ["iff", "tdi"]
mime_types: []
platforms: []
developers: ["Alias", "Autodesk"]
first_released: "<=1997"
date_basis: "sourced limit: the copyright line of a reader and writer by Mike Taylor, 1997 to 1999; our estimate without a source: about 1990"
registry_ids:
  just_solve: "Maya IFF"
  pronom: ["fmt/1169"]
  wikidata: []
  loc: []
  dexvert: ["mayaIFF"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Maya IFF

The picture format of Maya, a 3D program that was first made by Alias and now belongs to Autodesk. It can hold colours, transparency and depth. It is a variant of the Amiga's [IFF](https://fileformats.archiveteam.org/wiki/IFF) system, but is not the same as the Amiga picture format. It is also known as the TDI Explore format.

## How to recognise it

Begins with `FOR4`, then a length, then `CIMG`. The extensions are `.iff` and `.tdi`. Amiga pictures with the same extension begin with `FORM`.

Names other tools give it: `Alias Maya Image File`, `Maya IFF bitmap`, `Maya/TDI Explore :tdi:`.

## Versions and variants

PRONOM lists one kind, [fmt/1169](https://pronom.nationalarchives.gov.uk/fmt/1169). No list of versions was found.

## What opens it

| Program | What it does |
|---|---|
| OpenImageIO | reads and writes files with tiles, plain or with run lengths; a depth channel is read along with the colours, but not on its own |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [File Formats](https://download.autodesk.com/us/support/files/fileformats.pdf), Autodesk: chapter 3 gives an overview of the format
- [`iffReader.cpp`](https://learn.foundry.com/nuke/developers/63/ndkdevguide/examples/iffReader.cpp), an example in the guide for makers of Nuke plug-ins
- [OpenImageIO: IFF](https://openimageio.readthedocs.io/en/latest/builtinplugins.html#iff)
- OpenImageIO's source names its own sources: a PDF of Maya's "File Formats" manual on a University of Washington server, which now needs a login, and the Affine Toolkit by Thomas E. Burge.

## Samples

- [dexvert samples: mayaIFF](https://sembiance.com/fileFormatSamples/image/mayaIFF/)

## Original software

None recorded yet.

## Related formats

- [ILBM](../i/ilbm.md): the Amiga picture format, which uses the same extension
- [Maya icons / swatches](../m/maya-icons-swatches.md)
- [Maya scene](../m/maya-scene.md): the scenes of the same program; the binary form is built of similar blocks

## Technical specification

From OpenImageIO's source. Big-endian blocks, each with a four-letter name and a length, as in IFF.

| Block | Meaning |
|---|---|
| `FOR4` … `CIMG` | the whole picture |
| `TBHD` | width, height, kinds of channels, bits per value, number of tiles, packing (0 = none, 1 = run lengths) |
| `AUTH`, `DATE` | who made it, and when |
| `FOR4` … `TBMP` | the pixels |
| `RGBA` | one tile: its four edges, then the colours |
| `ZBUF` | the same for depth |

A block is filled up to a multiple of 4 bytes, which the length doesn't count.

**`TBHD`:** width and height (4 bytes each), shape of a pixel (2 + 2), flags (4), 0 for 8 bits or 1 for 16 bits per value (2), number of tiles (2), packing (4), and in files with a longer `TBHD` the position (4 + 4). Flags: 1 colours, 2 transparency, 4 depth.

**A tile:** left, top, right and bottom edge (2 bytes each). Both edges belong to the tile, so its width is right − left + 1. Then the pixels:

- If the length of the block is less than 8 + the full size of the tile, the tile is packed. Otherwise it is plain, even if `TBHD` says 1.
- Plain pixels have their channels in reverse order: blue, green, red, or transparency, blue, green, red.
- In a packed tile each channel is packed by itself for the whole tile, in the order (transparency), blue, green, red. With 16 bits per value the low bytes of all channels come first and then all high bytes, in the same order.
- Packing: the lower 7 bits of a byte plus 1 are a count. If the top bit is set, the next byte is repeated so many times. If not, so many plain bytes follow.

OpenImageIO puts row 0 of the tiles at the start of its picture and doesn't turn it.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [`iffReader.cpp`](https://learn.foundry.com/nuke/developers/63/ndkdevguide/examples/iffReader.cpp) in Foundry's guide for Nuke, with a copyright line that begins in 1997
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Maya_IFF), CC0
- [oiio: `src/iff.imageio/iffinput.cpp`](https://github.com/AcademySoftwareFoundation/OpenImageIO/blob/3aa2025971b79c644a14ff031d049bf1a44dbd5b/src/iff.imageio/iffinput.cpp)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 144
- <https://openimageio.readthedocs.io/en/latest/builtinplugins.html>
- [oiio: `src/iff.imageio/iff_pvt.h`](https://github.com/AcademySoftwareFoundation/OpenImageIO/blob/3aa2025971b79c644a14ff031d049bf1a44dbd5b/src/iff.imageio/iff_pvt.h)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
