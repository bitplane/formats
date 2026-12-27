---
id: pc-98-plane-files
name: "NEC PC-98 screen planes (B1, R1, G1, E1)"
also_known_as: []
kinds: ["raster"]
extensions: ["b1", "r1", "g1", "e1"]
mime_types: []
platforms: ["NEC PC-98"]
developers: []
first_released: "<=1994"
date_basis: "sourced limit: BIN2IMG at Vector"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "specification"]
---

# NEC PC-98 screen planes (B1, R1, G1, E1)

Pictures of the screen of an NEC PC-98 computer, stored as plain copies of its video memory. The computer keeps a picture as separate planes of 1 bit per pixel, and each plane becomes a file of its own. Z's STAFF KiD, a paint program by Zeit, is one of the programs that used them.

## How to recognise it

There is no signature. Up to four files belong together: they have the same name and the endings `.B1`, `.R1`, `.G1` and `.E1`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| `.B1`, `.R1` and `.G1` | 3 bits per pixel, 8 colours | [PictureFan's help](https://iooiau.net/picturefan/help/formats.html) |
| with `.E1` as well | 4 bits per pixel, 16 colours | [PictureFan's help](https://iooiau.net/picturefan/help/formats.html) |

PictureFan also tells three kinds of these files apart: "standard", "N88-BASIC" and "Quick-BASIC". Its help doesn't say how they differ.

## What opens it

| Program | What it does |
|---|---|
| [PictureFan](https://iooiau.net/picturefan/help/formats.html) (Windows, in Japanese) | reads the planes as one colour picture; doesn't write them |
| [mg](https://www.vector.co.jp/soft/dos/art/se002524.html) (MS-DOS, in Japanese) | reads and writes the planes |
| [BIN2IMG](https://www.vector.co.jp/soft/dos/art/se007627.html) (MS-DOS, in Japanese) | shows and converts one-bit pictures; its list has the four endings as plain files of Z's STAFF KiD |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PictureFan's list of formats](https://iooiau.net/picturefan/help/formats.html): size, colours, and what happens when a plane or the palette is missing, in Japanese
- [BIN2IMG](https://www.vector.co.jp/soft/dos/art/se007627.html): names the endings and the program they come from, in Japanese
- [A paper on a database of pictures](https://archive.org/details/manualzilla-id-6607504), in Japanese: the writers read pictures with Z's STAFF Kid98 and saved them as plain files

## Samples

None recorded yet.

## Original software

- [PC-98 Software and Games Compilation](https://archive.org/details/pc-98_compilation) at the Internet Archive names a file `Zs Staff Kid98.rar` in its list
- [mg](https://www.vector.co.jp/soft/dos/art/se002524.html) at Vector: a converter for DOS, freeware

None of them was opened for this page.

## Related formats

- [NEC PC-98 Z's Staff Kid98 (ZIM)](../n/nec-pc-98-z-s-staff-kid98.md): the packed format of the same program
- [BSAVE Image](../b/bsave-image.md): copies of screen memory written by BASIC

## Technical specification

From PictureFan's help. The picture has 640 × 400 pixels. The files are plain copies of the screen's planes: their letters stand for blue, red and green, and `.E1` is the fourth plane. No data are packed.

- Without the `.E1` file it is a picture in the computer's 8 digital colours.
- If one of the other files is missing, that plane counts as 0 everywhere.
- The colours can be in a palette file with the same name, `.ALG` or `.RGB`, in the same folder. If both exist, PictureFan takes `.ALG`. Without either it uses standard colours.

At 1 bit per pixel, a plane of this size is 32,000 bytes.

## Open questions and notes

- The order of the bits in a byte, the difference between the three kinds and the layout of the two palette files weren't found.
- Two searches for a written description found none.

## Sources

- Date: [BIN2IMG 1.53b at Vector](https://www.vector.co.jp/soft/dl/dos/art/se007627.html), whose file `b2i153b.lzh` is of 27 September 1994
- [mg](https://www.vector.co.jp/soft/dos/art/se002524.html)
- [PictureFan's list of formats](https://iooiau.net/picturefan/help/formats.html)
- [BIN2IMG](https://www.vector.co.jp/soft/dos/art/se007627.html)
