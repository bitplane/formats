---
id: plane-minimizing-bitmap
name: "Plane Minimizing Bitmap (PMBC)"
also_known_as: []
kinds: ["raster"]
extensions: ["pmbc"]
mime_types: []
platforms: ["Amiga"]
developers: ["Black Belt Systems"]
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["planeMinimizingBitmap"]
opened_by: "library"
status: researched
needs: []
---

# Plane Minimizing Bitmap (PMBC)

A lossless format for 24-bit pictures by Black Belt Systems, made for their Amiga programs Imagemaster and Image Professional.

## How to recognise it

Begins `PMBC`, or `PmBC` when the picture has a mask. TrID knows only the first, from 3 files.

## Versions and variants

| First 4 bytes | What the file holds |
|---|---|
| `PMBC` | red, green and blue |
| `PmBC` | red, green, blue and a mask, 8 bits each |

There is no version number in the file. The maker said in 1991 that the format could still change without notice. The layout below is the one read and written by the modules of Imagemaster 1.60, whose script is from 1993. The two modules are dated 29 February 1992, and are byte for byte the same in all eleven sets of disks that were looked at, from 1992 to 1995.

## What opens it

| Program | What it does |
|---|---|
| [pillow-imagemaster](https://github.com/bitplane/pillow-imagemaster) (Pillow plugin) | load and save |
| Imagemaster, Image Professional (closed, Amiga) | load and save, with a module by the maker |

## Documentation

- [AmigaOS wiki: PMBC IFF High-color Image Format](https://wiki.amigaos.net/wiki/PMBC_IFF_High-color_Image_Format): an announcement by the maker, with no layout

- The program's manual, in `apa.lzh` on the [disks of Imagemaster 1.60](https://aminet.net/package/gfx/edit/ImageMaster), cut in two on disks 4 and 5. It describes the format in a few lines, in `hlp_save` and `imh_idfile`

None from the makers with a layout was found. The one below was worked out for this page.

## Samples

- `Balls.pmbc`, on a [disk of pictures](https://discmaster.textfiles.com/view/21003/BS1%20part%2005.zip/BS1%20part%205/Images.adf) in a collection of Amiga disks on DiscMaster
- TrID's definition was made from 3 files

## Original software

- [Imagemaster 1.60](https://aminet.net/package/gfx/edit/ImageMaster), the full program on seven disk images, from Aminet. Black Belt Systems made it free to use and pass on. The PMBC module is on them: `rdpmbc` reads, `wrpmbc` writes, and the ARexx script `pmbc.rexx` (Ben Williams, revision 1.06, 27 February 1993) runs them from the program. They are inside `piarc.lzh`, which is cut in two: join `piarc.lzh.parta` from disk 6 and `piarc.lzh.partb` from disk 7
- [More modules for it](https://aminet.net/package/gfx/edit/ImageMaster_Modules), by others, on the same terms

## Related formats

- [ILBM](../i/ilbm.md): the 24-bit kind is what the maker compared it with
- [TRIM](../t/trim-imagemaster.md): another lossless format by the same maker, usually smaller
- [Imagemaster mask](../i/imagemaster-mask.md): the same masks in a file of their own
- [UPB8](../u/upb8.md): brushes from an older paint program by the same maker

## Technical specification

Worked out from the code of `rdpmbc` and `wrpmbc`, the maker's own reader and writer in Imagemaster 1.60. It was then checked by running both in a 68000 emulator, against a reader and a writer made from this layout:

- 3,000 generated pictures up to 40×40 in size, with and without a mask, were saved by `wrpmbc` and by our writer. Both readers gave the same pixels from every file. `wrpmbc` itself used every kind of block and every mode below.
- 2,000 valid files that `wrpmbc` would not write gave the same pixels in both readers.
- 3,000 cut-off or altered files were tried, to see what is refused.
- 640×400, 4095×9, 32767×1 and 1×32767 were tried too.

A second reader and writer were made from this page alone, and compared with `rdpmbc` and `wrpmbc` in the same way. They agreed on 31,306 blocks written by both, and on 350 valid files that `wrpmbc` would not write. Of 350 damaged files, the new reader refused 200 and read the rest exactly as `rdpmbc` did.

Imagemaster 1.60 itself was then run in an Amiga emulator. It opened a 640×400 picture from the new writer, and saved it again with every pixel the same. It was not tried on a real Amiga. One file from elsewhere, `Balls.pmbc`, was read too: see the open questions below.

### Header

Numbers are big-endian.

| Byte | Size | Meaning |
|---|---|---|
| 0 | 4 | `PMBC`, or `PmBC` with a mask |
| 4 | 2 | width in pixels |
| 6 | 2 | height in pixels |
| 8 | | the blocks |

The picture is cut into blocks of 8×8 pixels, stored from left to right, then from top to bottom. There are width / 8 across and height / 8 down, both rounded up. Blocks at the right and bottom edges are stored whole, and the pixels outside the picture are thrown away.

Nothing lies between blocks, and there is no table of where they begin. The file ends after the last block, with no end mark or checksum. `rdpmbc` ignores anything after it. The maker's script refuses to load a picture more than 32767 wide or high.

### Blocks

Red, green and blue are packed separately, as planes of 64 values. A plane that is the same as another is stored once. The top 3 bits of a block's first byte say what the block holds, and the low 5 bits are the mode of its first plane, or part of a grey value.

| Top 3 bits | First byte | The block holds |
|---|---|---|
| 0 | `00` to `1F` | one plane, for red, green and blue |
| 1 | `20` to `3F` | a plane for red, then one for green and blue |
| 2 | `40` to `5F` | a plane for red and blue, then one for green |
| 3 | `60` to `7F` | a plane for red and green, then one for blue |
| 4 | `80` to `9F` | a plane each for red, green and blue |
| 5 | `A0` to `BF` | nothing more: all pixels are the grey `00` to `1F`, which is the low 5 bits |
| 6 | `C0` to `DF` | nothing more: all pixels are the grey `70` to `8F`, which is the low 5 bits + `70` |
| 7 | `E0` to `FF` | nothing more: all pixels are the grey `E0` to `FF`, which is the byte itself |

In a `PmBC` file, a plane for the mask follows in every block, also after kinds 5 to 7.

The second and later planes, and the mask, begin with a mode byte of their own. Only its low 5 bits count. `wrpmbc` puts the block's top 3 bits there again, but after a block of kind 5 to 7 the mask gets those of an earlier block. A reader has to ignore them.

### Masks

A mask is 0 for pixels outside the shape. **Imagemaster writes 1, not 255, for those inside**, for example when an oval is cut out of a picture. A reader that uses the mask as alpha must turn 1 into 255, or the picture is almost invisible.

When Imagemaster lays a picture over another, any value from 1 to 255 is fully solid. It has no half see-through pixels. It ignores the mask when it shows a picture by itself, so the colours outside the shape can be seen. In a cut-out they are black.

### Modes of a plane

| Mode | What follows | Values |
|---|---|---|
| `00` | 1 byte | all 64 are this value |
| `01` | 1 byte *n*, then *n* bytes | packed bit planes, in spiral order |
| `02` to `17` | that many values (2 to 23), then bit planes of indexes | a palette for this plane |
| `18` | 64 bytes | the values, row by row |
| `19` | 1 byte *n*, then *n* bytes | packed values, in spiral order |
| `1A` | first value, step | a slope across: every row is the same |
| `1B` | first value, 7 steps | the same, with a step for each column |
| `1C` | first value, step | a slope down: every column is the same |
| `1D` | first value, 7 steps | the same, with a step for each row |
| `1E`, `1F` | | not used: `rdpmbc` stops |

**Slopes.** The step is taken away, not added: each value is the one before minus the step, keeping only the low 8 bits. In `1A` and `1B` the first value is for the left column. In `1C` and `1D` it is for the top row.

**Palettes.** The mode is the number of values, *n*. After them come as many bit planes as are needed to count from 0 to *n* - 1:

| Mode | Bit planes | Bytes after the mode |
|---|---|---|
| `02` | 1 | 2 + 8 |
| `03`, `04` | 2 | *n* + 16 |
| `05` to `08` | 3 | *n* + 24 |
| `09` to `10` | 4 | *n* + 32 |
| `11` to `17` | 5 | *n* + 40 |

The plane with the highest bit is first. Each has 8 bytes, one for each row from the top, and the highest bit of a byte is the left pixel. The bits of a pixel make an index into the palette, counted from 0. These planes are not packed and not in spiral order.

**Packed values, `19`.** Unpack the *n* bytes with PackBits, until there are 64 values. Put them in the block in spiral order.

**Packed bit planes, `01`.** Unpack the *n* bytes in the same way. The 64 bytes are 8 bit planes of 8 bytes, with the highest bit of the values first. In each plane the highest bit of the first byte is for the first pixel in spiral order, and the lowest bit of the last byte is for the last one.

**PackBits.** Read a control byte *c*:

| *c* | Meaning |
|---|---|
| 0 to 127 | the next *c* + 1 bytes are copied |
| 128 | nothing |
| 129 to 255 | the next byte is repeated 257 - *c* times |

Go on after the *n* bytes even if some were not used.

**Spiral order.** It starts at the top left, runs along the top row, and goes clockwise inwards. The number shows when each pixel comes:

     0  1  2  3  4  5  6  7
    27 28 29 30 31 32 33  8
    26 47 48 49 50 51 34  9
    25 46 59 60 61 52 35 10
    24 45 58 63 62 53 36 11
    23 44 57 56 55 54 37 12
    22 43 42 41 40 39 38 13
    21 20 19 18 17 16 15 14

### Examples

A picture of 24×8 pixels, written by `wrpmbc`. All numbers are hexadecimal:

    50 4D 42 43  00 18  00 08  A5  3A 10 F0  20 00  02 40 C8  E0 C1 83 07 0E 1C 38 70

| Bytes | Meaning |
|---|---|
| `50 4D 42 43` | `PMBC` |
| `00 18`, `00 08` | 24 wide, 8 high: three blocks |
| `A5` | block 1: kind 5, so all pixels have red, green and blue `05` |
| `3A` | block 2: kind 1 (red, then green and blue), and mode `1A` for red |
| `10 F0` | first value `10`, step `F0`: every row of red is `10 20 30 40 50 60 70 80` |
| `20 00` | green and blue: mode `00`, all `00`. The `20` is the kind again |
| `02` | block 3: kind 0 (grey), and mode `02`, a palette of 2 |
| `40 C8` | the palette |
| `E0 C1` ... `70` | one bit plane. `E0` is 11100000, so the top row is `C8 C8 C8 40 40 40 40 40`. `C1` is 11000001, so the next is `C8 C8 40 40 40 40 40 C8` |

Two of 8×8 pixels with packed data, made by hand and read by `rdpmbc`:

- `50 4D 42 43 00 08 00 08 01 04 00 FF C2 00`: the 4 bytes unpack to `FF` and 63 times `00`. Only the highest bit of the first 8 pixels is set, so the top row is grey `80` and the rest is black.
- `50 4D 42 43 00 08 00 08 19 04 F9 80 C9 44`: 8 times `80`, then 56 times `44`. The top row is grey `80` and the rest is grey `44`.

### Reading damaged files

`rdpmbc` stops when the file ends too early, or at mode `1E` or `1F`. What it had already read stays in the picture. It does not notice these faults, and then uses whatever is in memory:

- an index beyond the end of a palette
- packed data that gives fewer or more than 64 bytes

`wrpmbc` never writes them, so a reader can refuse them. A block takes at least 1 byte, so a file cannot hold more pixels than 64 times its size. Check this before setting memory aside. For a width or height of 0, `wrpmbc` writes only the header, and `rdpmbc` reads nothing and reports no error.

### Writing

Any valid choice of kinds and modes can be read. For smaller files, use the shortest mode for each plane. `wrpmbc` chooses like this:

1. The kind is 5 to 7 if the block is one grey in their ranges. Otherwise it is the one with the fewest planes.
2. With one value in the plane, the mode is `00`.
3. The plain choice is a palette for 2 to 23 different values, lowest value first, and `18` for more.
4. A slope or a packed mode is used only when it is shorter than the plain choice and than every other one. When two of them are equally short, the plain choice is used, even if it is longer.

### Fault in the original writer

The format loses nothing, but **`wrpmbc` loses pixels at some sizes**. The file is still valid. It gives some pixels, in the colours and the mask, the value of the first pixel of their block:

| Size | Pixels lost |
|---|---|
| width and height both not multiples of 8, height over 8 | in the last block of the top row of blocks: the part inside the picture, from row (height mod 8) to row 7 |
| width over 8 and not a multiple of 8, height under 8 | in every block: from column (width mod 8) of the block to column 7 |

At other sizes nothing is lost. All sizes from 1×1 to 26×26 were tried. The lost pixels cannot be got back from the file. They only show that the file was made by this program, so a reader needs to do nothing about them.

Outside the picture, `wrpmbc` fills edge blocks with whatever follows in memory, such as the next row. A new writer can repeat the last pixel instead.

## Open questions and notes

- Only one file was found that was not made for the test, `Balls.pmbc`. `rdpmbc` and the reader made from this layout give the same pixels from it.
- It is not known whether files from before February 1992 have the same layout.
- The announcement says a picture can have 8 bits of alpha or a 1-bit mask, and the manual says "an alpha channel and image shape mask". The file has only one way to store both, with 8 bits for each pixel, and nothing in it says which was meant. No program that writes real alpha was found.
- The announcement says the files were about 16% smaller on average than 24-bit [ILBM](../i/ilbm.md), and at best 30 to 40 times smaller. This was not tested.
- The title of the wiki's page says IFF, but the file has no IFF chunks. The announcement says so too.
- The program's own list of modules calls the format "PMBC exact file".

## Sources

- Date: [AmigaOS wiki: PMBC](https://wiki.amigaos.net/wiki/PMBC_IFF_High-color_Image_Format), notice of 1 December 1991 says it is available now. Read 2026-12-23
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Plane Minimizing Bitmap Compression bitmap)
- Layout: `rdpmbc` (26,324 bytes), `wrpmbc` (26,888 bytes) and `pmbc.rexx`, in `piarc.lzh` on the disks of Imagemaster 1.60, read and run 2026-12-23
- How the program passes a picture to a module: `texture.c` in the maker's developer kit, `dd.lzh` on disk 1 of the same disks, read 2026-12-23
- Masks: Imagemaster 1.60 in an Amiga emulator, 2026-12-23. An oval was cut out and saved, and a picture with 16 mask values was laid over another with the `merge` command
- What the format is for: `hlp_save` and `imh_idfile` in the program's manual, read 2026-12-23
- Free release: [readme on Aminet](https://aminet.net/package/gfx/edit/ImageMaster), 2008
