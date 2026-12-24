---
id: kodak-dcs-200-kc2
name: "Kodak DCS 200 raw picture (KC2)"
also_known_as: ["KC2"]
kinds: ["camera raw"]
extensions: ["kc2"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Kodak"]
first_released: "~1992"
date_basis: "the year of the camera, from Wikipedia"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation", "samples"]
---

# Kodak DCS 200 raw picture (KC2)

KC2 files hold pictures as they came from the sensor of Kodak's DCS 200, a digital camera of 1992 built on a Nikon body. Wikipedia calls it the first digital camera with the Bayer pattern of colour filters.

## How to recognise it

No signature is known. LibRaw goes by the size of the file alone: 1,652,736 bytes for one picture. A forum user found the text `KODAK DCS 200` inside a file, with two numbers that look like dates and one that may be a serial number.

## Versions and variants

| Variant | What is known |
|---|---|
| One picture | 1,652,736 bytes |
| Several pictures | a file of about 15 MB held several pictures. No current program opened it. Kodak's Windows driver of the time did, and could save each picture to a file of its own |

There were also DCS 200 models for black and white and for infrared. Whether their files differ is not known.

## What opens it

| Program | What it does |
|---|---|
| [LibRaw](https://www.libraw.org/) and programs built on it | files with one picture |
| dcraw | files with one picture |
| [RawTherapee](https://www.rawtherapee.com/) | opened a file with one picture, says a forum user |
| [Picture Fan](https://iooiau.net/picturefan/help/formats.html) (Windows, closed) | lists the ending among its camera raw files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [identify.cpp](https://github.com/LibRaw/LibRaw/blob/a8f6488f4403ea3bd8d7ec6b16e904b2e82b89b3/src/metadata/identify.cpp), LibRaw: the entry "DCS200" in the table of file sizes, and the lines for the small picture
- [file_write.cpp](https://github.com/LibRaw/LibRaw/blob/a8f6488f4403ea3bd8d7ec6b16e904b2e82b89b3/src/write/file_write.cpp), LibRaw: `layer_thumb`, which writes out the small picture
- [Kodak KC2 files](https://discuss.pixls.us/t/kodak-kc2-files/36096), a forum thread of 2023 in which users work out why a file would not open

## Samples

None recorded yet.

## Original software

The forum thread, citing the camera's manual, names Adobe Photoshop on the Macintosh and Aldus PhotoStyler on Windows 3.1, each with a driver from Kodak that treated the camera as a scanner.

## Related formats

- [Kodak DCR](../k/kodak-dcr.md): the TIFF-based raw files of the later DCS cameras

## Technical specification

From LibRaw's source. There is no field that says how big the picture is; everything has a fixed place.

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | 6,144 | not described |
| 6,144 | 24,576 | small picture, 192 x 128 pixels: green, 1 byte per pixel |
| 30,720 | 24,576 | the same for red |
| 55,296 | 24,576 | the same for blue |
| 79,872 | 1,572,864 | picture, 1,536 x 1,024 pixels, 1 byte per pixel, not packed |

Every pixel of the large picture has one colour only. The even rows, counted from 0, begin green, red; the odd rows begin blue, green. LibRaw takes 17 as black.

## Open questions and notes

- LibRaw counts the first 79,872 bytes as 52 rows of the sensor that it leaves out. The small picture fills the last 48 of them exactly.
- A forum user found that dcraw got the white balance wrong.
- The layout of files with several pictures is not known.

## Sources

- Date: [Kodak DCS](https://en.wikipedia.org/wiki/Kodak_DCS), Wikipedia
- [identify.cpp](https://github.com/LibRaw/LibRaw/blob/a8f6488f4403ea3bd8d7ec6b16e904b2e82b89b3/src/metadata/identify.cpp)
- [file_write.cpp](https://github.com/LibRaw/LibRaw/blob/a8f6488f4403ea3bd8d7ec6b16e904b2e82b89b3/src/write/file_write.cpp)
- [Kodak KC2 files](https://discuss.pixls.us/t/kodak-kc2-files/36096)
