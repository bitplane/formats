---
id: trim-imagemaster
name: "TRIM (Imagemaster)"
also_known_as: ["24-bit TRIM"]
kinds: ["raster"]
extensions: ["trm"]
mime_types: []
platforms: ["Amiga"]
developers: ["Black Belt Systems"]
first_released: "<=1993"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: []
---

# TRIM (Imagemaster)

A lossless format for 24-bit pictures by Black Belt Systems, built into their Amiga program Imagemaster. The manual says it takes half the space of a 24-bit [ILBM](../i/ilbm.md), and advises it for pictures that are loaded and saved many times.

## How to recognise it

An IFF file of the type `TRIM`: it begins `FORM`, then 4 bytes of length, then `TRIM`. The maker's own sample has the extension `.trm`. The program doesn't add one.

## Versions and variants

| Pixel chunk | What the file holds |
|---|---|
| `RGBT` | red, green and blue |
| `MONO` | one plane, for a grey picture |

Either can have a mask. There is no version number in the file. The layout below is the one of Imagemaster 1.60.

TRIM is in every version of Imagemaster R/t that was looked at: 1.00 (August 1993), 1.06, 1.50 and 1.60. It is not in the versions before R/t, up to 9.51 (April 1993). All four write the same files. The code that unpacks was rewritten after 1.00, and the new one has a fault, described below.

## What opens it

