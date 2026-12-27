---
id: screen-machine-flm
name: "Screen Machine FLM"
also_known_as: ["FLM", "Screen Machine image", "SM1.0"]
kinds: ["raster"]
extensions: ["flm"]
mime_types: []
platforms: ["DOS", "Windows", "NeXTSTEP"]
developers: ["FAST Multimedia"]
first_released: "<=1993"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "date", "reverse engineering"]
---

# Screen Machine FLM

The still picture format of FAST's Screen Machine II, a video board that could grab frames from a camera or tape. A file keeps the picture the way the board delivers it, in one of several YUV orders, together with the settings of the video decoder at that moment, a small preview picture and a text.

## How to recognise it

The five characters `SM1.0`, then the byte 1A. The ending is `.flm`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Screen Machine II Developer Kit | its class `SMFLMImageRep` for NeXTSTEP reads and writes FLM files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Screen Machine II Developer Kit, reference manual, NeXT version 2.0, November 1995 (PDF)](http://www.kevra.org/TheBestOfNext/ThirdPartyProducts/ThirdPartyHardware/ScreenMachineII%20/SMII-DeveloperKit/files/page687_5.pdf): PDF pages 2-93 to 2-95 (the class) and 4-141 to 4-143 (the whole header, pixel orders and file structure)
- [Brian Starkey, "ScreenMachine FLM images", 2022](https://blog.usedbytes.com/2022/08/screenmachine-flm-images/): what was found in 183 real files, and where they differ from the manual

## Samples

None recorded yet.

## Original software

- [Screen Machine II software 1.1](https://archive.org/details/smiiv-1.1), of February 1994, by FAST Electronic, for DOS and Windows. The item gives the release notes. The files on the two disks are packed, so whether there is a picture among them is not known
- [M-JPEG option for the Screen Machine II](https://archive.org/details/SMIIMJPG), an addition by FAST Multimedia

None of them was opened for this page.

## Related formats

- [JPEG](../j/jpeg.md): what the packed files seem to hold

## Technical specification

The numbers are in the order of a PC, low byte first. The header has 64 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 5 | `SM1.0` |
| 5 | 1 | 1A, end of text |
| 6 | 4 | position of the preview picture ("icon") |
| 10 | 2 | width |
| 12 | 2 | height |
| 14 | 1 | YUV mode, see below |
| 15 | 2 | length of one row in bytes |
| 17 | 1 | bits for Y, always 8 |
| 18 | 1 | bits for U, always 8 |
| 19 | 1 | bits for V, always 8 |
| 20 | 1 | compression, 0 for none |
| 21 | 1 | old compression, reserved |
| 22 | 2 | source, reserved |
| 24 | 2 | length of the preview picture, 0 for none |
| 26 | 4 | position of the text |
| 30 | 2 | length of the text, 0 for none |
| 32 | 14 | contrast, brightness, saturation, hue, and gain of red, green and blue when the frame was grabbed, 2 bytes each; a gain of 32 stands for 1.0 |
| 46 | 18 | reserved |

The picture follows the header directly, then the preview, then the text.

**YUV mode**

| Mode | Order of the bytes | Bytes per pixel |
|---|---|---|
| 0 | Y Y V U Y Y for four pixels | 1.5 |
| 1 | Y, so grey only | 1 |
| 2 | Y Y V U for two pixels | 2 |
| 3 | Y V U for each pixel | 3 |
| 4 | listed as YYVUYY, without an explanation | not given |
| 6 | Y U Y V for two pixels; the usual one | 2 |

**Preview**: 80 pixels wide, mode 0, 7,680 bytes. The manual gives a height of 60, but 7,680 bytes are enough for 64 rows, and the blog's author found 64.

**Colours**, as the manual converts them: R = Y + 1.370705 V, G = Y − 0.698001 V − 0.337633 U, B = Y + 1.732446 U.

**Packed files.** The manual says compression is always 0. The files the blog describes, dated from December 1993 to January 1994, have 2 there, and 192 as the old compression. Their data starts with `FF D8 FF DB`, like a [JPEG](../j/jpeg.md) file, but none of the decoders its author tried could read it.

## Open questions and notes

- What is different in the JPEG data of the packed files isn't known.
- One search of public code found no reader.

## Sources

- [Screen Machine II Developer Kit, reference manual, NeXT version 2.0, November 1995 (PDF)](http://www.kevra.org/TheBestOfNext/ThirdPartyProducts/ThirdPartyHardware/ScreenMachineII%20/SMII-DeveloperKit/files/page687_5.pdf)
- [Brian Starkey, "ScreenMachine FLM images", 2022](https://blog.usedbytes.com/2022/08/screenmachine-flm-images/)
