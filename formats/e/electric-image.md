---
id: electric-image
name: "Electric Image"
also_known_as: []
kinds: ["raster"]
extensions: ["ei", "eidi"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Electric Image"]
first_released: "<=1991"
date_basis: "sourced limit: the program was used for a film of 1991, by Wikipedia"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["electricImage"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Electric Image

The picture and animation format of ElectricImage, a 3D animation program for the Macintosh and later Windows. One file can hold many frames.

## How to recognise it

Extension `.ei` or `.eidi`. NihAV looks for `EIDI` at offset 65, which is where a MacBinary file has the type of the Macintosh file inside. The program relied on that type, so a plain copy may have no signature.

Names other tools give it: `Electric Image :eidi:`.

## Versions and variants

NihAV reads only files with version number 5.

## What opens it

| Program | What it does |
|---|---|
| NihAV `na_eofdec` (Rust) | decodes every frame: 1, 8, 16, 24 and 32 bits per pixel; MacBinary files, version 5 only |
| PNGCrushCS (C#) | decodes the picture: checked by its author on 18 real files; follows NihAV's layout |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: electricImage](https://sembiance.com/fileFormatSamples/image/electricImage/)

## Original software

- ElectricImage Animation System, Macintosh and Windows, commercial
- [Electric Image Animation System 6.5](https://archive.org/details/eias65F), 2006. It was not opened for this page.

## Related formats

None recorded yet.

## Technical specification

Numbers have the high byte first. This is the layout of version 5, as the program na_eofdec reads it. The offsets start at the beginning of the file itself. In a MacBinary file 128 bytes come before it.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | version, 5 |
| 2 | 4 | number of frames |
| 6 | | frames |

**Frame:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | time, a floating-point number |
| 4 | 4 | 0 |
| 8 | 2 | height |
| 10 | 2 | width |
| 12 | 1 | bits of a pixel: 1, 8, 16 or 24 |
| 13 | 1 | flag, unknown |
| 14 | 4 | 0 |
| 18 | 2 | height again |
| 20 | 2 | width again |
| 22 | 2 | in the low byte 8 with 24 bits, if each pixel has 8 bits more, 32 in all |
| 24 | 4 | size of the packed data |
| 28 | 2 | kind |

With 1 or 8 bits follow the number of the first colour (1 byte), that of the last colour (1 byte) and the colours between them, both included: red, green, blue. With more bits follow 5 unknown bytes for the kinds 1 and 0x100, or 14 for kind 4. Then come the packed data.

**Packing.** A byte n is read. Below 0x80, the next pixel is written n + 1 times. From 0x80 on, n − 127 plain pixels follow. A run can go on in the next row. With 1 bit the unit is a byte, that is eight pixels, the highest bit on the left.

**Pixels:**

| Bits | Meaning |
|---|---|
| 16 | 5 bits each for red, green, blue, red in the highest place |
| 24 | red, green, blue |
| 32 | alpha, red, green, blue |
| 32, kind 4 | the depth of the pixel, a floating-point number |

## Open questions and notes

- na_eofdec shows 5 frames in a second and doesn't use the time in the frames.

## Sources

- Date, as a limit: [Wikipedia](https://en.wikipedia.org/wiki/Electric_Image_Animation_System), which cites Cinefex 47, August 1991, for the use of the program in Terminator 2
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/ElectricImage`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/ElectricImage)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 136
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/decoders/electric.rs`
- [Wikipedia: Electric Image Animation System](https://en.wikipedia.org/wiki/Electric_Image_Animation_System)