| Program | What it does |
|---|---|
| [pillow-imagemaster](https://github.com/bitplane/pillow-imagemaster) (Pillow plugin) | load and save. It mends the masks that Imagemaster spoils |
| Imagemaster R/t (closed, Amiga) | load and save |

## Documentation

- The program's manual, in `hlp_save`: what the format is for, with no layout. It is in `apa.lzh` on the disks below, cut in two on disks 4 and 5

Nothing with a layout was found. The one below was worked out for this page.

## Samples

- `Darwin.trm`, a grey picture of 324×203 pixels by the maker. It is with the pictures of the help in Imagemaster R/t, on the disks below

## Original software

- [Imagemaster 1.60](https://aminet.net/package/gfx/edit/ImageMaster), the full program on seven disk images, from Aminet. Black Belt Systems made it free to use and pass on. TRIM is in the main program, `im`, not in a module

## Related formats

- [Plane Minimizing Bitmap (PMBC)](../p/plane-minimizing-bitmap.md): another lossless format by the same maker
- [ILBM](../i/ilbm.md): the header chunk is the same. Imagemaster also puts the mask chunk below in its 24-bit ILBM files
- [Imagemaster mask](../i/imagemaster-mask.md): the same masks in a file of their own, packed in another way

## Technical specification

Worked out from the code of Imagemaster 1.60, and checked in three ways against a reader and a writer made from this layout:

- The program's own packing routines were run in a 68000 emulator, on 2,688 generated planes and 2,500 masks. Each side read what the other had packed, with every pixel right, except for the two faults described below.
- Imagemaster itself was run in an Amiga emulator. It opened 31 pictures from the new writer and saved them again: colour and grey, with and without masks and notes, from 1×1 to 300×3. A 640×400 picture that it saved was read with every pixel right.
- The maker's sample `Darwin.trm` was read with the same pixels as Imagemaster gives. Imagemaster saves it again byte for byte the same.

- The loading and saving code of R/t 1.00, 1.06, 1.50 and 1.60 was run in a 68000 emulator on about 2,300 more generated pictures. Every pixel was the same both ways, apart from the same two faults.

The layout was also worked out a second time from the programs alone, and the two agree. It was not tried on a real Amiga.

### Chunks

Numbers are big-endian. Each chunk has a name of 4 letters, a length of 4 bytes, and its data, followed by a spare byte if the length is odd. Imagemaster writes them in this order:

| Chunk | Meaning |
|---|---|
| `BMHD` | size of the picture, 20 bytes as in [ILBM](../i/ilbm.md). It says 24 planes and packing 1. Imagemaster refuses other numbers of planes |
| `DPI ` | dots per inch across and down, 2 bytes each |
| `RGBT` or `MONO` | the pixels |
| `MSK9` | a mask, if there is one |
| `ANNO` | a note, if there is one: text that ends with a 0 byte |

**Imagemaster stops reading after the mask**, so it loses a note that comes later, even in its own files. A new writer should put `ANNO` before the pixels.

### Pixels

`RGBT` holds the whole red plane, then green, then blue. `MONO` holds one plane for all three. Imagemaster uses `MONO` when the three are the same. A plane begins at an even place in the chunk: if the one before has an odd length, a spare byte follows it.

A plane has two parts:

1. A list of 256 differences, the most common one first
2. The pixels, as places in that list

Both are made of groups of packed values.

### Groups of values

A group holds a known number of values from 0 to 255. Its first byte has two numbers, *A* in the high 4 bits and *B* in the low 4 bits.

| First byte | What follows |
|---|---|
| *A* is 15 | 1 byte: all values in the group are this |
| *A* is 8 | the values, 1 byte each. Imagemaster writes `80` |
| *B* is 8 | the values, in codes of up to 2 steps |
| other | 1 byte with *C* in the high 4 bits and *D* in the low 4 bits, then the values, in codes of up to 4 steps |

**Codes.** They are strings of bits, with the highest bit of each byte first and no gaps. To read a value, read *A* bits. If they are not all 1, that number is the value. If they are all 1, go on to the next step and read *B* bits, and so on:

| Step | Bits | Value |
|---|---|---|
| 1 | *A* | the number |
| 2 | *B* | the number + 2^*A* - 1 |
| 3 | *C* | the number + 2^*A* + 2^*B* - 2 |
| 4 | *D* | the number + 2^*A* + 2^*B* + 2^*C* - 3 |

A step of 8 bits, and step 4 of any size, is always the last: all its numbers are values, also the one with all bits set. The group ends at a whole byte, and the spare bits are thrown away.

Imagemaster writes only 1 to 7 for *A*, *B* and *C* in codes, and ends them with an 8: `A8`, `AB 80` or `AB C8`. Its reader takes a smaller *D* too, which can make the file smaller.

### The list of differences

Differences are numbered so that small ones have low numbers:

| Number | 0 | 1 | 2 | 3 | 4 | ... | 254 | 255 |
|---|---|---|---|---|---|---|---|---|
| Difference | 0 | -1 | 1 | -2 | 2 | ... | 127 | -128 |

The list is one group of 256 values. Each is the step from the number before it in the list to its own number, and that step is itself numbered as in the table. The first counts from 0. To read the list:

1. Take a value and turn it into a step with the table.
2. Add the step to the number before, and keep the low 8 bits. This is the next number in the list.
3. Turn that number into a difference with the table.

All 256 are in the list, also those that the plane does not use.

### Tiles

The plane is cut into tiles of 16×16 pixels, from left to right and then from top to bottom. Tiles at the right and bottom edges are smaller. Each tile is one group, with a value for every pixel, row by row. The value is the place of the pixel's difference in the list, counted from 0.

### From differences to pixels

Each pixel is a guess plus its difference, keeping the low 8 bits. The guess uses the pixel to the left (*L*), the one above (*U*) and the one above and to the left (*C*):

| Pixel | Guess |
|---|---|
| top left of the picture | 0 |
| rest of the top row | *L* |
| rest of the left column | *U* |
| any other | *U* if \|*L* - *C*\| is less than \|*U* - *C*\|, otherwise *L* |

This goes across the edges of the tiles, so a reader can unpack all the tiles first and then add up the plane row by row.

### Mask

`MSK9` has a value for each pixel, row by row: 0 outside the shape and 1 inside. Imagemaster takes any value but 0 as inside. They are packed in groups that begin with a control byte *c*:

| *c* | Meaning |
|---|---|
| 1 to 127 | the next byte is repeated *c* times |
| 128 to 255 | the next 256 - *c* bytes are copied |

This is PackBits turned round, and without its extra 1. The pixels that are missing at the end of a short mask are 0.

### Example

A grey plane of 4×2 pixels, `0A 0B 0C 0D` over `0A 0B 0C 14`. The differences are 10, 1, 1, 1 and 0, 0, 0, 7. The list begins with 0, 1, 7, 10, so the pixels have the places 3, 1, 1, 1 and 0, 0, 0, 2. The tile can be stored as

    11 11 EA 86

*A*, *B*, *C* and *D* are all 1, and `EA 86` is `1110 10 10 10 0 0 0 110`. The first code has four steps: 1, 1 and 1 mean go on, and 0 at step 4 is place 3.

### Faults in the original program

**One column is read wrong.** If the width is 1 more than a multiple of 16, the last tile in each row of tiles is 1 pixel wide. Versions 1.06 to 1.60 read these wrong from their third row on. 1.00 reads them right. The files are right in every version, so another reader gets the true pixels.

**Masks are written wrong.** Every version spoils single pixels: those whose neighbours on both sides are different. A group that is copied should be the values *v1*, *v2*, *v3* and so on up to *vn*. What the program writes is:

| Group | What is in the file |
|---|---|
| the first group of the file | *y*, *v1*, *v2* ... *vn-1* |
| any later group | *v1*, *x*, *v2* ... *vn-1* |

*x* and *y* are stray values from memory. *x* is the same in all the groups. If the file begins with a copied group, *x* is the first value of the mask.

To mend a mask, take *x* or *y* out of every copied group and put *vn* back at its end:

- *vn* is the same as the first value of the group that follows. The exception is a full group of 127, where *vn* is lost.
- If the mask ends in a copied group, its control byte is wrong: it is a copy of the one before. The group goes on to the end of the chunk. Its *vn*, the last pixel of the picture, is lost.
- A lost value is never the same as the one before it, so in a mask of only two values it is known.

A file with the fault can be told by its *x*, which must be the same in all later copied groups, and by its length, which must come out right. A few files fit both ways of reading. No other program is known to write these files, so the mended one is the better guess.

This was tried on 3,200 masks written by the program's own code. Those with runs of 2 or more pixels were never spoiled. Of 1,200 more with only two values, 7 had a pixel or two wrong after mending. In soft shapes and noise the only wrong pixels were the lost ones: at most 1 for every 127 single pixels, and the last of the picture. Masks of up to 14 pixels are harder: about 1 in 12 stayed wrong somewhere.

A new writer can begin its masks with a group of 1 pixel, `01`. Imagemaster reads that, but never writes it, so it shows that the file needs no mending.

### Odd files

What Imagemaster does, in 1.00 and 1.60:

| File | Result |
|---|---|
| `BMHD` more than once | the last one before the pixels counts |
| more than one picture | only the first is read |
| `MSK9` before the pixels | it stops there, with no picture |
| `RGBT` or `MONO` in a file of the type `ILBM` | opens |
| unknown chunks | skipped |

## Open questions and notes

- The only file found that was not made for the test is the maker's sample. It is grey and has no mask, so masks and colour were only tried with files made for the test.
- The full program was only run in version 1.60. Of the others, only the loading and saving code was run.
- The mask chunk of its 24-bit ILBM files is written by the same code, so it has the same fault. This was read in the code, not tried.
- The program's code for loading also mentions the names `FORI` and `MSK5`. What they were for is not known.

## Sources

- Date and versions: the main programs of Imagemaster 9.20 to R/t 1.60, looked through 2026-12-23. The one of R/t 1.00 is dated 31 August 1993
- Oldest description found: [`hlp_save` from Imagemaster R/t 1.50b (1994)](https://discmaster.textfiles.com/view/21003/BS1%20part%2047.7z/BS1%20part%2047/ImageMaster%20RT%20v1.50b%20(1994)(Black%20Belt%20Systems)(Disk%204%20of%207)[HD].7z/ImageMaster%20RT%20v1.50b%20(1994)(Black%20Belt%20Systems)(Disk%204%20of%207)[HD].adf/apa.lzh.parta/hlp_save). Found by search 2026-12-23
- What it is for: `hlp_save` in the manual of version 1.60, read 2026-12-23
- Layout: `im` (2,435,888 bytes, 19 April 1995), the main program of Imagemaster 1.60, read and run 2026-12-23
- Free release: [readme on Aminet](https://aminet.net/package/gfx/edit/ImageMaster), 2008
