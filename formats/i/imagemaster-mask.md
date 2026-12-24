---
id: imagemaster-mask
name: "Imagemaster mask"
also_known_as: ["IMMK"]
kinds: ["raster"]
extensions: ["msk"]
mime_types: []
platforms: ["Amiga"]
developers: ["Black Belt Systems"]
first_released: "<=1992"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# Imagemaster mask

A shape saved from the Amiga program Imagemaster: which pixels are inside it, and which are outside.

## How to recognise it

Begins `IMMK`. The program suggests the extension `.MSK`.

## Versions and variants

One layout is known. The program saves two kinds of mask in it, and nothing in the file says which it was:

| Menu | What it saves |
|---|---|
| Save Mask | the area that is selected for painting or effects |
| Save Image Mask | the part of a picture that is not empty, such as a cut-out |

## What opens it

| Program | What it does |
|---|---|
| [pillow-imagemaster](https://github.com/bitplane/pillow-imagemaster) (Pillow plugin) | load and save |
| Imagemaster R/t (closed, Amiga) | load and save |

## Documentation

- The program's manual, in `mf_hlp` and `hlp_arexx10`: what the masks are for, with no layout. It is on the disks below

## Samples

None from a real user was found.

## Original software

- [Imagemaster 1.60](https://aminet.net/package/gfx/edit/ImageMaster), the full program on seven disk images, from Aminet. Black Belt Systems made it free to use and pass on

## Related formats

- [TRIM](../t/trim-imagemaster.md) and [PMBC](../p/plane-minimizing-bitmap.md): pictures by the same maker, which can hold a mask too
- [Imagemaster film strip](../i/imagemaster-film-strip.md): small pictures from the same program

## Technical specification

Worked out from the code of Imagemaster 1.60, and checked in the program itself, in an Amiga emulator. It loaded 40 masks from a writer made from this layout, both as a selection and as the mask of a picture, and saved them again. All 80 files had the same pixels. It was not tried on a real Amiga.

Numbers are big-endian.

| Byte | Size | Meaning |
|---|---|---|
| 0 | 4 | `IMMK` |
| 4 | 4 | width in pixels |
| 8 | 4 | height in pixels |
| 12 | | a value for each pixel, packed |

The values run from left to right, then from top to bottom. 0 is outside the shape. Imagemaster writes 1 for inside, and takes any value but 0 as inside. When it combines two masks it does so bit by bit, so a new writer should use 1 too.

They are packed in groups that begin with a control byte *c*:

| *c* | Meaning |
|---|---|
| 0 | the next byte is used once |
| 1 to 127 | the next *c* bytes are copied |
| 128 to 255 | the next byte is repeated 257 - *c* times |

**This is not PackBits**, though it looks like it. PackBits copies *c* + 1 bytes. A mask with no single pixels reads the same either way, so the mistake is easy to miss.

Groups run on from one row to the next. Imagemaster never writes a group for more than 126 pixels. The file ends when there is a value for every pixel, with no end mark.

If the mask and the picture are not the same size, Imagemaster stretches the mask to fit.

### Example

A mask of 4×2 pixels, with the shape in the middle two columns:

    49 4D 4D 4B  00 00 00 04  00 00 00 02  01 00  FF 01  FF 00  FF 01  01 00

The groups are: copy `00`, twice `01`, twice `00`, twice `01`, copy `00`.

## Open questions and notes

- No file from a real user was found. All files tested were made for the test.
- Only version 1.60 was run. The name `IMMK` is in every version that was looked at, from September 1992 on.

## Sources

- Date: the main programs of Imagemaster from 8 September 1992 to R/t 1.60, looked through 2026-12-23
- Layout: `im` (2,435,888 bytes, 19 April 1995), the main program of Imagemaster 1.60, read and run 2026-12-23
- What the masks are for: `mf_hlp` and `hlp_arexx10` in the program's manual, read 2026-12-23
- Free release: [readme on Aminet](https://aminet.net/package/gfx/edit/ImageMaster), 2008
