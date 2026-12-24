---
id: imagemaster-film-strip
name: "Imagemaster film strip"
also_known_as: ["IMFM", "IMCF"]
kinds: ["raster", "animation"]
extensions: ["flm"]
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
needs: ["samples"]
---

# Imagemaster film strip

A row of small pictures from the Amiga program Imagemaster. The program can add one each time the picture is changed, or by hand, and plays them as an animation.

## How to recognise it

| Begins | Colours |
|---|---|
| `IMFM` | greys |
| `IMCF` | colour |

The program saves it with the extension `.FLM`. [WinImages:morph](../w/winimages-morph-film-strip.md) uses the same one for another layout, which begins with `MFLM`.

## Versions and variants

Both kinds can have 4 or 8 planes, for 16 or 256 colours. 8 planes are for computers with the AGA chips.

## What opens it

| Program | What it does |
|---|---|
| [pillow-imagemaster](https://github.com/bitplane/pillow-imagemaster) (Pillow plugin) | load |
| Imagemaster (closed, Amiga) | load and save |

## Documentation

- The program's manual, in `mxf_hlp` and `imh_film`: what the strip is for, with no layout. It is on the disks below

## Samples

None from a real user was found.

## Original software

- [Imagemaster 1.60](https://aminet.net/package/gfx/edit/ImageMaster), the full program on seven disk images, from Aminet. Black Belt Systems made it free to use and pass on

## Related formats

- [WinImages:morph film strip](../w/winimages-morph-film-strip.md): the same idea in 24-bit colour, from the same company
- [Imagemaster catalogue entry](../i/imagemaster-catalogue.md): small pictures of the same size, with other colours
- [Imagemaster mask](../i/imagemaster-mask.md), [TRIM](../t/trim-imagemaster.md) and [PMBC](../p/plane-minimizing-bitmap.md): the other formats of the same program

## Technical specification

Worked out from the code of Imagemaster 1.60, and checked in the program itself, in an Amiga emulator. Three pictures were put in a strip, and it was saved in all four kinds. A reader made from this layout gave the same frames, in the same order, with the same colours as on the screen. It was not tried on a real Amiga.

Numbers are big-endian.

| Byte | Size | Meaning |
|---|---|---|
| 0 | 4 | `IMFM` or `IMCF` |
| 4 | 2 | planes: 8, or anything else for 4 planes |
| 6 | 2 | number of frames |
| 8 | | the frames |

Imagemaster writes 0 for 4 planes. Its strips have from 6 to 4,000 frames. If the number of frames is 1, it ignores it, and reads as many as the strip that is open has.

**The last frame comes first.** The first frame in the file is the one with the highest number in the strip, at its right end. To play the strip, begin at the end of the file.

### A frame

Every frame is 96×60 pixels. It is stored as 4 or 8 planes of 720 bytes, one whole plane after the other. A plane has 12 bytes for each row, from top to bottom. The highest bit is the pixel at the left. The first plane holds the lowest bit of the colour number.

A picture of another shape is fitted in, with an empty border. Places in the strip that were never filled are saved too, as empty frames. Colour number 1 is used for both.

Nothing is packed, and nothing in the file gives the speed.

### Colours

The file has no colours. They are fixed for each kind:

| Kind | Colours |
|---|---|
| `IMFM`, 8 planes | the number is the grey level, from 0 to 255 |
| `IMFM`, 4 planes | grey levels `00 00 11 22 33 44 55 66 77 88 99 AA BB CC DD FF` |
| `IMCF`, 4 planes | `000000 000000 0000FF 008800 0088FF 333333 777777 00FF00 00FFFF FF0000 BBBBBB FF00FF FF8800 FF88FF FFFF00 FFFFFF` |
| `IMCF`, 8 planes | 0 is black, 1 is `4B4B4B`, 2 is `969696`, 255 is `646464`, and the rest are below |

In the last kind, colours 3 to 254 have 6 levels of red, 7 of green and 6 of blue:

    number = 3 + red × 42 + green × 6 + blue
    levels = red × 255 / 5,  green × 255 / 6,  blue × 255 / 5   (rounded down)

### Fault in the original program

When a colour strip with 4 planes is loaded for an AGA screen, Imagemaster changes it to 8 planes, but two colours are wrong: green `008800` becomes red `990000`, and blue `0088FF` becomes purple `9900FF`. If the strip is saved again, the mistake is saved with it. A new reader should use the colours above.

## Open questions and notes

- No file from a real user was found. All files tested were made for the test.
- Only version 1.60 was run. The names `IMFM` and `IMCF` are in every version that was looked at, from September 1992 on.
- The purple in the fault above comes from the code. The red was seen in the program.

## Sources

- Date: the main programs of Imagemaster from 8 September 1992 to R/t 1.60, looked through 2026-12-23
- Layout and colours: `im` (2,435,888 bytes, 19 April 1995), the main program of Imagemaster 1.60, read and run 2026-12-23
- What it is for: `mxf_hlp` and `imh_film` in the program's manual, read 2026-12-23
- Free release: [readme on Aminet](https://aminet.net/package/gfx/edit/ImageMaster), 2008
