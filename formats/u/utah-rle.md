---
id: utah-rle
name: "Utah RLE"
also_known_as: ["URT RLE", "Run Length Encoded"]
kinds: ["raster"]
extensions: ["rle"]
mime_types: []
platforms: []
developers: ["Spencer W. Thomas, University of Utah"]
first_released: "~1983"
date_basis: "sourced; the Encyclopedia of Graphics File Formats says about 1983"
registry_ids:
  just_solve: "Utah RLE"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["utahRLE"]
opened_by: "library"
status: researched
needs: ["versions"]
---

# Utah RLE

Pictures for the Utah Raster Toolkit, a set of small programs from the University of Utah for changing and joining pictures. Spencer Thomas designed the format.

## How to recognise it

Begins with `52 CC`. The extension is `.rle`, which other formats also use.

Names other tools give it: `Utah Raster Toolkit bitmap`, `RLE image data`, `Utah Raster :rle:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [Utah Raster Toolkit](https://www2.cs.utah.edu/gdc/projects/urt/) (C) | the owner's own programs; read and write |
| Netpbm | reads with `rletopnm`, writes with `pnmtorle` |
| ImageMagick | reads |
| wuimg | decodes the picture |
| pillow-netpbm (Python) | lets Pillow read it through Netpbm |
| imconv (SDSC) | used by dexvert to convert |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Design of the Utah RLE format](http://www.martinreddy.net/gfx/2d/RLE.txt), Spencer W. Thomas: the specification, without its figures. There are other copies [by Paul Bourke](https://paulbourke.net/dataformats/urt/index.html) and [on trap.mtview.ca.us](https://trap.mtview.ca.us/~tom/tech/file-formats/Utah-Rasterfile.html)
- [The same paper as PDF](https://sarnold.github.io/urt/docs/rle.pdf), with its figures of the header and the steps
- [rle(5)](https://www2.cs.utah.edu/gdc/projects/urt/help/man5/RLE.html), University of Utah: a short description of the bytes
- [Utah Raster Toolkit](https://www2.cs.utah.edu/gdc/projects/urt/), University of Utah
- [Utah RLE](https://www.fileformat.info/format/utah/egff.htm), Encyclopedia of Graphics File Formats
- [RLE.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FUTAH%2FRLE.TXT): "Design of the Utah RLE Format", by Spencer W. Thomas, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [urt-img.tar](ftp://ftp.uni-potsdam.de/pub/unix/graphics/imageprocessing/urt/urt-img.tar)
- [dexvert samples: utahRLE](https://sembiance.com/fileFormatSamples/image/utahRLE/)

## Original software

- [Utah Raster Toolkit](https://www2.cs.utah.edu/gdc/projects/urt/): Unix; writes this format

## Related formats

- [Sun Raster](../s/sun-raster.md): another picture format from Unix computers of that time

## Technical specification

Numbers are little-endian. There can be up to 255 colour channels, though mostly there are three: red, green and blue. The header has 15 bytes:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 2 | `52 CC` |
| 2 | 4 | place of the lower left corner |
| 6 | 4 | width and height |
| 10 | 1 | flags: 1 clear first, 2 no background, 4 alpha, 8 comments |
| 11 | 1 | colour channels, without alpha; 0 means that there is only a palette |
| 12 | 1 | bits per pixel in each channel: 8 |
| 13 | 1 | channels in the palette |
| 14 | 1 | size of the palette, as a power of two |

Then come the background colour, the palette (2 bytes per value) and comments. The background has one byte per channel, and one more if their number is even; with flag 2 there is only one empty byte. The palette has all values of its first channel, then those of the next; the true value is in the high byte. Comments start with their length (2 bytes), and an odd length is followed by a byte of filling.

The picture is a list of steps, from the lowest row to the highest. A step is a byte for its kind and a byte for a number. If 40 (hex) is added to the kind, that second byte is ignored and the number follows in 2 bytes.

| Kind | Meaning |
|---|---|
| 1 | go up by that many rows, back to the left edge |
| 2 | choose a channel (0 red, 1 green, 2 blue, 255 alpha), back to the left edge |
| 3 | skip that many pixels |
| 5 | number + 1 plain values follow; a byte of filling follows if that is odd |
| 6 | the next byte is repeated number + 1 times; a byte of filling follows it |
| 7 | the end |

Thomas's paper only speaks of the length. That the number is one less stands in the university's rle(5) page, and [ImageMagick's reader](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/rle.c) does it that way. Kind 2 has no long form. Kind 7 can be missing at the end of the file; it is there so that several pictures can follow each other in one file.

## Open questions and notes

None recorded yet.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Utah_RLE), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/utahRLE.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/utahRLE.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 453
- Date: <https://www.fileformat.info/format/utah/egff.htm>
- <http://www.martinreddy.net/gfx/2d/RLE.txt>
- <https://www2.cs.utah.edu/gdc/projects/urt/help/man5/RLE.html>
- [Pillow: third-party plugins](https://pillow.readthedocs.io/en/stable/handbook/third-party-plugins.html)
- [Design of the Utah RLE format, copy by Paul Bourke](https://paulbourke.net/dataformats/urt/index.html)
- [Design of the Utah RLE format, copy on trap.mtview.ca.us](https://trap.mtview.ca.us/~tom/tech/file-formats/Utah-Rasterfile.html)
- [Design of the Utah RLE format, PDF](https://sarnold.github.io/urt/docs/rle.pdf)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
