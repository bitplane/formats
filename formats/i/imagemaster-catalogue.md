---
id: imagemaster-catalogue
name: "Imagemaster catalogue entry"
also_known_as: ["ICAT", "Imagemaster catalog"]
kinds: ["raster"]
extensions: ["icat"]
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
needs: ["samples"]
---

# Imagemaster catalogue entry

A small copy of a picture, with notes on where the full one is. The Amiga program Imagemaster makes one for each picture in a catalogue. A catalogue is a folder of these files, and the program shows them so that a picture can be picked by eye.

## How to recognise it

The file begins with the four letters `ICAT`. The extension is `.icat`. The name is the picture's name, with `_001` and so on added when another picture has it already.

## Versions and variants

One layout. It is in every version of Imagemaster R/t that was looked at: 1.00 (August 1993), 1.06, 1.50 and 1.60. It is not in 9.51 (April 1993) or the versions before it.

The catalogue's title is in the same folder, in a file called `CAT.TITLE`. It begins with `ICHD`, then a 4-byte length and the text. It is not a picture.

## What opens it

| Program | What it does |
|---|---|
| [pillow-imagemaster](https://github.com/bitplane/pillow-imagemaster) (Pillow plugin) | load |
| Imagemaster R/t (closed, Amiga) | load and save |

## Documentation

- The program's manual, in `mcat_hlp` and `mf_hlp`: how to use catalogues, with no layout. It is on the disks below

## Samples

None from a real user was found.

## Original software

- [Imagemaster 1.60](https://aminet.net/package/gfx/edit/ImageMaster), the full program on seven disk images, from Aminet. Black Belt Systems made it free to use and pass on

## Related formats

- [Imagemaster film strip](../i/imagemaster-film-strip.md): the small pictures have the same size and the same planes, but other colours
- [TRIM](../t/trim-imagemaster.md), [PMBC](../p/plane-minimizing-bitmap.md) and [Imagemaster mask](../i/imagemaster-mask.md): other formats of the same program

## Technical specification

Worked out from the code of Imagemaster 1.60, and checked against 44 files that the program saved, in an Amiga emulator. The code that reads them was run on each, and got the same bytes as this layout gives. It was not tried on a real Amiga.

Numbers are big-endian. Text ends with a 0, and the rest of its space is whatever was in memory.

| Byte | Size | Meaning |
|---|---|---|
| 0 | 4 | `ICAT` |
| 4 | 4 | length of the whole file |
| 8 | 260 | the picture's name |
| 268 | 260 | the path of the picture's file |
| 528 | 4 | width of the full picture |
| 532 | 4 | height of the full picture |
| 536 | 4 | width × height × 3 |
| 540 | 12 | type of the picture's file, such as `TRIM` |
| 552 | 4 | bits in each pixel of the picture's file. 0 is shown as `?`, and -1 as `<wave>` |
| 556 | 2 | 1 if the picture has a note |
| 558 | 2 | 1 if the picture has a mask |
| 560 | 8 | the shape of a pixel: width, then height |
| 568 | 8 | dots per inch: across, then down |
| 576 | 24 | date of the picture's file, as text: `Dec 24 2026 18:39:35`. It can be empty |
| 600 | 24 | date of this entry, in the same form |
| 624 | 4 | width of the RGB copy, up to 96 |
| 628 | 4 | height of the RGB copy, up to 60 |
| 632 | 4 | where the RGB copy is, from the start of the file |
| 636 | 4 | where the 256-colour copy is |
| 640 | 4 | where the 16-colour copy is |
| 644 | 4 | where the 16-grey copy is |

**Dates after 28 February 2000 are a day ahead.** All four versions leave out the leap day of 2000. The example above was written on 23 December.

The program only has room for 10 letters of the type. If the type is longer and the bits are -1, two bytes of `FF` follow the letters.

The reader checks the first four bytes, and that the header is whole. It ignores the length. It follows the four places, so the copies can be in any order. The program always writes all four, one after the other from byte 648.

### The copies

All four are the same small picture, for different screens. The RGB copy is the best one to use.

**RGB:** all of the red, then all of the green, then all of the blue, with a byte for each pixel. Rows go from top to bottom. There is no border.

**The other three** are always 96×60, with the picture in the middle and a border of colour number 0. They are stored as planes of 720 bytes, one whole plane after the other. A plane has 12 bytes for each row. The highest bit is the pixel at the left. The first plane holds the lowest bit of the colour number. The 256-colour copy has 8 planes, and the others have 4.

| Copy | Colours |
|---|---|
| 256 colours | 0 to 251 are below. 252 is `3F3F3F`, 253 is `7F7F7F`, 254 is `BFBFBF`, 255 is black |
| 16 colours | `000000 FF0000 00FF00 0000FF FFFFFF FFFF00 00FFFF FF00FF 777777 333333 777700 007777 770077 7777FF FF7777 77FF77` |
| 16 greys | the number × 17 |

The first 252 colours have 6 levels of red, 7 of green and 6 of blue. A film strip's begin at 3, and these begin at 0:

    number = red × 42 + green × 6 + blue
    levels = red × 255 / 5,  green × 255 / 6,  blue × 255 / 5   (rounded down)

### Shape of the small pixels

They are 44 wide for every 52 high. A 640×400 picture with pixels of that shape gives a copy of 96×59, and a 64×48 one with square pixels gives 96×60. To show a copy with square pixels, make it 52/44 times as high.

Each pixel of the RGB copy is one pixel of the full picture. The others are made from that with dithering.

## Open questions and notes

- No file from a real user was found. All files tested were made for the test, and are of TRIM pictures.
- The saving code of 1.00, 1.06, 1.50 and 1.60 was run on 9 pictures, and all made the same copies. 1.00 stops with a division by zero on very flat pictures, such as 640×2. The reading code was only run in 1.60.
- The colours of the last three copies come from the code, and from saving pictures of one colour. They were not compared with the screen.
- `?`, `<wave>` and `CAT.TITLE` were only read in the code.

## Sources

- Date and versions: the main programs of Imagemaster 9.20 to R/t 1.60, looked through 2026-12-23. The one of R/t 1.00 is dated 31 August 1993
- Layout: `im` (2,435,888 bytes, 19 April 1995), the main program of Imagemaster 1.60, read and run 2026-12-24
- What it is for: `mcat_hlp` and `mf_hlp` in the program's manual, read 2026-12-24
- Free release: [readme on Aminet](https://aminet.net/package/gfx/edit/ImageMaster), 2008
