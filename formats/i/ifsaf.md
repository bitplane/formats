---
id: ifsaf
name: "IFSAF fractal image"
also_known_as: ["Pulcini IFS"]
kinds: ["raster"]
extensions: ["ifs"]
mime_types: []
platforms: ["Windows"]
developers: ["Giovambattista Pulcini", "Riccardo Rossi", "Carlo Meloni", "Valerio Verrando"]
first_released: "1995"
date_basis: "sourced: dates in the source files and the text of the decoder"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "second reader"]
---

# IFSAF fractal image

IFSAF ("IFS Application Framework") is a free Windows program from Italian students that shows how fractal compression works. It stores a true colour picture as a list of rules: each small block of the picture is described as a smaller, turned and recoloured copy of a larger block of the same picture.

## How to recognise it

The files begin with the bytes 10 FF F5 00 (hexadecimal). This follows from the program's source, where the number is written bit by bit.

## Versions and variants

- IFSAF dlg lite, for Windows NT and 95, writes only colour pictures. The layout below is from its source.
- The full IFSAF for Windows 3 also made grey pictures, with more kinds of blocks. The source of the lite version still has parts of that code, with a longer header. Whether these parts match the files of the full program is not known.

## What opens it

| Program | What it does |
|---|---|
| [IFSAF dlg lite](http://www.verrando.com/pulcini/gp-ifs1.html) | the original program for Windows 95 and NT, free, with source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IFSAF dlg lite: source code](http://www.verrando.com/pulcini/gp-ifs1.html) (`ifssrclt.zip`, 1995): RCENCODE.CPP writes the file, RCDECODE.CPP reads it, PACKING.CPP handles the bits.
- [Overview](http://www.verrando.com/pulcini/gp-ifs11.html), [tutorial](http://www.verrando.com/pulcini/gp-ifs12.html) and [requirements](http://www.verrando.com/pulcini/gp-ifs13.html), by the author.
- [IFS](https://wiki.multimedia.cx/index.php/IFS), MultimediaWiki, a short entry.

## Samples

None recorded yet.

## Original software

IFSAF for Windows 3.x and IFSAF dlg lite. The author's page also has a text about a version for Linux, but it is hidden and has no working link.

## Related formats

- [FIASCO](../f/fiasco.md) and [Fractal Image Format](../f/fractal-image-format.md) hold fractal pictures too.
- [YuvPak fractal image](../y/yuvpak-ifs.md) has the same file ending.

## Technical specification

The file is one stream of bits. A byte is filled from its highest bit down, and each number is written with its lowest bit first. The last byte is filled up with zeros.

| Bits | Meaning |
|---|---|
| 32 | mark, 0x00AFFF08 |
| 16 | width |
| 16 | height |
| 8 | size of a block: a power of two, 4 unless changed |
| 8 | step between source blocks, rows |
| 8 | step between source blocks, columns |
| 16 | radius of the search |
| 6 x (64 + 64 + 8) | for each of six factors: lowest value, highest value (floating point, 8 bytes), number of bits |

The six factors are the contrast of Y, I and Q, then the brightness of Y, I and Q. The header takes 115 bytes. The program uses -1 to 1 for contrast, -255 to 255 for the brightness of Y and -355 to 355 for the brightness of I and Q.

The blocks follow row by row. The program takes the pixels in the order of a Windows bitmap, so the first row of blocks is at the bottom of the picture. Each block has:

| Bits | Meaning |
|---|---|
| 4 | marks for parts of the block with a large error; the reader ignores them |
| a | row of the source block, counted from the start of the search window |
| b | column of the source block, counted likewise |
| 3 | how the source block is turned |
| 8 + 8 | contrast and brightness for Y |
| 8 + 8 | contrast and brightness for I |
| 8 + 8 | contrast and brightness for Q |

The width of the last six numbers is the one from the header, normally 8. A number q means lowest + q x (highest - lowest) / (2^bits - 1).

Source blocks lie in a copy of the picture at half size. With width and height rounded up to whole blocks and then halved:

- n = (half height - block size) / step is the number of positions for rows; columns likewise.
- D = 2 x radius + 1. The width of the row number is the smaller of the two: bits for D, bits for n. "Bits for x" is the logarithm of x to the base 2, rounded up.
- The middle of the window is c = y / (2 x step), where y is the first row of the block, rounded down. The window goes from the larger of c - radius and 0 up to, but not including, the smaller of c + radius + 1 and n. If it starts at 0, its end becomes the smaller of D and n. If it then ends at n, its start becomes the larger of n - D and 0.
- Row of the source block in the half-size picture = (start + stored number) x step.

| Number | Pixel in row i, column j comes from (N = block size) |
|---|---|
| 0 | row i, column j |
| 1 | row i, column N-1-j |
| 2 | row N-1-i, column j |
| 3 | row j, column i |
| 4 | row N-1-j, column N-1-i |
| 5 | row j, column N-1-i |
| 6 | row N-1-i, column N-1-j |
| 7 | row N-1-j, column i |

To decode, start from any picture of the right size, for example a black one. Shrink it to half size by taking the mean of four pixels. Then make each block from its source block: pixel x contrast + brightness, for Y, I and Q. Repeat with the new picture until it no longer changes much.

The colours are:

- Y = 0.299 R + 0.587 G + 0.114 B
- I = 0.5 R - 0.2307047 G - 0.2692953 B + 128
- Q = 0.2026769 R - 0.5 G + 0.2973231 B + 128

and back, with 127 taken from I and Q first:

- R = Y + 1.13918 I + 0.648372 Q
- G = Y - 0.323726 I - 0.67663 Q
- B = Y - 1.32095 I + 1.7835 Q

## Open questions and notes

- The program hands the three bytes of each bitmap pixel to these formulas in the order of the file. In a Windows bitmap that order is blue, green, red, so R in the formulas is really blue. The reader does the same, so the colours come out right.
- The writer adds 128, the reader takes away 127.
- The layout comes from the source code only.

## Sources

- Date and authors: [University works](http://www.verrando.com/pulcini/gp-uw1.html), by the author.
- [IFSAF dlg lite: source code](http://www.verrando.com/pulcini/gp-ifs1.html)
- [Overview](http://www.verrando.com/pulcini/gp-ifs11.html)
- [tutorial](http://www.verrando.com/pulcini/gp-ifs12.html)
- [requirements](http://www.verrando.com/pulcini/gp-ifs13.html)
- [IFS](https://wiki.multimedia.cx/index.php/IFS)
