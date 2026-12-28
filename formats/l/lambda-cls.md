---
id: lambda-cls
name: "Lambda CLS picture"
also_known_as: ["CLS_TEXFILE"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["cls"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2008"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Lambda CLS picture

The pictures of the Japanese engine Lambda. A file can hold several frames. The colours of a frame are stored as separate planes, packed row by row like in the PackBits method.

## How to recognise it

The file starts with `CLS_TEXFILE`. The archives of the engine start with `CLS_FILELINK`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the first frame |
| [MyVisualNovelTransTools](https://github.com/julixian/MyVisualNovelTransTools) | its `LambdaCLSImgaeTool` turns files into PNG and back |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks the archives |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCLS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Lambda/ImageCLS.cs)
- [MyVisualNovelTransTools, `LambdaCLSImgaeTool.cpp`](https://github.com/julixian/MyVisualNovelTransTools/blob/c0d33658602d02382f5f0fc90db61fe34d24ff9b/LambdaCLSArchiveTool/LambdaCLSImgaeTool/LambdaCLSImgaeTool.cpp)
- [Crass, `CLS.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/CLS/CLS.cpp): dated November 2008, names some fields of the header

## Samples

None recorded yet.

## Original software

Not found. GARbro names the game Amairo Senki for this engine; archive.org was searched on 28 December 2026 for that name.

## Related formats

- [PSD](../p/psd.md): uses the same packing of rows, also with the row lengths in front

## Technical specification

Numbers have the low byte first, except where it is said.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 16 | `CLS_TEXFILE`, filled with zeroes |
| 0x10 | 4 | number of frames |
| 0x14 | 4 | place of the frame list |
| 0x18 | 4 | place of the frame data |
| 0x1C | 4 | size of the file |

Each entry of the frame list has 16 bytes: the place of the frame, its length (4 bytes each) and 8 bytes that aren't used.

Inside a frame, all places count from the start of the frame:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | size of the frame header |
| 0x04 | 2 | 1 |
| 0x1C | 4 | width |
| 0x20 | 4 | height |
| 0x24 | 8 | x and y |
| 0x30 | 1 | 0 = not packed |
| 0x31 | 1 | 2 = 8-bit with a palette, 4 = 24-bit, 5 = 32-bit |
| 0x48 | 4 each | places of up to four planes |
| 0x58 | 4 each | sizes of the planes |
| 0x68 | 4 | place of the palette |
| 0x6C | 4 | size of the palette in bytes |

The meaning of the other bytes isn't known. Palette colours are blue, green, red, alpha.

**Not packed:** the pixels stand at the place of the first plane, as blue, green, red and, with 32 bits, alpha.

**Packed:** the planes are red, green, blue and alpha; with a palette there is one plane. Each plane starts with a 16-bit number, high byte first: 0 = plain bytes, 1 = packed rows. For packed rows the lengths of all rows come first (2 bytes each, high byte first), then the rows. In a row, a byte *n* from 0 to 0x80 is followed by *n* + 1 plain bytes. From 0x81 on, the next byte is repeated 0x101 − *n* times. If a row ends early, the rest is 0.

## Open questions and notes

- **First frame:** GARbro takes the first entry of the frame list as the first frame. MyVisualNovelTransTools takes the place at 0x18 as the first frame and the first entry of the list as the second one.
- GARbro doesn't use the size of the frame header; the name of the field follows MyVisualNovelTransTools.
- In PackBits 0x80 means "do nothing". Both readers take it as 129 plain bytes here.

## Sources

- [GARbro, `ImageCLS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Lambda/ImageCLS.cs)
- [MyVisualNovelTransTools, `LambdaCLSImgaeTool.cpp`](https://github.com/julixian/MyVisualNovelTransTools/blob/c0d33658602d02382f5f0fc90db61fe34d24ff9b/LambdaCLSArchiveTool/LambdaCLSImgaeTool/LambdaCLSImgaeTool.cpp)
- [Crass, `CLS.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/CLS/CLS.cpp)
